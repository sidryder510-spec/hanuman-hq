# clip.sh out.mp4 "a-b c-d" (seconds): render just those spans, with the current sound
cd /home/claude/w/k2; npx esbuild render.jsx --bundle --platform=node --external:@resvg/resvg-js --outfile=render.cjs --log-level=error; S=1080; export S
rm -rf cs; mkdir cs; n=0; for r in $2; do python3 -c "
import sys;a,b='$r'.split('-');a=round(float(a)*30);b=round(float(b)*30);n=$n
for i,x in enumerate(range(a,b,15)): print('%02d%03d'%(n,i),x,min(b,x+15))"; n=$((n+1)); done > cs/jobs
cj() { for j in 0 0.0011 0.0037 0.0071; do J=$j node render.cjs raw - $2 $3 $S 2>/dev/null > cs/$1.raw; [ $(stat -c %s cs/$1.raw) -eq $((($3-$2)*S*S*16/9*4)) ] && break; echo retry $1 $j; done; ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i cs/$1.raw -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p cs/$1.mp4; rm cs/$1.raw; }
export -f cj; xargs -P4 -L1 bash -c 'cj $0 $1 $2' < cs/jobs
ls cs/*.mp4 | sed "s/cs./file /" > cs/l.txt; ffmpeg -loglevel error -y -f concat -i cs/l.txt -c copy cs/v.mp4
f=""; k=0; for r in $2; do f="$f[0:a]atrim=${r%-*}:${r#*-},asetpts=PTS-STARTPTS[a$k];"; k=$((k+1)); done; m=$(for i in $(seq 0 $((k-1))); do printf "[a$i]"; done)
ffmpeg -loglevel error -y -i ${SND:-P5.mp4} -filter_complex "$f${m}concat=n=$k:v=0:a=1[o]" -map "[o]" cs/a.m4a; ffmpeg -loglevel error -y -i cs/v.mp4 -i cs/a.m4a -c copy -shortest $1; ffprobe -v error -show_entries format=duration -of csv=p=0 $1
