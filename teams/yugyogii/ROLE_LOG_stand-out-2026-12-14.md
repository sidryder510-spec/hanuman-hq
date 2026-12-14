# Make every post stand out (YugYogii first) — Mahadev role log
Sid, 14 Dec 2026 23:08 IST: "Make all the content stand out make it break through"; 23:10 IST: "U r right first let's focus on yugyogii". 23:13 IST: "Switch to Reels".
Free sources only (no vidIQ). AMM and Mira Noir wait until after the Fri 18 Dec follower check. Every new reel waits for Sid's OK.

**1. Data Miner (14 Dec ~23:15 IST).** Own numbers from Meta insights (YugYogii key) and FavStash: IG 7-day views Shani 1,284, Part 2 889, Part 5 458, others 42-191. FB Page 138-139 followers.
Finding: since 12 Dec the FB copies went out as Page videos (meta_post.py /videos) and got 0 Reels plays; FB reels before that got 214-245 plays and Shani 16,678.
Windsor reads paused (free plan: 1 account, 7 connected); not upgrading.

**2. Scout (14 Dec ~23:20 IST).** Niche outliers via FavStash (YT Shorts) and the free link reader (Gemini watch; yt-dlp blocked by YouTube's bot check).
What wins: (a) a practice question about the viewer's own life, (b) a hidden fact or paradox about a known figure (Makardhwaj 7.7M), (c) a temple mystery with a rule, (d) comfort advice. Plain story-question kathas do not break out.
Sabarimala outlier (Katha Sangram, 12.8K followers, 2.24M views, 96 s): a question with a number in the first 5 s, a moving shot by 1 s, a one-sentence answer tease by 6 s, then the story, then on-screen symbol boxes, ending on a comment trivia question.
Pradeep Mishra Chalisa-rule short (36.7K on a 9.08M channel) checked and set aside: not an outlier.

**3. Publisher fix (14 Dec 23:15 IST).** FB copy now posts as a Reel (Reels Publishing API: start, hosted file_url upload, finish), falling back to /videos only on error. PR #9, squash 33dd190, merged on Sid's "Switch to Reels". Tests pass on main. First live use: hanuman-06, Tue 15 Dec 07:30 IST.

**4. Hook & Script Writer (14 Dec).** Three test reels after hanuman-06 (left untouched): hanuman-shani-tel (practice question), hanuman-sindoor (practice question), hanuman-makardhwaj (paradox, long arm). Folk stories say लोक कथा / मान्यता on screen; no boon promised. Rules written to teams/MAHADEV_YUGYOGII.md "Stand-out hook rules".

**5. Voice.** Gemini Charon, one request per reel (run 49352494182): Shani 37.7 s, Sindoor 42.7 s, Makardhwaj 82.4 s. No Madhur.

**6. Visual Designer / Editor.** hshtel.jsx, hsind.jsx, hmak.jsx on kit.jsx. Hook moves at frame 0 with "?" on screen; covers carry the question + one answer-tease pill inside y 420-1500. QA results per episode in each ROLE_LOG.md.

**7. Publisher.** PUBLISH_PACK.md per episode. Nothing queued until Sid's OK. Proposed slots: Shani Tue 15 Dec 19:30, Sindoor Wed 16 Dec 07:30, Makardhwaj Wed 16 Dec 19:30 IST.

**Measure.** FB Reels plays per reel vs the 214-245 baseline; IG views vs 160-460; follows per 1,000 plays; IG skip rate. Read at the Fri 18 Dec follower check (bar: FB Page 265 by 19 Dec) and 48 h after each post.
