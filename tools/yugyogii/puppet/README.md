# YugYogii puppet-stage engine

Remotion compositions in the look Sid chose on 8 Dec 2026 (reference reel recipe: jointed paper-cut puppets on a lit stage, bunting, diya floor, Hindi key-word pills on top, English caption box at the bottom).

- `h1p.jsx` — Hanuman ep 1 (58 s): stage, puppet kit (Limb, Face, Shadow, Aura, Halo), Indra, Anjana, Vayu, Bal Hanuman, Sun, Rahu (head only), Airavata (four tusks), Brahma (four faces), mountain, vajra bolt, mala. Compositions `H1P` and `H1PThumb`.
- `puppet.jsx` — the first 10 s style test.
- `kit.jsx` — shared kit (stage, pills, captions, puppet parts, leaf, calendar, mala). `shani.jsx` — Shani margi Short (10 Dec), built on the kit.
- `sfx_h1.py` — synth SFX bed (wind, thunder, whoosh, chimes, bell) timed to ep 1.

Audio expected under `public/h1p/`: `voice.wav` (Charon narration + mantra), `music.wav` (`series/mkmusic2.py`, bhairav), `sfx.wav`.
Render: `npx remotion render h1p.jsx H1P out.mp4`, then `loudnorm=I=-15:TP=-1`.
