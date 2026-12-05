#!/usr/bin/env bash
# Public video hosting for Buffer, kept out of main's history.
# The `media` branch always holds ONE commit with only the videos still waiting to post;
# each change replaces that commit (force-push), so old videos do not pile up in the repo.
# Usage: host.sh add <channel> <file.mp4>   -> prints the raw URL for Buffer
#        host.sh drop <channel> <name.mp4>  -> after Buffer shows the post as sent
set -euo pipefail
cmd=$1 ch=$2 f=$3
repo=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
w=$(mktemp -d); trap 'rm -rf "$w"' EXIT
url=$(git -C "$repo" remote get-url origin)
if git ls-remote --exit-code "$url" refs/heads/media >/dev/null; then
  git clone -q --depth 1 --branch media "$url" "$w/m"
else
  git init -q -b media "$w/m"; git -C "$w/m" remote add origin "$url"
fi
cd "$w/m" && mkdir -p "$ch"
case $cmd in
  add)  cp "$f" "$ch/"; name=$(basename "$f") ;;
  drop) rm -f "$ch/$f"; name=$f ;;
  *) echo "usage: host.sh add|drop <channel> <file>"; exit 2 ;;
esac
printf 'Videos waiting for Buffer. Rewritten on every change; do not branch from it.\n' > README.md
git checkout -q --orphan tmp && git add -A
git -c user.name=hanuman -c user.email=hanuman@users.noreply.github.com commit -qm "media: $cmd $ch/$name"
git push -q -f origin tmp:media
[ "$cmd" = add ] && echo "https://raw.githubusercontent.com/sidryder510-spec/hanuman-hq/media/$ch/$name"
