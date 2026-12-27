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
