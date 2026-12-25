#!/usr/bin/env bash
# Build the site and publish dist/ to the gh-pages branch.
# GitHub Pages: Settings -> Pages -> Deploy from a branch -> gh-pages / (root)
#
#   npm run deploy            # "Deploy: Atelier Nore showcase"
#   npm run deploy -- "msg"   # custom commit message
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "No git remote 'origin' — create the repository first." >&2
  exit 1
fi
REMOTE="$(git remote get-url origin)"

npm run build

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp -a dist/. "$TMP/"
cd "$TMP"
git init -q -b gh-pages
git add -A
git -c user.name="eunbino" -c user.email="eunbino@users.noreply.github.com" \
  commit -qm "Deploy: ${1:-Atelier Nore showcase}"
git push -f "$REMOTE" gh-pages
echo "Published to gh-pages."
