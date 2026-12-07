#!/usr/bin/env python3
"""Fail if content markdown contains active HTML.

Scans content/**/*.md for:
  - <script, <iframe, <object, <embed, <form
  - javascript: URLs
  - on* event-handler attributes (onclick, onload, onerror, ...)

Allowlist entries are exact reviewed exceptions. A match is ignored only when
the matched text itself is the allowlisted substring (or sits inside it).
Any other match on that line still fails.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "content"

# (path relative to the repo, substring that is not active HTML, why)
ALLOWLIST = [
    (
        "content/posts/2014-09-30-vcd-installation-guide-part-4-rhels-6-3/index.md",
        "ONBOOT=",
        "RHEL ifcfg example (ONBOOT=no / ONBOOT=yes), not an HTML event handler.",
    ),
    (
        "content/posts/2016-11-22-vrealize-suite-link-o-rama/index.md",
        "onPublishedMenu=",
        "Blogger editor URL query parameter, not an HTML event handler.",
    ),
    (
        "content/posts/2016-11-22-vrealize-suite-link-o-rama/index.md",
        "onClosedMenu=",
        "Blogger editor URL query parameter, not an HTML event handler.",
    ),
]

TAG = re.compile(r"(?i)<\s*(script|iframe|object|embed|form)\b")
JS_URL = re.compile(r"(?i)javascript\s*:")
# HTML event handlers and the same shape (on<name>=). Word-boundary avoids
# matching the middle of a longer token. Known non-handlers are allowlisted.
EVENT = re.compile(r"(?i)\bon[a-z]+\s*=")


def allowed(rel: str, match: str) -> bool:
    folded = match.lower()
    for path, needle, _reason in ALLOWLIST:
        if path == rel and folded in needle.lower():
            return True
    return False


def main() -> int:
    failures: list[str] = []
    for path in sorted(CONTENT.rglob("*.md")):
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8", errors="replace")
        for lineno, line in enumerate(text.splitlines(), 1):
            for pattern in (TAG, JS_URL, EVENT):
                for match in pattern.finditer(line):
                    token = match.group(0)
                    if allowed(rel, token):
                        continue
                    failures.append(f"{rel}:{lineno}: {token.strip()}  |  {line.strip()[:160]}")
    if failures:
        print(f"Active HTML in content markdown ({len(failures)}):", file=sys.stderr)
        for item in failures:
            print(item, file=sys.stderr)
        return 1
    print(f"active HTML check passed ({len(ALLOWLIST)} explicit allowlist entries)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
