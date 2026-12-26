#!/usr/bin/env bash
# Public video hosting for Buffer, kept out of main's history.
# The `media` branch always holds ONE commit with only the videos still waiting to post;
# each change replaces that commit (force-push), so old videos do not pile up in the repo.
# Usage: host.sh add <channel> <file.mp4> [more files]   -> prints the raw URL(s) for Buffer
#        host.sh drop <channel> <name.mp4>  -> after Buffer shows the post as sent
set -euo pipefail
cmd=$1 ch=$2 f=$3
repo=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
w=$(mktemp -d); trap 'rm -rf "$w"' EXIT
url=$(git -C "$repo" remote get-url origin)
# Names only, no old videos downloaded (the branch is over 2 GB): the add takes seconds, so runs rarely collide.
if git ls-remote --exit-code "$url" refs/heads/media >/dev/null; then
  git clone -q --depth 1 --filter=blob:none --no-checkout --branch media "$url" "$w/m"
  cd "$w/m"; had=$(git rev-parse HEAD); git read-tree HEAD
else
  git init -q "$w/m"; cd "$w/m"; git remote add origin "$url"; had=""
fi
put() { git update-index --add --cacheinfo "100644,$(git hash-object -w "$1"),$2"; }
case $cmd in
  add)  shift 2; for f in "$@"; do put "$f" "$ch/$(basename "$f")"; done; name=$(basename "$f") ;;
  drop) git update-index --force-remove "$ch/$f"; name=$f ;;
  *) echo "usage: host.sh add|drop <channel> <file>"; exit 2 ;;
esac
printf 'Videos waiting for Buffer. Rewritten on every change; do not branch from it.\n' > "$w/README.md"
put "$w/README.md" README.md
new=$(git -c user.name=hanuman -c user.email=hanuman@users.noreply.github.com commit-tree "$(git write-tree --missing-ok)" -m "media: $cmd $ch/$name")
# lease: if another run changed `media` since our clone, fail instead of wiping its files (the caller retries)
git push -q --force-with-lease="media:$had" origin "$new:refs/heads/media"
if [ "$cmd" = add ]; then for f in "$@"; do echo "https://raw.githubusercontent.com/sidryder510-spec/hanuman-hq/media/$ch/$(basename "$f")"; done; fi
