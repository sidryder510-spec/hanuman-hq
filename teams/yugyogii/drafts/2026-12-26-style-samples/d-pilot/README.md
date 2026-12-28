# Big-face pilot: yt-kaushalya, 121.5 s, 58 shots
Pure SVG in React, rendered with resvg (no browser). Needs: Poppins fonts, the episode's `audio/voice.wav` in `ep/audio/`, `grain.png` (1080x1920 paper noise), node with react, react-dom, esbuild and @resvg/resvg-js, ffmpeg.
Paths inside point to the working folder it was made in (`/home/claude/w/k`); change them first.
1. `python3 texts.py` draws the Hindi words as pictures (needs raqm for conjuncts). `amp.json` = loudness of the voice, 30 a second, drives the mouths.
2. `run.sh` renders every frame (about 5 min on 4 cores). `part.sh "from-to"` re-renders only those frames.
3. `audio.py` mixes voice, music bed (tools/yugyogii/puppet/music.py) and effects with the voice ducking the rest; `mux.sh out.mp4` joins and checks loudness.
- `base.jsx` heads and effects from sample A, `cast.jsx` characters, jointed arms, side-view heads, box, fish, sea, palace, `scene.jsx` the shots (`SHOTS`) and on-screen words (`SAY`).
- resvg aborts on a see-through layer that only touches the frame edge: shapes far off screen must not carry group opacity.
