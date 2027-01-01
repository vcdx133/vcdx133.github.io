# vcdx133.com — Hugo + Blowfish

Static rebuild of the WordPress site https://vcdx133.com (403 posts, the Events page,
253 archived comments, all media), for GitHub Pages.

## Build locally

```bash
# Hugo extended 0.171.0 (pinned; vendored Blowfish supports 0.168.0–0.171.0)
hugo --gc --minify
bash scripts/postbuild.sh public   # RSS at /index.xml, /feed/atom/, /category/x/feed/, /tag/x/feed/ as index.xml (GitHub Pages serves that as application/xml; index.html would be text/html)
hugo server                        # preview at http://localhost:1313/
```

CI: `.github/workflows/hugo.yml` builds with the same Hugo version, runs the
post-build step and deploys with `actions/deploy-pages`
(Settings → Pages → Source = **GitHub Actions**).

## Layout

- `content/posts/YYYY-MM-DD-slug/` — page bundles: `index.md`, `feature.jpg` (card/hero
  image, first image ≥600 px wide), `comments.json` (archived comments: name, date, text only).
- `content/events/` — the Events page (`/events/`).
- `content/tags/*/_index.md`, `content/categories/*/_index.md` — keep WordPress term slugs
  (e.g. `/tag/5-5/`) and alias Hugo's default term URLs.
- `static/wp-content/uploads/` — all media, same paths as WordPress.
- `data/wp_ids.json` — WordPress post/page IDs; the home page redirects `/?p=ID` and
  `/?page_id=ID` to the right URL with a small script (Hugo aliases can't match query strings).
- `layouts/partials/comments.html` — renders the threaded comment archive.
- `scripts/wp_convert.py` — the WordPress REST → Hugo converter (phases: content, media, features).
  Source JSON lives outside the repo in `../source-data/`.
- `themes/blowfish/` — vendored theme (see `themes/blowfish/VENDORED.txt`).

## URLs kept

Posts `/YYYY/MM/DD/slug/`, `/category/slug/`, `/tag/slug/`, `/events/`, `/viewer/`, `/feed/`,
`/author/vcdx133/` (alias of `/posts/`), `/sitemap.xml`, `/robots.txt`.
Not generated: WordPress date archives (`/YYYY/`, `/YYYY/MM/`) — not in the live sitemap.

## Cutover note

`static/CNAME` contains `vcdx133.com`. With an Actions deploy the custom domain only takes
effect when it is set in the repo's Settings → Pages; do that (and the DNS change) at cutover.
