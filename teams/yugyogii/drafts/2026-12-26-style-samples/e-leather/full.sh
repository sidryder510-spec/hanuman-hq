# full.sh out.mp4 : the whole film in 28 parts, four at a time, then the pilot's own sound
cd "$(dirname "$0")"; rm -rf c; mkdir c; N=3645; for i in $(seq 0 27); do echo "$(printf %02d $i) $((N*i/28)) $((N*(i+1)/28))"; done | xargs -P4 -L1 sh -c 'python3 comp.py c/$0.mp4 $1 $2 || echo BAD $0'
ls c/*.mp4 | sed "s/c./file /" > c/l.txt; ffmpeg -loglevel error -y -f concat -i c/l.txt -c copy c/v.mp4
ffmpeg -loglevel error -y -i c/v.mp4 -i ../k2/P8.mp4 -map 0:v -map 1:a -c copy -t 121.5 $1; ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 $1; echo DONE
