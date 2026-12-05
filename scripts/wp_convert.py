#!/usr/bin/env python3
"""Convert the WordPress.com REST export (source-data/*.json) into Hugo page bundles.

Phases:
  content  - write Markdown bundles, comments.json, data/wp_ids.json, media list
  media    - download every referenced upload into static/wp-content/uploads/
  features - create feature.jpg in each bundle from the post's first local image
"""
import datetime as dt
import html
import json
import re
import sys
import time
import urllib.request
import urllib.error
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import unquote, urlparse

from bs4 import BeautifulSoup
from markdownify import markdownify as to_md

SRC = Path("/workspace/wp-migration/source-data")
SITE = Path("/workspace/wp-migration/site")
CONTENT = SITE / "content"
STATIC = SITE / "static"
MEDIA_LIST = SRC / "media-list.json"
FEATURE_LIST = SRC / "feature-list.json"
UA = {"User-Agent": "Mozilla/5.0 (vcdx133.com static migration)"}
HOSTS = ("vcdx133.com", "www.vcdx133.com", "vcdx133.wordpress.com")


def plain(s):
    s = html.unescape(re.sub(r"<[^>]+>", " ", s or ""))
    return re.sub(r"\s+", " ", s).strip()


def iso_with_offset(local, gmt):
    l = dt.datetime.fromisoformat(local)
    g = dt.datetime.fromisoformat(gmt)
    off = l - g
    mins = int(off.total_seconds() // 60)
    sign = "+" if mins >= 0 else "-"
    mins = abs(mins)
    return f"{local}{sign}{mins // 60:02d}:{mins % 60:02d}"


def upload_path(url):
    """Map a WordPress upload URL to its local /wp-content/uploads/... path."""
    if not url:
        return None
    u = url.strip().split("?")[0].split("#")[0]
    p = urlparse(u if "//" in u else "https://vcdx133.com" + u)
    host = (p.netloc or "vcdx133.com").lower()
    if host in HOSTS:
        m = re.match(r"^/wp-content/uploads/(.+)$", p.path)
        if m:
            return "/wp-content/uploads/" + unquote(m.group(1))
    if host == "vcdx133.files.wordpress.com":
        m = re.match(r"^/(\d{4}/\d{2}/.+)$", p.path)
        if m:
            return "/wp-content/uploads/" + unquote(m.group(1))
    return None


def remote_url(url):
    u = url.strip().split("?")[0].split("#")[0]
    if u.startswith("//"):
        u = "https:" + u
    if u.startswith("/"):
        u = "https://vcdx133.com" + u
    return u.replace("http://", "https://")


def internal_path(url):
    """Return a site-relative path for links to vcdx133.com pages, else None."""
    p = urlparse(url.strip())
    if p.scheme not in ("http", "https") or p.netloc.lower() not in HOSTS:
        return None
    path = p.path or "/"
    if p.query:
        path += "?" + p.query
    if p.fragment:
        path += "#" + p.fragment
    return path


def rewrite(html_src, media, attach_map):
    soup = BeautifulSoup(html_src, "lxml")
    for img in soup.find_all("img"):
        src = img.get("data-orig-file") or img.get("src") or ""
        local = upload_path(src)
        if local:
            media[remote_url(src)] = local
            img["src"] = local
        perm = img.get("data-permalink")
        if perm and local:
            attach_map[perm.rstrip("/")] = local
        for a in list(img.attrs):
            if a.startswith("data-") or a in ("srcset", "sizes", "loading", "decoding"):
                del img[a]
    for a in soup.find_all("a"):
        href = a.get("href")
        if not href:
            continue
        if "<" in href or "%3c" in href.lower() or "/mentions/" in href:
            # WordPress auto-linked placeholders like https://<IP Address>/ and
            # WordPress.com @mention links: dead in the original, keep the text only
            a.unwrap()
            continue
        href = href.replace("/category/architecture-strategy/", "/category/architecture-design-strategy/")
        a["href"] = href
        local = upload_path(href)
        if local:
            media[remote_url(href)] = local
            a["href"] = local
            continue
        if href.rstrip("/") in attach_map:
            a["href"] = attach_map[href.rstrip("/")]
            continue
        child = a.find("img")
        if child is not None and child.get("src", "").startswith("/wp-content/") and internal_path(href):
            # link to an attachment page wrapping a local image -> link the image itself
            a["href"] = child["src"]
            continue
        ip = internal_path(href)
        if ip:
            a["href"] = ip
    body = soup.body
    return "".join(str(c) for c in body.children) if body else str(soup)


LT, GT = "\u2063LT\u2063", "\u2063GT\u2063"


def protect_angles(html_src):
    """Keep literal < and > in text (e.g. <vCenter IP>) escaped through Markdown."""
    from bs4 import NavigableString
    soup = BeautifulSoup(html_src, "lxml")
    for t in soup.find_all(string=True):
        if isinstance(t, NavigableString) and ("<" in t or ">" in t) and t.parent.name not in ("pre", "code", "script", "style"):
            t.replace_with(str(t).replace("<", LT).replace(">", GT))
    body = soup.body
    return "".join(str(c) for c in body.children) if body else str(soup)


def md(html_src):
    html_src = protect_angles(html_src)
    text = to_md(html_src, heading_style="ATX", bullets="-", wrap=False, strip=["span", "font"])
    text = text.replace(LT, "&lt;").replace(GT, "&gt;")
    text = text.replace("{{<", "{{&lt;").replace("{{%", "{{&#37;")
    text = re.sub(r"[ \t]+\n", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text).strip() + "\n"
    return text


def y(s):
    return json.dumps(s, ensure_ascii=False)


def front_matter(meta):
    out = ["---"]
    for k, v in meta.items():
        if v is None or v == [] or v == "":
            continue
        if isinstance(v, list):
            out.append(f"{k}:")
            out += [f"  - {y(x)}" for x in v]
        elif isinstance(v, bool):
            out.append(f"{k}: {'true' if v else 'false'}")
        elif isinstance(v, (int, float)):
            out.append(f"{k}: {v}")
        else:
            out.append(f"{k}: {y(v)}")
    out.append("---\n")
    return "\n".join(out)


def phase_content():
    posts = json.loads((SRC / "posts.json").read_text())
    pages = json.loads((SRC / "pages.json").read_text())
    cats = {c["id"]: html.unescape(c["name"]) for c in json.loads((SRC / "categories.json").read_text())}
    tags = {t["id"]: html.unescape(t["name"]) for t in json.loads((SRC / "tags.json").read_text())}
    comments = json.loads((SRC / "comments.json").read_text())
    by_post = {}
    for c in comments:
        if c.get("status") != "approved":
            continue
        by_post.setdefault(c["post"], []).append({
            "id": c["id"],
            "parent": c["parent"],
            "author": html.unescape(c.get("author_name") or "Anonymous"),
            "date": iso_with_offset(c["date"], c["date_gmt"]),
            "content": c["content"]["rendered"],
        })

    media, attach_map, features, wp_ids = {}, {}, {}, {}
    posts_dir = CONTENT / "posts"
    posts_dir.mkdir(parents=True, exist_ok=True)
    n_comments = 0
    for p in posts:
        # first pass collects attachment permalinks so links in the same post resolve
        rewrite(p["content"]["rendered"], {}, attach_map)
    for p in sorted(posts, key=lambda x: x["date"]):
        body_html = rewrite(p["content"]["rendered"], media, attach_map)
        url = urlparse(p["link"]).path
        bundle = posts_dir / f"{p['date'][:10]}-{p['slug']}"
        bundle.mkdir(parents=True, exist_ok=True)
        cands = re.findall(r'src="(/wp-content/uploads/[^"]+\.(?:jpe?g|png|gif|webp))"', body_html, re.I)
        first = bool(cands)
        meta = {
            "title": plain(p["title"]["rendered"]),
            "date": iso_with_offset(p["date"], p["date_gmt"]),
            "lastmod": iso_with_offset(p["modified"], p["modified_gmt"]),
            "slug": p["slug"],
            "url": url,
            "description": plain(p["excerpt"]["rendered"]).replace(" [\u2026]", "\u2026")[:300],
            "categories": [cats[i] for i in p["categories"] if i in cats],
            "tags": [tags[i].lstrip(".") for i in p["tags"] if i in tags],
            "wp_id": p["id"],
            "showComments": bool(by_post.get(p["id"])),
        }
        if first:
            meta["featureimage"] = "feature.jpg"
            features[str(bundle)] = list(dict.fromkeys(cands))
        (bundle / "index.md").write_text(front_matter(meta) + "\n" + md(body_html), encoding="utf-8")
        cs = sorted(by_post.get(p["id"], []), key=lambda c: c["date"])
        if cs:
            (bundle / "comments.json").write_text(json.dumps(cs, ensure_ascii=False, indent=1), encoding="utf-8")
            n_comments += len(cs)
        wp_ids[str(p["id"])] = url

    for pg in pages:
        body_html = rewrite(pg["content"]["rendered"], media, attach_map)
        url = urlparse(pg["link"]).path
        d = CONTENT / pg["slug"]
        d.mkdir(parents=True, exist_ok=True)
        meta = {
            "title": plain(pg["title"]["rendered"]),
            "date": iso_with_offset(pg["date"], pg["date_gmt"]),
            "lastmod": iso_with_offset(pg["modified"], pg["modified_gmt"]),
            "url": url,
            "wp_id": pg["id"],
            "showDate": False,
            "showReadingTime": False,
            "showTableOfContents": False,
        }
        (d / "index.md").write_text(front_matter(meta) + "\n" + md(body_html), encoding="utf-8")
        wp_ids[str(pg["id"])] = url

    (SITE / "data").mkdir(exist_ok=True)
    (SITE / "data" / "wp_ids.json").write_text(json.dumps(wp_ids, indent=0), encoding="utf-8")
    MEDIA_LIST.write_text(json.dumps(media, indent=1))
    FEATURE_LIST.write_text(json.dumps(features, indent=1))
    print(f"posts={len(posts)} pages={len(pages)} comments_archived={n_comments} "
          f"posts_with_comments={len(by_post)} media_refs={len(media)} features={len(features)}")


def fetch(item):
    remote, local = item
    dest = STATIC / local.lstrip("/")
    if dest.exists() and dest.stat().st_size > 0:
        return local, "cached", dest.stat().st_size
    dest.parent.mkdir(parents=True, exist_ok=True)
    candidates = [remote]
    m = re.search(r"/wp-content/uploads/(.+)$", local)
    alt = "https://vcdx133.com/wp-content/uploads/" + m.group(1) if m else None
    if alt and alt != remote:
        candidates.append(alt)
    err = None
    for url in candidates:
        for i in range(6):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
                    data = r.read()
                dest.write_bytes(data)
                return local, "ok", len(data)
            except urllib.error.HTTPError as e:
                err = f"HTTP {e.code}"
                if e.code in (429, 500, 502, 503, 504):
                    time.sleep(3 * (i + 1))
                    continue
                break
            except Exception as e:  # noqa: BLE001
                err = str(e)
                time.sleep(2 * (i + 1))
    return local, f"fail {err}", 0


def phase_media():
    media = json.loads(MEDIA_LIST.read_text())
    extra = {
        "https://vcdx133.com/wp-content/uploads/2018/02/vcdx133-icon-for-vmtn-e1519320862434.jpg":
            "/wp-content/uploads/2018/02/vcdx133-icon-for-vmtn-e1519320862434.jpg",
    }
    media.update(extra)
    items = sorted(media.items(), key=lambda kv: kv[1])
    results = []
    with ThreadPoolExecutor(4) as ex:
        for i, r in enumerate(ex.map(fetch, items), 1):
            results.append(r)
            if i % 200 == 0:
                print(f"{i}/{len(items)}", flush=True)
    (SRC / "media-results.json").write_text(json.dumps(results, indent=1))
    ok = [r for r in results if r[1] in ("ok", "cached")]
    fail = [r for r in results if r not in ok]
    print(f"media ok={len(ok)} fail={len(fail)} bytes={sum(r[2] for r in ok)}")
    for r in fail:
        print("FAIL", r)


FEATURE_MIN_WIDTH = 600
SKIP_FEATURE = ("vcdx133-v21", "/vcdx133.jpg", "vcdx133-icon")  # site logo/badge images


def phase_features():
    """feature.jpg = first image in the post that is >= 600px wide (original file
    preferred over a WordPress -WxH thumbnail); logos and small images are skipped."""
    from PIL import Image
    features = json.loads(FEATURE_LIST.read_text())
    made, missing = 0, []
    for bundle, locals_ in features.items():
        if isinstance(locals_, str):
            locals_ = [locals_]
        dest = Path(bundle) / "feature.jpg"
        if dest.exists():
            dest.unlink()
        for local in locals_:
            if any(k in local for k in SKIP_FEATURE):
                continue
            src = STATIC / local.lstrip("/")
            orig = STATIC / re.sub(r"-\d+x\d+(\.\w+)$", r"\1", local).lstrip("/")
            if orig.exists():
                src = orig
            if not src.exists():
                continue
            try:
                im = Image.open(src)
                im.seek(0)
                if im.width < FEATURE_MIN_WIDTH:
                    continue
                im = im.convert("RGB")
                if im.width > 1200:
                    im = im.resize((1200, round(im.height * 1200 / im.width)), Image.Resampling.LANCZOS)
                im.save(dest, "JPEG", quality=80, optimize=True, progressive=True)
                made += 1
                break
            except Exception as e:  # noqa: BLE001
                missing.append(f"{local} ({e})")
    # drop the featureimage line where no feature could be made
    for bundle in features:
        idx = Path(bundle) / "index.md"
        if not (Path(bundle) / "feature.jpg").exists():
            idx.write_text(idx.read_text().replace('featureimage: "feature.jpg"\n', ""))
    print(f"features made={made} missing={len(missing)}")
    for m in missing:
        print("NOFEATURE", m)


if __name__ == "__main__":
    {"content": phase_content, "media": phase_media, "features": phase_features}[sys.argv[1]]()
