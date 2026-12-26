# enc.sh in.mp4 in.wav out.mp4 [grain.png]: phone-friendly file, same loudness as the channel's renders
if [ -n "$4" ]; then G=(-loop 1 -i "$4" -filter_complex "[2]format=gray,format=gbrp[g];[0]format=gbrp[v];[v][g]blend=all_mode=softlight:shortest=1,format=yuv420p[o]" -map "[o]"); else G=(-map 0:v); fi
ffmpeg -loglevel error -y -i "$1" -i "$2" "${G[@]}" -map 1:a -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -af loudnorm=I=-15:TP=-1.5 -ar 48000 -c:a aac -b:a 160k -t 17.95 -movflags +faststart "$3"
