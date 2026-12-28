# mux.sh out.mp4 : sound (gain to about -14 LUFS, limited) + grain + phone-friendly encode, in four parallel parts
set -e; cd /home/claude/w/k2; python3 audio.py
ffmpeg -loglevel error -y -i mix.wav -af "volume=${G:-4}dB,aresample=176400,alimiter=limit=0.78:level=0:attack=1:release=60,aresample=44100" -t 121.5 -c:a aac -b:a 160k mix.m4a
rm -f seg/p?.mp4; for i in 0 1 2 3; do a=$((3645*i/4)); b=$((3645*(i+1)/4)); ffmpeg -loglevel error -y -threads 1 -i seg/all.mp4 -loop 1 -r 30 -i grain.png -filter_complex "[0:v]trim=start_frame=$a:end_frame=$b,setpts=PTS-STARTPTS[x];[1:v]format=rgba,colorchannelmixer=aa=0.07[g];[x][g]overlay=shortest=1,format=yuv420p[v]" -map "[v]" -c:v libx264 -preset veryfast -crf 21 seg/p$i.mp4 & done; wait
printf "file p0.mp4\nfile p1.mp4\nfile p2.mp4\nfile p3.mp4\n" > seg/p.txt
ffmpeg -loglevel error -y -f concat -i seg/p.txt -i mix.m4a -map 0:v -map 1:a -c copy -movflags +faststart $1
ffmpeg -i $1 -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E " I:|Peak:" | tail -2; ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 $1; ls -la $1
