# YugYogii puppet-stage engine

Remotion compositions in the look Sid chose on 8 Dec 2026 (reference reel recipe: jointed paper-cut puppets on a lit stage, bunting, diya floor, Hindi key-word pills on top, English caption box at the bottom).

- `h1p.jsx` — Hanuman ep 1 (58 s): stage, puppet kit (Limb, Face, Shadow, Aura, Halo), Indra, Anjana, Vayu, Bal Hanuman, Sun, Rahu (head only), Airavata (four tusks), Brahma (four faces), mountain, vajra bolt, mala. Compositions `H1P` and `H1PThumb`.
- `puppet.jsx` — the first 10 s style test.
- `kit.jsx` — shared kit (stage, pills, captions, puppet parts, leaf, calendar, mala). `shani.jsx` — Shani margi Short (10 Dec), built on the kit.
- `sfx_h1.py` — synth SFX bed (wind, thunder, whoosh, chimes, bell) timed to ep 1.

Audio expected under `public/h1p/`: `voice.wav` (Charon narration + mantra), `music.wav` (`series/mkmusic2.py`, bhairav), `sfx.wav`.
Render: `npx remotion render h1p.jsx H1P out.mp4`, then `loudnorm=I=-15:TP=-1`.

- `h2p.jsx` — Hanuman part 2 ("शक्ति कैसे भूले?", Uttara Kanda 36), Shani format. Beat times from `h2p.timing.json` (copy of the episode's audio/timing.json).
- `voice.py` + workflow `yugyogii-voice.yml` — free edge-tts narration (hi-IN-MadhurNeural, one rate per episode), committed back to `teams/yugyogii/episodes/<id>/audio/`. Trigger: commit `voice.txt` in the episode folder.
- `music.py` — soft devotional bed made from scratch (tanpura in D, bansuri phrases in Bhupali, low pad); `python music.py out.wav <seconds>`. Mixed at volume 0.35, about 12 dB under the voice.
- Voice engine: set `"engine": "gemini"`, `"voice": "Charon"` (and optional `style`) in lines.json to use Gemini TTS; needs the `GEMINI_API_KEY` repo secret (free AI Studio key). Otherwise edge-tts.
- `even_pace.py` — runs after `voice.py` in the workflow: time-stretches (pitch kept) any 8+ word line more than 12% off the median pace, so the narration never speeds up mid-video. Part 2: Charon, 49.1 s, all full lines 2.4–3.1 words/s.
- Gemini free tier allows only a few TTS requests a minute; `voice.py` waits 22 s between lines, so a 12-line part takes about 5 min.
