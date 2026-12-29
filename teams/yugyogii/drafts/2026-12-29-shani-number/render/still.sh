# still.sh "t,t,..." out.jpg width tile
cd "$(dirname "$0")"; F=$(mktemp -d); echo $1 | tr , '\n' | xargs -P4 -I{} sh -c 'a=$(python3 -c "print(int({}*30))"); python3 comp.py '$F' $a $((a+1)) || echo BAD {}'; ffmpeg -loglevel error -y -pattern_type glob -i "$F/*.jpg" -vf "scale=${3:-360}:-1,tile=${4:-6x1}" -frames:v 1 $2; rm -r "$F"
