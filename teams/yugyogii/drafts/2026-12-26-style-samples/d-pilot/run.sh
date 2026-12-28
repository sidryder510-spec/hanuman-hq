# full render: one chunk per shot, 4 at once; a chunk that aborts is retried a hair later in time; then grain, sound, -14.5 LUFS
cd /home/claude/w/k2; S=${1:-1080}; export S; rm -rf seg; mkdir seg
node -e "
const s=require('fs').readFileSync('scene.jsx','utf8').match(/SHOTS = \[(.*?)\];/)[1];const T=[...s.matchAll(/\[([\d.]+), [\w.]+\]/g)].map(m=>Math.ceil(+m[1]*30-1e-6));T.push(3645);
for(let i=0;i<T.length-1;i++)for(let a=T[i];a<T[i+1];a+=30)console.log(a,Math.min(a+30,T[i+1]))" > seg/jobs
one() { n=$(printf %05d $1); for j in 0 0.0011 0.0037 0.0071 0.012; do J=$j node render.cjs raw - $1 $2 $S 2>/dev/null > seg/$n.raw; w=$(( $(stat -c %s seg/$n.raw) / (S * S * 16 / 9 * 4) )); [ $w -eq $(($2-$1)) ] && break; echo "retry $1 $j $w"; done
ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s ${S}x$((S*16/9)) -r 30 -i seg/$n.raw -c:v libx264 -preset veryfast -crf 12 -pix_fmt yuv420p seg/$n.mp4; rm seg/$n.raw; }
export -f one; xargs -P4 -L1 bash -c 'one $0 $1' < seg/jobs
ls seg/*.mp4 | sed "s/.*/file '..\/&'/" | sed "s/'..\/seg\//'/" > seg/l.txt; ffmpeg -loglevel error -y -f concat -i seg/l.txt -c copy seg/all.mp4; ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 seg/all.mp4; echo DONE
