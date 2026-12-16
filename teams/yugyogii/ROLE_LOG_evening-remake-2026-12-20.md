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

**4. Voice.** Pending Sid's OK. Gemini Charon, one request per video, after the ~13:30 IST quota reset; check each take is under 88 s.

**5. Visual Designer.** Pending OK. New puppet scenes, cover = cover_text in the centre 1:1 (y 420-1500), checked at 9:16, 3:4, 1:1;
end pill "फ़ॉलो कीजिए" at the last line +0.8 s.

**6. Editor.** Pending OK. render.py + qa.py, AI label.

**7. Publisher.** Pending OK. meta_queue.json entries at 19:30 +05:30 on each day with FB/IG follow lines, YT description line 2,
thumbs.json first comment = first_comment_question then the subscribe line. Each video needs Sid's posting OK before it is queued.

**8. Analyst.** Read Sun 27 Dec against evening reels 12-19 Dec (metrics above).
