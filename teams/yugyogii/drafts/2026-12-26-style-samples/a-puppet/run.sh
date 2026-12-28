# full render, 4 chunks at once, then mux; paper grain on top
set -e
rm -rf seg; mkdir seg; N=539; for i in 0 1 2 3; do a=$((N*i/4)); b=$((N*(i+1)/4)); (node render.cjs raw - $a $b 1080 | ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -preset fast -crf 14 -pix_fmt yuv420p seg/$i.mp4) & done; wait
for i in 0 1 2 3; do echo "file $i.mp4"; done > seg/l.txt; ffmpeg -loglevel error -y -f concat -i seg/l.txt -c copy seg/all.mp4
ffprobe -v error -show_entries stream=nb_frames,duration -of csv seg/all.mp4
