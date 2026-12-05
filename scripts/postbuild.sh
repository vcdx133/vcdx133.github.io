#!/usr/bin/env bash
# GitHub Pages serves /dir/ from /dir/index.html only, so copy RSS files to the
# WordPress feed URLs: /feed/, /feed/atom/, /category/x/feed/, /tag/x/feed/.
set -euo pipefail
PUB="${1:-public}"
cp "$PUB/feed/index.xml" "$PUB/feed/index.html"
mkdir -p "$PUB/feed/atom" && cp "$PUB/feed/index.xml" "$PUB/feed/atom/index.html"
cp "$PUB/feed/index.xml" "$PUB/index.xml"
for kind in category tag; do
  [ -d "$PUB/feed/$kind" ] || continue
  (cd "$PUB/feed/$kind" && find . -name index.xml) | while read -r f; do
    term="$(dirname "$f")"; term="${term#./}"
    if [ -d "$PUB/$kind/$term" ]; then
      mkdir -p "$PUB/$kind/$term/feed"
      cp "$PUB/feed/$kind/$term/index.xml" "$PUB/$kind/$term/feed/index.html"
    fi
  done
done
echo "postbuild: feed copies done"
