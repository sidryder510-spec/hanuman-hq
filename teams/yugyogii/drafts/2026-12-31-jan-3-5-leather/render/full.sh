# full.sh reel [parts]: 24 parts, five at a time -> reel/c/v.mp4
R="$(cd "$(dirname "$0")" && pwd)"; cd "$R/$1"; N=$(python3 -c "print(round($(cat dur.json)*30))"); mkdir -p c; for i in ${2:-$(seq 0 23)}; do k=$(printf %02d $i); rm -f c/$k.mp4; echo "$k $((N*i/24)) $((N*(i+1)/24))"; done | xargs -P4 -L1 sh -c 'python3 ../comp.py c/$0.mp4 $1 $2 || echo BAD $0'
ls c/[0-9]*.mp4 | sed "s/c./file /" > c/l.txt; ffmpeg -loglevel error -y -f concat -i c/l.txt -c copy c/v.mp4; ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 c/v.mp4
