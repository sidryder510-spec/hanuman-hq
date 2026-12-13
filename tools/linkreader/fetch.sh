#!/usr/bin/env bash
# Fetch and decrypt a link-reader result, then delete its branch.
#   tools/linkreader/fetch.sh <tag> <private-key.pem> <outdir>
# The private key lives with the Claude project (/mnt/project-files/.linkreader/reader_key.pem), never in this repo.
set -euo pipefail
tag=$1 key=$2 out=$3
[[ "$tag" =~ ^[a-z0-9-]{1,40}$ ]] || { echo "bad tag"; exit 1; }
repo=${LINKREADER_REPO:-https://github.com/sidryder510-spec/hanuman-hq}
tmp=$(mktemp -d)
git -C "$tmp" init -q
git -C "$tmp" fetch -q --depth 1 "$repo" "refs/heads/linkreader/$tag"
git -C "$tmp" show FETCH_HEAD:key.enc > "$tmp/key.enc"
git -C "$tmp" show FETCH_HEAD:data.enc > "$tmp/data.enc"
k=$(openssl pkeyutl -decrypt -inkey "$key" -pkeyopt rsa_padding_mode:oaep -in "$tmp/key.enc")
mkdir -p "$out"
openssl enc -d -aes-256-cbc -pbkdf2 -pass "pass:$k" -in "$tmp/data.enc" | tar xzf - -C "$out"
rm -rf "$tmp"
if [ "${KEEP_BRANCH:-}" != 1 ]; then
  gh api -X DELETE "repos/sidryder510-spec/hanuman-hq/git/refs/heads/linkreader/$tag" >/dev/null && echo "branch deleted"
fi
echo "read $out/report.md"
