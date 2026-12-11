# YugYogii puppet-stage engine

Remotion compositions in the look Sid chose on 8 Dec 2026 (reference reel recipe: jointed paper-cut puppets on a lit stage, bunting, diya floor, Hindi key-word pills on top, English caption box at the bottom).

- `h1p.jsx` — Hanuman ep 1 (58 s): stage, puppet kit (Limb, Face, Shadow, Aura, Halo), Indra, Anjana, Vayu, Bal Hanuman, Sun, Rahu (head only), Airavata (four tusks), Brahma (four faces), mountain, vajra bolt, mala. Compositions `H1P` and `H1PThumb`.
- `puppet.jsx` — the first 10 s style test.
- `kit.jsx` — shared kit (stage, pills, captions, puppet parts, leaf, calendar, mala). `shani.jsx` — Shani margi Short (10 Dec), built on the kit.
- `sfx_h1.py` — synth SFX bed (wind, thunder, whoosh, chimes, bell) timed to ep 1.

Audio expected under `public/h1p/`: `voice.wav` (Charon narration + mantra), `music.wav` (`series/mkmusic2.py`, bhairav), `sfx.wav`.
Render: `npx remotion render h1p.jsx H1P out.mp4`, then `loudnorm=I=-15:TP=-1`.

- `h2p.jsx` — Hanuman part 2 ("शक्ति कैसे भूले?", Uttara Kanda 36), Shani format. Beat times from `h2p.timing.json` (copy of the episode's audio/timing.json).
- `voice.py` + workflow `yugyogii-voice.yml` — narration, committed back to `teams/yugyogii/episodes/<id>/audio/`. Trigger: commit `voice.txt` in the episode folder. Gemini Charon only since 11 Dec 2026 (edge-tts Madhur refused unless `allow_edge_tts`, with Sid's OK).
- One request per part (12 Dec 2026): `voice_mode` `whole` (default for Gemini) voices the whole part in ONE Gemini request, saves it as `audio/take.wav` + `take.json`, and `split_take.py` cuts it back into lines (pauses + Hindi syllable counts + a dynamic programme; refuses takes that run outside 0.13-0.32 s per syllable or lines outside 0.5-2x their expected length). Output `voice.wav` + `timing.json` are the same shape as before, so `even_pace.py` and the renders are unchanged. A saved take is reused while script, voice, style and model match: re-runs cost no request; delete `take.wav` to force a new take. If a split is refused, put `"split": {"cuts_s": [...]}` (N-1 times, from the pause list in `take.json`) in `lines.json` and re-run. Old path: `"voice_mode": "per_line"` or the workflow's `mode` input (one request per line, ~11 a part). Offline tests: `python tools/yugyogii/puppet/test_voice_split.py` (runs before every voice job).
- `music.py` — soft devotional bed made from scratch (tanpura in D, bansuri phrases in Bhupali, low pad); `python music.py out.wav <seconds>`. Mixed at volume 0.35, about 12 dB under the voice.
- Voice engine: set `"engine": "gemini"`, `"voice": "Charon"` (and optional `style`) in lines.json to use Gemini TTS; needs the `GEMINI_API_KEY` repo secret (free AI Studio key). Otherwise edge-tts.
- `even_pace.py` — runs after `voice.py` in the workflow: time-stretches (pitch kept) any 8+ word line more than 12% off the median pace, so the narration never speeds up mid-video. Part 2: Charon, 49.1 s, all full lines 2.4–3.1 words/s.
- Gemini free tier allows only a few TTS requests a minute and about 10 a day; the per-line path waits 22 s between lines (about 5 min a part), the whole-part path makes one request.
