# Skills used by the Hanuman teams (added 8 Dec 2026, Sid)
All MIT-licensed, copied unchanged; each folder keeps its upstream licence.
- sound-effects (Barty-Bart/motion-graphics): real CC0 sound kit + measured sound pass. Used by YugYogii and AMM renders.
- motion-art-direction, color-motion, shot-composition, beat-sync-editing, animation-principles, motion-background
  (iart-ai/motion-design-skills): review rulebook for every Short/Reel (Mahadev, Brahma, Vishnu).
- animate (cth9191/animate): procedural canvas styles (cut paper, riso, math, pixel...). Parked: needs Playwright/Chromium;
  candidate for a future YugYogii side series or AMM charts only.
Not copied: explainer-*, motion-broll, object-separation (product/talking-head), after-effects, logo-animation, remotion-video.
- yt-audit, yt-chapters, yt-comment, yt-edit, yt-package, yt-plan, yt-retention, yt-script, yt-seo, yt-shorts, yt-viral
  (Jakeschincariol/youtube-agent-skill, added 24 Dec 2026, Sid: "Install this skill for all channels"): YouTube writing and
  checking skills, six stdlib-only Python checkers (no network, no keys, no installs). Nothing in it posts. Where each team
  uses it, and from when: the "YouTube agent skill" section of each team file. Notes for every run:
  - The skills look for `~/.claude/youtube/voice.md`. Don't make one and don't ask Sid for videos: the team file is the voice profile.
  - `hookscore.py` and `title.py` read English only. On Hindi text the scores are wrong (a Hindi hook scores 11, and a name
    shared by title and cover isn't caught). Never use them on YugYogii text.
  - yt-viral mentions `yt-dlp`: don't install it; feed it from `data/scout/` instead.
  - yt-plan's "three uploads a week" and yt-script's "one ask" / 150 wpm don't override team cadence, CTA or voice rules.
  - Tool scores are advice to the maker. The team's own gate (YugYogii 9/10 Reviewer, AMM quality bar) still decides.
