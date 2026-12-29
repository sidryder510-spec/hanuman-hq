# full.sh out.mp4 [parts]: 28 parts, four at a time, then sound
cd "$(dirname "$0")"; N=2007; mkdir -p c; P=${2:-$(seq 0 27)}; for i in $P; do k=$((10#$i)); rm -f c/$(printf %02d $k).mp4; echo "$(printf %02d $k) $((N*k/28)) $((N*(k+1)/28))"; done | xargs -P4 -L1 sh -c 'python3 comp.py c/$0.mp4 $1 $2 || echo BAD $0'
ls c/[0-9]*.mp4 | sed "s/c./file /" > c/l.txt; ffmpeg -loglevel error -y -f concat -i c/l.txt -c copy c/v.mp4; bash mux.sh $1
