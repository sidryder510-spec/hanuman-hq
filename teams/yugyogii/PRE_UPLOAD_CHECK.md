# YugYogii pre-upload check (Sid, 10 Dec 2026: "daily, and before every upload check how all previous videos performed, then change strategy and publishing details on that basis, using platform guidance and authentic sources")
Applies to every upcoming Hanuman episode and every Short. It changes UPCOMING uploads only. Published or scheduled posts are never edited, deleted, re-uploaded or rescheduled (hard limit), so findings feed the next episode's title, hook, description, tags, hashtags, cover frame, caption and time.

## When
Before every episode is approved for its slot (the daily huddle, 08:13 IST, covers yesterday; Mahadev repeats a short check on the day's data before Sid is asked to approve that evening's upload). A check needs no new schedule: it uses the existing daily run and the daily analytics pull.

## Step 1: read the evidence (all previous episodes, newest first)
Per episode: views, % viewed / average view duration, swipe-away or stayed-to-watch if available, likes per 1,000 views, comments, shares, subs gained, Facebook reach and video views, Instagram reach/skips when connected. Sources in order: data/analytics/latest.md (official API), Windsor YouTube (account 121962) per video, Buffer post metrics, Facebook via Windsor (page 1500039859851414). Missing data is written "missing", never guessed. Under 100 views per episode = direction only; compare an episode against the previous 3, not against Ravana's spike.

## Step 2: diagnose (root cause, then one change)
First apply the team file's hit and idea rules (17 Dec 2026): recompute normal (median of the last 20 posts), flag any 3x hit, and say whether the upcoming post repeats a hit's recipe.
Hook (first 3 s held?), payoff timing, title/cover promise vs what was shown, description lead and source line, tags/hashtags, posting time, comments (did the pinned numbered comment work?). Pick ONE or TWO changes per episode so the effect can be read. Write it as a ledger hypothesis with the judging rule before the upload.

## Step 3: check the platform's own guidance before changing metadata
Official sources first, read in the run and linked in the ledger, never quoted from memory: YouTube Help and Creator Academy (Shorts, titles, descriptions, hashtags, altered/synthetic content disclosure, reused/repetitive content and monetization policies), YouTube Studio analytics help, Meta Business Help Center (Facebook Reels, Instagram Reels, AI labels, recommendation guidelines). Papers and studies only if located and read in the run, with link and one-line finding in the ledger; none are assumed. Anything not found in an authentic source is labelled a hypothesis.
Shorts note: a long-video thumbnail does not apply the same way. Cover frame is chosen in YouTube Studio or the app; Buffer cannot set a custom one. If the cover is a lever, Sid sets it by hand (listed in SID'S ACTIONABLES).

## Cover rule (Sid, 11 Dec 2026)
The whole cover must show on the YouTube channel, the Instagram profile grid (about 3:4 centre crop) and the Facebook page (1:1 centre crop). Keep every word, face and key object inside the centre 1:1 of the 9:16 frame (y 420-1500 of 1920), and check the 9:16, 3:4 and 1:1 crops before posting.

## Instagram always goes to Facebook too (Sid, 11 Dec 2026)
Every Instagram Reel is also published on the YugYogi Facebook Page, every time. The Instagram API has no share-to-Facebook switch, so tools/yugyogii/meta_post.py posts each meta_queue entry to both Instagram and the Facebook Page in the same run. Never add an entry, flag or edit that skips Facebook. No separate Facebook cover is needed.

## Step 4: pack for Sid
Title (Hindi + English keywords), description lead (2 lines), source line, AI line, hashtags (about 3), tags (few, true to the video), Facebook caption, pinned comment, time.
**Sound report (Sid, 28 Dec 2026):** the pack is not ready until `teams/yugyogii/sound/<episode>.json` has no faults and its words pass. Rule: teams/MAHADEV_YUGYOGII.md, "Sound check".
**Follow / subscribe ask (Sid, 16 Dec 2026):** the pack is not ready until it has the FB follow line, the IG follow line, the YouTube subscribe line (2nd line of the description and on the YouTube first comment) and the on-screen "फ़ॉलो कीजिए" end pill. Wording: teams/MAHADEV_YUGYOGII.md. Each change says: observed evidence -> change -> source. Nothing is queued until Sid approves.

## Gates for twice daily (deferred; revisit with data)
10 or more finished and checked episodes in the bank; Ep 1 and Ep 2 at 60%+ viewed; 3+ comments per episode; +2 subs per episode. Run it as a one-week test with two slots and compare per-episode views; stop if they halve.
