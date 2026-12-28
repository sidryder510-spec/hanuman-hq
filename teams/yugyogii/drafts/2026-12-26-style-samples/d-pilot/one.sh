one() { n=$(printf %05d $1); for j in 0 0.0011 0.0037 0.0071 0.012; do J=$j node render.cjs raw - $1 $2 $S 2>/dev/null > seg/$n.raw; w=$(( $(stat -c %s seg/$n.raw) / (S * S * 16 / 9 * 4) )); [ $w -eq $(($2-$1)) ] && break; echo "retry $1 $j $w"; done
ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s ${S}x$((S*16/9)) -r 30 -i seg/$n.raw -c:v libx264 -preset veryfast -crf 12 -pix_fmt yuv420p seg/$n.mp4; rm seg/$n.raw; }
export -f one
