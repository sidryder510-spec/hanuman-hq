# Two sample openings: puppet with big faces, and the winners' style (26 Dec 2026)
Ask: Sid 26 Dec 18:42 IST "Make one sample and also make one more sample with the winners style". Samples to compare, not posts:
nothing uploaded, queued or published; the 20-upload recipe and every queued video are unchanged.
Story: Ravana's three lessons (`yt-ravan-seekh`), 18 s each, 1080x1920, existing Charon take (no new voice request).

**1. Strategist.** Fix list from the 26 Dec frame check: small puppets, empty sky, mood mismatch, slow picture changes, English box.
Three clips so one thing can be judged at a time: current; A = same words, new pictures; B = the winners' way (words and pictures).
**8. Researcher.** From the doc "AMM and YugYogii against 10k+ view Shorts": 11 of 15 hits open inside an event or on a bold statement, large figure or
full scene first, mostly no text, a new picture about every 3.5 s.
**2. Writer.** A keeps lines 1-5 as recorded. B uses recorded lines 1, 4, 5, 6 (war over, the arrow, last breaths, ten heads in the dust); the question and the
source sentence are left out of the opening, "लोक कथा" stays on screen in small type. A full video in style B must still say "not in Valmiki" inside the story.
**3. Visual Designer.** A: `a-puppet/scene.jsx`, new close-up puppets in the same paper-cut, stitched look (9 shots). B: `b-winners/`, 11 shots.
B art is made with free models: Z-Image and Kontext on Hugging Face until its free daily limit stopped them after 8 runs, then FLUX.2 Klein 4B (Apache-2.0)
with a reference picture on free GitHub runners (branch `style-samples-2026-12-26`; that workflow is not on main). About 40 min a picture, several at once.
**4. Editor.** A renders locally without a browser (resvg), about 100 s for 18 s of video. B moves by camera, breathing, hair, fire and light over stills.
The free video tool made one moving clip, but this session's network does not allow downloading it, so characters in B do not act or speak.
**10. Fact-Checker (separate check, first versions).** No spoken line wrong. Sent back: flames on Lanka (Valmiki has the city burning earlier, not at Ravana's death),
Ravana's mark in B (needs three ash stripes), Lakshman's mark in B, "लोक कथा" missing late in B. All four changed; the re-check passes them, with the marks in B's small shots only partly clear.
Still short of the text in B: fewer than twenty arms, and five heads instead of ten in the lying shot.
**9. Reviewer (two separate checks on frames, by reviewers who made neither; lowest item counts).** First versions: current 1, A 5, B 3. Final versions: **current 2, A 6, B 5**.
A: opening and faces work, Ram's forearms look detached at 12-13 s. B: strongest first two seconds and Ravana's face stays the same man in every shot, but the arrow hit is weak
(6.7-8 s, no arrow stays in him), the number of heads changes from shot to shot, and there is no hook text. Both are under 9, so neither may be posted as it is.
**6-7. Publisher and first comment.** Not used: samples only.
**Not checked:** nobody has listened to the sound; loudness is measured (-15.1 and -15.4 LUFS, current -15.2).
**Work per 2-minute video (estimates from this run).** A: about 55 drawn shots, reusable puppets, about 12 min of rendering. B: about 40 to 55 pictures at 40-45 min each on free runners, up to about 18 at once,
so 2 to 3 hours plus redraws (about a third needed one) and about 30 min of rendering. One B video a day is realistic, two is tight.
**Clips:** `style-samples/` in the YugYogii channel's shared files. **Waits on Sid:** which style goes into the comparison test planned from about 16 Jan, after the 12 Jan read.

# Round 2: the winners' style fixed (27 Dec 2026)
Ask: Sid 27 Dec 01:30 IST "Winners' style" = the look to prepare for the January test. Not a yes to post. Nothing uploaded, queued or published.
**Scores (a new reviewer each time, frames only, lowest item counts):** first 5, after repairs 6, then 7, **last 7** (pull 8, clear 8.5, mood 8.5, faces 7, acting 7, faults 7.5, pace 8.5).
One fault from the last check (his beard changed when he laughed) was fixed after it and has not been scored again. Under 9, so it may not be posted.
**Fact-check:** two fails on the way (Lakshman at the head instead of the feet, upright marks on side heads), both fixed; the last check passes. It ran before the mouth and beard fixes, which change faces only.
**Changed:** ten heads in every wide shot, arrow stays in the chest, hook line for 1.7 s, faces that act (wake, speak, roar, clench, laugh), Lakshman at the feet, dhoti, upright crown, Shri Ram serious.
**How the acting works:** 2 or 3 drawn faces of the same still, morphed over the face area only (`act.py`), so nothing else drifts. The patch must reach below the open jaw, or old teeth show under the new mouth.
**Video model tried and dropped:** FastWan 2.2 TI2V 5B (Apache-2.0) on free runners moves well with the light decoder (30 to 50 min a clip) but the arrow, forehead mark and skin drift. The "Turbo" 5B model is non-commercial, so not used.
**What stops a 9:** bodies and side heads hold still while faces swap; Shri Ram's release jumps; stripes and necklace differ between shots.
**Work per 2-minute video (estimate, higher than round 1):** each scene now needs 1 to 3 pictures at about 40 min each, about 10 at once, plus redraws. Plan on one video every two days, not one a day.
**Not checked:** nobody has listened to the sound (-15.5 LUFS, peak -1.3 dBFS). `fix.py` lacks four small helpers used for two finished pictures (`rav`, `hit`), so run it with names, not whole.
**Clip:** `C-winners-style-fixed.mp4` in the channel's shared files. **Waits on Sid:** another round for a 9, or not. A test only from about 16 Jan, if Sid agrees after the 12 Jan read.

# Round 3: bodies that move, last try at a 9 (27 Dec 2026)
Ask: Sid 27 Dec 09:44 IST "One more round". Ten new pictures (thrown back by the arrow, gripping it, shouting, leaning back laughing, Shri Ram's release), one skin tone, stripes and necklace in every shot.
**Score: 7 again** (pull 8, clear 8, mood 8, faces 7, acting 7, faults 7, pace 8). **Fact-check: pass** after two fails on Shri Ram's release (a patched frame drew a line across his neck; that frame is gone).
Two reviewers said the same: a 9 needs real in-between movement and one Ravana drawn the same everywhere. Clip: `D-winners-style-last-round.mp4`. Nothing uploaded, queued or published.

# Trial: one 5-second shot with a 2D rig (27 Dec 2026)
Ask: Sid 27 Dec 12:02 IST "Try the 2D shot" (a trial, not a yes to post). Compared with the court scene of the last sample (14.36 to 16.45 s).
**Build (`c-rig/`):** one court drawing cut into parts. Head turns through a depth map, eyes and lids drawn in code, a jaw joint driven by the recorded line, chest that breathes and turns, arm on elbow and wrist, hair and earrings on springs, nine side heads that lean and blink. The old puppet code only moves flat shapes, so it was not reused.
**Blind scores, a new reviewer each time, lowest item counts (rig / sample's scene):** version 1: 3 / 5, version 2: 5 / 4, version 3 (delivered): **4 / 4**. Acting alone: 5, 5, 6 for the rig against 5, 4, 4. These checks look at one short scene frame by frame, so they run lower than the 7 for the whole sample.
**What still looks stiff:** the lifted arm looks stuck on at the elbow; smears where hair and neck were filled in; the arm moves fast, then holds; the same half smile under every word; side heads hang behind him.
**Verdict:** the hope for an 8 did not hold. Movement is better than stills, but every joint shows unless each pose is drawn properly.
**Work, by the clock:** 1 h 40 min from start to version 3 for one 5-second shot. About an hour of that is setting up one person in one pose; a further shot in the same pose is about 20 min with checks; 5 s renders in about 2 min.
**A 2-minute video (estimate from that):** about 24 shots and 8 to 10 set-ups, so about 20 working hours, two days as before. Perhaps a day and a half once Ravana's set-ups can be reused.
**Hands:** the picture model draws raised fingers that read as rude (hp_a, hp_b, pn_b). Never use one without looking; `curl.py` repairs pn_b.
**Not checked:** nobody has listened to the sound. Religious details checked by the last reviewer: nothing wrong.
**Sid, 27 Dec 14:30 IST:** "Stop, use puppets". Work on this style and the rig stops. Next: `JANUARY_TEST_PLAN.md`.

# Pilot: one full video with big-face puppets (27 and 28 Dec 2026)
Ask: Sid 27 Dec 14:33 IST "Make the pilot" (a yes to make it, not to post it). Limit told to Sid: two fixing rounds after the first score, then stop.
**Story:** yt-kaushalya, planned for 14 Jan in today's look. Script, fact-check and Charon take reused as they are, so the only difference is the picture, the effects and the cover. The same story can't go out in both looks: Sid picks one.
**Made:** 58 shots in 121.5 s, faces fill the frame, mouths follow the voice, no English box, words kept above the app's title area. Code in `d-pilot/`.
**Scores (a new reviewer each time, lowest of nine items): 6, 6, then 7.** Last: hook 9, pacing 9, source 9, **pictures 7**, sound 9 (measured), cover 8, title 9, comment and CTA 9, script 9.
**Today's look, same story, same strict first reviewer:** hook 5, pacing 6, pictures 4 (its own batch check had given 9 all round, so the two checks don't use the same yardstick).
**What holds it at 7:** joints that look stuck on in the wedding, "रुको!" and "मेरे संदूक में" shots; Kaushalya's hands don't hold baby Ram; the box and the fish hang in the air; calm faces when the box opens; the cover's text sits low.
**Ceiling:** two reviewers said the flat style tops out at about 8. A 9 needs real body acting in the abduction, wedding and sword charge.
**Fact-check:** passes. One must-fix after the last score (Ravana's hand on the front of Kaushalya's shoulder at 41 to 43 s) was moved to her sleeve; that change was checked by the maker only.
**Work by the clock:** about 1 h 5 min for the whole pilot with its checks (14:34 to 15:09 IST on 27 Dec, 01:32 to 02:00 IST on 28 Dec), script and voice not included. The cast, sea, palace and box can be reused.
**By the plan's rule** (under 9 after two rounds = no test) the January look test is off unless Sid changes the bar.
**Sound:** checked later on 28 Dec, see below. Nothing uploaded, queued or published.

## Sound check of the pilot (28 Dec 2026, 07:16 to 07:40 IST)
Sid: "why can't anyone hear do the needful socyou cannhear it". Two free tools now do it for any finished video:
- `tools/yugyogii/listen_mix.py` (workflow `yugyogii-listen.yml`, push a `listen/<name>` branch): a free Gemini model listens. All 23 lines came through the music as written. It called the voice lively and scored the sound 8.5.
- `tools/yugyogii/mix_faults.py final.mp4 voice.wav`: measures faults against the bare voice.
**Tested with a copy that had faults planted:** the AI listen missed the click, the loud music and the two second voice drop, and named sounds that aren't there (a sword, a laugh). The measuring tool found all three. So: faults by measuring, words by the AI listen, and its scores are only an opinion.
**Fixed:** the hit at 50.4 s covered a word (softened), sea waves now run through both island scenes, one drum hit on "शादी तो हो चुकी". Voice sits 14 dB above the rest, no clicks, -14.2 LUFS. The pictures and the score of 7 are unchanged.
**Still open:** no person has listened yet.

## New acting for the pilot (28 Dec 2026, 09:46 to 10:30 IST)
Sid: "Find a way to make it 9". New `d-pilot/rig.jsx` + `act.jsx`: whole bodies that bend, soft elbows, trailing cloth, a real run cycle.
**Three key scenes, pictures only, each time a fresh blind reviewer:** old way 5.5; new way 7, 7, 7, 7, with fixes after every score and a new fault list each time. The rule was: redo all other shots only if close to 9. Not close, so not done.
**Whole video instead:** the five new shots, smooth arms everywhere, better faces, chests on stone blocks, moved captions, new cover.
**Same reviewer, same ruler, same story:** pictures 7 against 4 for today's look; hook 8 against 4; pacing 8 against 4.
**Final score 7** (hook 8, pacing 8, source 9, pictures 7, cover 9, title 9, comment 8, script 8). Six picture faults it named were then mended (box-opening arms, Kaushalya's sleeve, ten heads in the run, chariot start, cradle hand, empty cradle), checked by the maker only and not scored again. That reviewer expected about 8 at most.
**Note on the bar:** the daily videos' 9 comes from the channel checklist. On this ruler today's look gets 4 for pictures, so the two numbers don't compare.
**Sound:** measured, no faults, voice 14 dB above the rest, -14.2 LUFS.
**Left as is:** the last line is spoken faster than the rest (same voice take as the January version). Nothing uploaded, queued or published.

## 28 Dec 2026: one scene as Indian leather shadow puppets
**Ask:** Sid: can an installed film plugin get this to 9? Its shadow puppet guide was read as reference (free for our own films, earning ones included); the drawing code in `e-leather/` is our own. Nothing installed or paid.
**Scene:** first 17 s of the Kaushalya story, same words, voice and sound. Jointed puppets lit from behind, six shots, ten heads in the wide shots.
**Scores, pictures only, two fresh blind reviewers a round:** 7 and 6.5; 7.5 and 7.5; 7 and 7; final 7 and 7. The same scene of the new-acting version got 5.5 to 6. Both final reviewers expect 8.5 at most: side faces show little feeling.
**Sound:** measured, no faults, voice 15.1 dB above the rest, -14.8 LUFS.
**Open faults:** petal over Ram's jaw (8.3-9 s), hand slides over the cradle, colour jump at 14.6 s, opening faces small.
**Full video:** not built, since 7 isn't close to 9. About ten times this scene's drawing. Video and source are in the shared project folder. Nothing uploaded, queued or published.

## 28 Dec 2026: the whole Kaushalya story as leather shadow puppets
**Ask:** Sid, 11:06 IST: "Make the full video" = for January's look test, at 7 for this test only. Not a posting OK.
**Video:** 121.5 s, 59 shots, own code in `e-leather/` (`story.mjs`, `lib2.mjs`; `full.sh` renders it in about 12 minutes, `parts.sh` redoes single parts). Same words, voice and sound as the pilot. New: faces turned to the viewer with real feeling, blue nights, turquoise shore, lilac heaven, own cover.
**Scores, two fresh blind reviewers a round, beside the big-face version:** round 1: 7 and 7 (big faces 6.5 and 6.5). Ten faults fixed. Round 2: 7 and 7 (big faces 6 and 6). In round 2: look 8.5 to 9, hook 7.5 to 8, text 8, cover 7.5 to 8, pictures 7, acting 7.
**Fixed after round 2, checked by the maker only, not scored again:** garland no longer crosses her face, Brahma's stopping hand, Ravana's grin in defeat, hidden Sumantra on the shore, Ram's grip on the bow, baby Ram's crown, a loose hand, one caption moved.
**What stops a 9:** puppets on hinges act less than drawn people, Ravana's pose and ring repeat, and some viewers may find big eyes and block necks old-fashioned.
**Facts:** both reviewers found nothing against the script; ten heads in full views; baby Ram wears a small crown, not a peacock feather.
**Sound:** measured on the finished file, no faults, -14.2 LUFS, peak -1.6 dBTP.
**Work time:** about an hour and a quarter of machine and checking time, with the puppets now reusable. Nothing uploaded, queued or published.
