#!/usr/bin/env bash
# WordPress feed URLs (/feed/, /feed/atom/, /category/x/feed/, /tag/x/feed/).
#
# GitHub Pages sets Content-Type from the file extension and cannot set
# headers. A directory is served from index.html when that file exists, and
# from index.xml otherwise. index.html is text/html even when the bytes are
# RSS, which is why copying the feed onto index.html broke feed readers.
# index.xml is application/xml, including when Pages uses it as the directory
# index, so these copies are index.xml and any index.html feed copy is removed.
set -euo pipefail
PUB="${1:-public}"

# Hugo already writes public/feed/index.xml. Do not mask it with index.html.
rm -f "$PUB/feed/index.html"
cp "$PUB/feed/index.xml" "$PUB/index.xml"

mkdir -p "$PUB/feed/atom"
rm -f "$PUB/feed/atom/index.html"
cp "$PUB/feed/index.xml" "$PUB/feed/atom/index.xml"

for kind in category tag; do
  [ -d "$PUB/feed/$kind" ] || continue
  (cd "$PUB/feed/$kind" && find . -name index.xml) | while read -r f; do
    term="$(dirname "$f")"; term="${term#./}"
    if [ -d "$PUB/$kind/$term" ]; then
      mkdir -p "$PUB/$kind/$term/feed"
      rm -f "$PUB/$kind/$term/feed/index.html"
      cp "$PUB/feed/$kind/$term/index.xml" "$PUB/$kind/$term/feed/index.xml"
    fi
  done
done
echo "postbuild: feed copies done"
