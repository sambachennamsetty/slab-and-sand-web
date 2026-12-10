#!/usr/bin/env bash
# Build the preview (served from /slab-and-sand-web/, kept out of search with noindex)
# and publish it to the gh-pages branch, which GitHub Pages serves.
# Live at https://sambachennamsetty.github.io/slab-and-sand-web/
set -euo pipefail
cd "$(dirname "$0")/.."
SITE_URL=https://sambachennamsetty.github.io BASE_PATH=/slab-and-sand-web PUBLIC_PREVIEW=1 npm run build
touch dist/.nojekyll # let Pages serve the _astro folder
remote=$(git remote get-url origin)
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -q -m "Preview build $(date '+%Y-%m-%d %H:%M')"
git push -q -f "$remote" gh-pages
rm -rf .git
echo "Deployed: https://sambachennamsetty.github.io/slab-and-sand-web/"
