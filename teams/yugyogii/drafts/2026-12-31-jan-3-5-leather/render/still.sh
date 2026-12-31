# still.sh reel "t,t,..." out.jpg width tile
R="$(cd "$(dirname "$0")" && pwd)"; cd "$R/$1"; F=$(mktemp -d); echo $2 | tr , '\n' | xargs -P5 -I{} sh -c 'a=$(python3 -c "print(int({}*30))"); python3 ../comp.py '$F' $a $((a+1)) || echo BAD {}'; ffmpeg -loglevel error -y -pattern_type glob -i "$F/*.jpg" -vf "scale=${4:-360}:-1,tile=${5:-6x1}" -frames:v 1 "$R/$3"; rm -r "$F"
