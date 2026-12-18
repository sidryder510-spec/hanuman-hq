# Evening remake test, 20-26 Dec — Mahadev role log (16 Dec 2026)

Sid (16 Dec, 17:06 IST, Read the shared Instagram link thread): the evening Hanuman reels get no traction; pick the niche's best-performing
reel and make our reel on the same topic, completely different. (17:12 IST) "Start Sun 20 Dec". Slot 19:30 IST, Sun 20 to Sat 26 Dec.
Review Sun 27 Dec: IG saves+shares and follows per 1,000 views, FB follows per 1,000 plays, YT subs gained, vs evening reels 12-19 Dec.
Rules: teams/MAHADEV_YUGYOGII.md "Evening slot test" and "Follow ask". Each role ran its own leg. Nothing rendered, voiced or queued yet.

**1. Scout.** Seven topics from the free scout (data/scout/2026-12-12..16.md, views vs that channel's median). Study only: no footage,
audio, text or thumbnail of theirs is used. Last 3 picked now from the 12-16 Dec scouts so Sid can OK all 7 by Sat 19 Dec; if the
17-18 Dec scout shows a bigger outlier, it can swap in for one of Thu-Sat. Instagram scouting still off (META_PAGE_TOKEN_MIRA not set).

| Day | id | Topic (their reel, outlier) | Our hook kind |
|---|---|---|---|
| Sun 20 (Gita Jayanti) | remake-gita-akela | "When no one supports you, 7 things" (4,050x) | own-life question, Gita 6.5 + 9.22 |
| Mon 21 | remake-gotra | why gotra before marriage (2,073x) | practice question |
| Tue 22 | remake-narak-dwar | 7 signs of going to narak (1,021x) | hidden fact: the answer is in the Gita, 16.21 |
| Wed 23 (Datta Jayanti) | remake-kutta-dharma | is keeping a dog pap or punya? (655x) | own-life question, Yudhishthira's dog |
| Thu 24 | remake-dwarka | Dwarka's sunken door (2,978x) | paradox: the sea spared one house |
| Fri 25 | remake-manav | how God made humans (3,106x, 26.5M) | hidden fact: why we are "manav" |
| Sat 26 (eve of Mandala Puja) | remake-sabarimala | Sabarimala 18 steps (1,556x) | temple rule, 41-day vow |
Score 8/10 (three days tie to a festival; two picks are from 4-day-old scouts).

**2. Hook & Script Writer.** Seven scripts in episodes/<id>/lines.json, 156-179 words each, long arm (aim 65-80 s, cap 88 s, under the
90 s Facebook Reels limit; all 7 on one length so topic is the only change). Each: question on screen and spoken at frame 0, a second
open loop by ~4 s ("जवाब गरुड़ पुराण में नहीं, गीता में है"), the source named on screen, one own lesson line, and a numbered comment
ask as the last line that matches the first comment. No boon or result promised. Follow ask stays visual (pill + captions), not spoken.
Score 8.5/10.

**3. Source check.** Every verse or story line carries its source in `src` and in `sources` (all read 16 Dec 2026 unless noted there).
Changes made by this check: narak topic moved from Garuda Purana (chapter not checkable) to Gita 16.21-22; the "Dwarkadhish temple stands
on Krishna's palace" claim dropped (no source); undersea finds said as some scholars' view, not proof; 18-step meaning and Dattatreya's
dogs as Vedas said as मान्यता; women-entry dispute left out; gotra law line from the 1946 Act text. To recheck on vedabase before voice:
Bhagavata 3.12.56 and 3.13.11 (manav script). Score 8.5/10.

**4. Voice.** Done 16 Dec (Sid's "Render all 7", 12:14Z). Gemini Charon, one take per video, all under 88 s: gita-akela 68.4 s,
gotra 55.7, narak-dwar 70.6, kutta-dharma 69.8, dwarka 62.0, manav 55.2, sabarimala 73.7 (commit 085c2fe). Score 8/10 (gotra and manav
came out shorter than the 65 s aim; kept, since the scripts are approved and length is the same arm for all).

**4a. Analyst check before render** (Sid asked 16 Dec 12:24Z). Fresh Meta insights (baaa7fd): this week's evening reels hold 7-11 s on
IG and ~4 s on FB, with saves, shares and follows near zero; the 95 s Bhima reel held 35 s. No drop-off curve in the API. Kept the
lengths; added a second pill teasing the answer at ~1.6 s in all 7 so the reason to stay is on screen before the 4 s mark.

**5. Visual Designer.** Done 16 Dec. One puppet scene per spoken line (12-14 scenes each) in tools/yugyogii/puppet/r*.jsx on kit.jsx
(new cast and props, additive; old comps still bundle). Each reel: frame-0 question pill + answer tease at ~1.6 s, source pills,
English captions, numbered options card, "कमेंट कीजिए" then "फ़ॉलो कीजिए" at the last line +0.8 s. Covers: cover_text title + pill at
y 450-760, figures below, all inside the centre 1:1 (y 420-1500). Checked every line's frame and the cover in a local contact sheet
(text drawn as bars there, no Devanagari font); fixes made: dark-self box became a shadow, CTA figures shrunk under the options,
rishi medal cropped to a bust, narak gates enlarged, Dwarka stones moved up out of the caption band, Sabarimala pilgrim moved off the
temple. Final check is the workflow's QA sheet with real fonts. Score 8/10.

**5a. Visual Designer, cover upgrade** (Sid 16 Dec 13:02Z: "Upgrade the 7 cover but make it 10"). Bar: each cover must clearly beat
YouTube's own AI cover for Makardhwaj (rated 7) and our old puppet cover (rated 6). Free tools only: Z-Image Turbo on free CPU runners
(yugyogii-stills-cpu.yml, 720x1280, 8 steps) plus two free painterly stills; text set by tools/yugyogii/cover_compose.py (Noto
Devanagari Black title, orange answer pill, YugYogii mark fixed just under the pill on every cover, dark fade only behind the text,
crop sheet at 9:16, 3:4 and 1:1 for each). Faces, title, pill and mark checked inside the centre 1:1 (y 420-1500) on every cover.
Redraws and why: Kutta's first art gave Yudhishthira a crown and jewels (wrong: he walks the last stretch as an ascetic), redrawn
bareheaded in bark cloth hugging the dog with Indra's chariot above; Gotra's first art read as an old man with a young bride,
redrawn as a young couple at the havan under a giant rishi with ancestors behind; Narak's mark had sat on the walking man's head,
so the mark moved to one fixed spot under the pill on all 7; Dwarka showed the whole city, not the one house the sea spared
(Vishnu Purana), so it was redrawn: the new art is one glowing golden palace with the peacock flag, standing alone on its rock while waves break around it; the title sits over the sky and the palace fills the 1:1.
Scores against the 7 and 6: Gita 9, Narak 9, Manav 9, Sabarimala 9, Gotra 9, Kutta 9, Dwarka 9. Not 10 because the free art
is drawn at 720x1280 and goes slightly soft at 1080x1920; paid upscalers and models are out under the no-spend rule.

**6. Editor.** Done 16 Dec. yugyogii-puppet rendered all 7 one at a time on free CPU runners, loudnorm -15, QA sheet each, hosted on
the media branch: dwarka 63.3 s / -15.1 LUFS, gita-akela 69.7 / -15.1, gotra 56.9 / -15.4, kutta-dharma 71.0 / -15.0, narak-dwar
71.8 / -15.3, manav 56.4 / -15.2, sabarimala 75.0 / -15.0, all 1080x1920 h264+aac. Narak's first run failed on a tally that counted
below zero before its scene started (String.repeat(-1)); clamped in rnarak.jsx (78ae70e), then every frame of narak, kutta, manav and
sabarimala was rendered locally at 1/30 s steps with no errors before re-running. QA sheets read line by line: captions match the
approved scripts, source pills present, CTA pill at the last line. AI label goes on at upload. Score 8.5/10.

**6a. YouTube check** (Sid asked 16 Dec 12:51Z). Last 7 days to 13 Dec: 2,574 views, 26 s average, 49% viewed, about half stay past
the opening, 88 likes, 4 shares, +5/-1 subs. 14-16 Dec Shorts not in the API yet (2-3 day lag). Nothing here changed the renders.

**7. Publisher.** Packs written (episodes/remake-*/PUBLISH_PACK.md): YT title, description with the subscribe line as line 2, FB caption
ending "Page फ़ॉलो कीजिए 🙏", IG caption ending "YugYogii को फ़ॉलो कीजिए 🙏", first comment = numbered question (+ subscribe line on
YT), AI label. Sid's posting OK 17 Dec 08:05 IST ("Queue all 7"): all 7 added to meta_queue.json (IG + FB cross-post,
YouTube direct upload via yt_description) and thumbs.json (YouTube first comment + subscribe line), checked against each pack.

**8. Analyst.** Read Sun 27 Dec against evening reels 12-19 Dec (metrics above).
