# part.sh "a-b c-d": re-render only those frame ranges (whole chunks), then rejoin
cd /home/claude/w/k2; S=1080; export S; npx esbuild render.jsx --bundle --platform=node --external:@resvg/resvg-js --outfile=render.cjs --log-level=error
. ./one.sh
for r in $1; do awk -v a=${r%-*} -v b=${r#*-} '$1>=a && $1<b' seg/jobs; done | sort -un > seg/redo; wc -l < seg/redo; xargs -P4 -L1 bash -c 'one $0 $1' < seg/redo
ls seg/?????.mp4 | sed "s/seg./file /" > seg/l.txt; ffmpeg -loglevel error -y -f concat -i seg/l.txt -c copy seg/all.mp4; ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 seg/all.mp4
