Render one reel: copy this folder out of the repo, `npm i @resvg/resvg-js`, Python with numpy and opencv, then in the reel's folder:
`python3 ../voice.py <episode audio folder> <seconds> <offsets>` (roti 0,0,0,0,0,0,.9,1.4; dana 0,0,0,0,0,0,0,0,.5,1.1; dehri 0,0,0,0,0,0,0,.2,.9), `python3 ../texts.py`, `node ../caps.mjs`, `python3 tools/yugyogii/puppet/music.py music.wav <seconds>`, `python3 ../audio.py`; then `bash full.sh <reel>`, `bash mux.sh <reel> master.mp4`, `bash enc.sh <reel> post.mp4`.
The font path is in texts.py (Poppins ExtraBold).
