# parts.sh out.mp4 "00 03 ..." : remake only these of the 28 parts, then join and add the sound
cd "$(dirname "$0")"; N=3645; for i in $2; do k=$((10#$i)); rm -f c/$i.mp4; echo "$i $((N*k/28)) $((N*(k+1)/28))"; done | xargs -P4 -L1 sh -c 'python3 comp.py c/$0.mp4 $1 $2 || echo BAD $0'
ls c/[0-9]*.mp4 | sed "s/c./file /" > c/l.txt; ffmpeg -loglevel error -y -f concat -i c/l.txt -c copy c/v.mp4
ffmpeg -loglevel error -y -i c/v.mp4 -i ../k2/P8.mp4 -map 0:v -map 1:a -c copy -t 121.5 $1; ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 $1; echo DONE
