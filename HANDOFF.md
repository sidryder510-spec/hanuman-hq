# HANDOFF — who is in charge, and where to pick up

Sid's plan (15 Dec 2026): the **Claude Duet chat** runs the channels while its credit lasts. When that credit runs out,
Sid asks **Claude Code** to take over until it refreshes; then Claude Duet takes over again from where Claude Code stopped.
Neither can see the other's chats, so this file, `STATE.md` and the commit history are the only bridge.

## The rule for every session
1. **Before acting:** read this file, then `STATE.md`, then `git log --oneline -30` and any open GitHub issues
   (missed-slot, Facebook Reel failed, YouTube locked-private alerts open there).
2. **Before stopping** (credit out, session ending, hand-over): add a dated entry at the top of "Last sessions" below:
   what was done, what is in flight (runs started, PRs open), what is next, anything waiting on Sid. Update `STATE.md`
   if the state of a channel changed. Commit and push to `main`.
3. Keep entries short. Current state only; history belongs in `reports/`, `ledgers/` and team role logs.
4. No secrets, keys or tokens in this repo: it is public.

## Sid's standing rules (all sessions, all channels)
- **Every video needs Sid's posting OK** before it is queued or uploaded. Never edit or delete a published or scheduled item.
- **Free tools only, no spend** without Sid's yes.
- **YugYogii 9/10 gate (Sid, 18 Dec):** script, video and kit each score at least 9/10 from the Independent Reviewer
  (not the maker) on the rubric in `teams/MAHADEV_YUGYOGII.md` before anything is finalized or sent to Sid; under 9 goes back for rework.
- **YugYogii sound check (Sid, 28 Dec):** every new video on YouTube, Instagram and Facebook needs a passed report in `teams/yugyogii/sound/`, or it can't be queued and won't post.
  The puppet render makes it; otherwise start `yugyogii-sound.yml` with the episode names. How and why: "Sound check" in `teams/MAHADEV_YUGYOGII.md`.
- **AMM 9/10 gate, fact-check and sound check (Sid, 28 Dec):** every AMM video made after the 17 Jan verdict follows "How each AMM Short is made" in `teams/BRAHMA_AMM.md`.
- **First comment on every post by default** (YouTube via `thumbs.json` / AMM `youtube-comments.yml`; IG + FB via
  `meta_queue.json`; AMM IG via `instagram-comments.yml`). No API can pin: pinning is a tap for Sid in YouTube Studio.
- **Facebook cross-post always on** for every Instagram post, **except AMM** (no AMM Facebook).
- **Covers:** text and faces inside the centre 1:1 of the 9:16 frame; check at 9:16, 3:4 and 1:1 before posting.
- **AMM is always in English.** **YugYogii voice is Gemini Charon only** (never Madhur/edge-tts; wait for the ~13:30 IST quota reset).
- **Merges:** never make Sid type a commit hash; ask as a plain yes/no naming the change. Merge non-architecture changes
  yourself after review and tests, and tell Sid in one line. Still ask first for anything that changes how or where things
  post or upload, credentials/secrets/scopes, anything that could cost money, or repo/pipeline structure.
- **Teams:** follow `AGENTS.md`, `CHARTER.md` and `teams/<TEAM>.md`; every leg of a video is done by its team role, with a
  role log per item. Brahma = AMM, Vishnu = Mira Noir, Mahadev = YugYogii.
- Sid wants the least manual work: use the connected tools and GitHub Actions yourself instead of asking him to click.
- Talk to Sid with decisions, escalations and short daytime updates; daily huddle minutes end with his actionables per channel.

## Where each channel stands (15 Dec 2026, ~20:30 IST)
**Focus is YugYogii.** Since 26 Dec (Sid: "Yes, do both"): **Mira Noir is stopped** and **AMM runs one last test of five gift and tax Shorts**.
Details in `STATE.md` and the team files.

**YugYogii (Mahadev)** — `teams/yugyogii/`
- 2 Shorts a day, **07:30 and 19:30 IST**, on YouTube, Instagram and Facebook. Every slot to **Sat 19 Dec 19:30** is
  approved, rendered and in `meta_queue.json`. Empty from Sun 20 Dec: picks A (Ekadashi rice, 07:30) and B (Part 10, 19:30)
  are to be made at the 19 Dec huddle, and each still needs Sid's OK.
- **Instagram + Facebook:** `yugyogii-meta.yml` posts due queue entries (IG Reel with AI label, cover, first comment;
  FB Reel). GitHub cron is unreliable, so `yugyogii-slot-keeper.yml` dispatches the poster, the YouTube upload and the
  thumbnail job at each slot. `slot-alert.yml` opens a "Missed slot" issue 20+ min after a missed slot.
  A failed FB Reel is retried once, then marked skipped with an issue (no Page-video fallback).
- **Meta app "YugYogi Publisher"** was published (Live) by Sid ~20:00 IST 15 Dec. While unpublished, FB reels got 1-2
  plays. **Watch FB plays** on the next slots (insights job `yugyogii-meta-insights.yml`, daily 07:40 IST).
- **YouTube now uploads directly** (`yugyogii-youtube.yml` + `tools/yugyogii/yt_upload.py`, merged 15 Dec on Sid's "Merge"),
  because Buffer's free plan allows one YugYogii YouTube post a day. Entries with `yt_description` upload scheduled up to
  48 h ahead; done ids in `yt_done.json`. A video still private 10 min after its slot opens a "locked private" issue.
  First live run: Shani oil Short, 15 Dec 19:30. AI label is switched on by `ai_label.py` (thumbs workflow).
- **Buffer leftovers:** the 4 Shorts of **18-19 Dec** (chiranjeevi, part 8, gita-surya, part 9) still have Buffer
  YouTube copies. A Claude Duet check at ~14:00 IST **16 Dec** removes each once its direct upload is scheduled, so nothing
  posts twice. If you are in charge then and it hasn't happened, check `yt_done.json` and Buffer and finish it (Sid already
  approved the move: "Build direct upload").
- **Gita Jayanti carousel:** Instagram, **Fri 18 Dec 12:30 IST** (queue entry `gita-jayanti-carousel`). Its caption asks
  people to follow YugYogii and comment **GITA** for the guide by DM (follow ask added 16 Dec on Sid's "Change it").
  Sid said "Set it up" (16 Dec) to the GITA comment-to-DM: FavStash, yug.yogii, keywords GITA/गीता, button to the
  11-shlok PDF in Drive. It can only attach once the post is live; a Claude Duet check asks Sid at 12:35 IST Fri and
  switches it on from his reply. Full DM text in the IG-links task notes.
- **Gita Jayanti YouTube Short:** on Sid's pick the same 7 slides also go to YouTube as a 28 s Short, **Fri 18 Dec 12:30 IST**.
  Sid asked for music on 16 Dec: it has an own-made tanpura/bansuri bed with a bell at 0 s.
- Running tests: Instagram-only caption (from Part 5), 80-120 s vs 42-46 s length (decide 2 Jan), morning vs evening slot.
- **Evening remake test (Sid, 16 Dec: "Start Sun 20 Dec"):** the 19:30 IST slot of **20-26 Dec** carries our own takes on
  the niche's top outlier reels from the daily scout (rules in teams/MAHADEV_YUGYOGII.md; first 4 candidates in
  teams/yugyogii/research/2026-12-16-evening-remake-test.md). Review Sun 27 Dec. Scripts need Sid's OK by Sat 19 Dec.
- Goal: Facebook Stars (500 Page followers held 30 days) — pace bars FB Page 265 by 19 Dec, 390 by 26 Dec, 500 by 29 Dec.

**AMM (Brahma)** — repo `sidryder510-spec/american-money-mechanics` (its own strict `CLAUDE.md`)
- **Last test (26 Dec):** five gift and tax Shorts, one every other day from about 30 Dec; each needs Sid's posting OK. Verdict Sun 17 Jan. No long videos.
  Uploads go by the repo's `youtube-upload.yml`; first comments by `youtube-comments.yml`.
- **Instagram:** 9 Shorts mirrored via Buffer, 06:00 IST **16-24 Dec** (no Facebook for AMM). First comments by
  `instagram-comments.yml` at 06:15 and 08:45 IST; first live run Wed 16 Dec 06:15 IST — check it posted.
- **AMM cutter:** dropped on 26 Dec (was approved 16 Dec, never built).

**Mira Noir (Vishnu)** — stopped on 26 Dec. Pages stay up, nothing new is made, Kaggle and LivePortrait tests dropped.

## Last sessions
- **31 Dec ~15:00 IST (Claude Duet thread, posting-time rule):** Sid: posting times follow the viewers, day by day, reviewed as a recurring activity. YouTube times per weekday are in "Posting times follow the viewers, day by day" in `teams/MAHADEV_YUGYOGII.md`; use them for every YouTube video queued from now on (Wed and Fri evenings are 8:30 PM). The graph is reviewed once a month, on the 28th, when Sid sends it after a reminder. Queued videos, Instagram and Facebook keep their times.
- **31 Dec ~14:45 IST (Claude Duet thread, YouTube mornings moved to the afternoon):** Sid sent YouTube Studio's "When your viewers are on YouTube" graph and asked to move the 7:30 AM slot to match it.
  **YouTube only:** yt-kalawa 1 Jan, yt-puri-ekadashi 2 Jan, yt-anusuya 3 Jan and yt-bhishma-baan 4 Jan go out at **1 PM**, yt-makardhwaj 5 Jan at **2 PM**. The 7:30 PM uploads, Instagram and Facebook are unchanged. Decided, so don't ask Sid again.
  **Reading the 20-video test (2, 9 and 12 Jan):** three groups, never mixed: 7:30 AM (27 to 31 Dec, 5 videos), afternoon (1 to 5 Jan, 5) and 7:30 PM (27 Dec to 5 Jan, 10). The pass mark stays: stop if only 0 or 1 of the 20 passes 600 views.
  Also changed: the slot keeper starts the cover and first-comment job after YouTube-only slots too (before, only after Instagram/Facebook slots), the Telegram table counts 1 and 2 PM uploads ("Mid"), and moving a scheduled video now sends its AI label again. No video, title or description changed. Log: `teams/yugyogii/ROLE_LOG_afternoon-slot-2026-12-31.md`.
- **31 Dec ~09:30 IST (Claude Duet thread, Hanuman's 12 names script):** Sid "Write the script" = script only. `teams/yugyogii/drafts/2026-12-31-hanuman-12-naam/` (lines, kit text, role log): facts pass, script and picture plan 9/10. For Instagram and Facebook after the 12 Jan read; the 2 Jan length decision may change it. Not voiced, made or queued; each of those waits for Sid.
- **31 Dec ~09:00 IST (Claude Duet thread, link reader sees and hears the whole video):** Sid: "Always look the entire video motion looks content music comments like share everything."
  The reader now also returns motion, look, music, effects, views, reposts, about a dozen comments and the account's usual views, and lists what it couldn't read; shares are never public. How to study a link: `tools/linkreader/HOWTO.md`. No new key or cost, nothing posted.
- **30 Dec ~17:40 IST (Claude Duet thread, YouTube playlists):** Sid "Yes, create them": five public story playlists on YugYogii (Ravana, Hanuman, Mahabharata and Gita, Mahadev, puja and tradition), each video in one, Shorts only.
  Plan and ids: `teams/yugyogii/playlists.json`; code `tools/yugyogii/playlists.py` + `yugyogii-playlists.yml`. The old "Ravan" playlist is private, not deleted. **By itself on 13 Jan:** the 20 test uploads join and two more open (Ramayana, Vishnu and Jagannath).
  **New Shorts:** a daily run (~20:50 IST, GitHub may start it late) adds each public Short to the first playlist with a match word in its title; "no playlist for" in the run's log means its title fits none. It only adds, never edits a video. How and where videos post is unchanged; no new key. Log: `teams/yugyogii/ROLE_LOG_playlists-2026-12-30.md`.
- **31 Dec ~09:00 IST (Claude Duet thread, English line):** Sid "Move it up": in the ten held 6 to 15 Jan videos the English line now ends at 77 to 80% of the height, clear of the apps' own text. Same episode names (`yt-<story>-v2`, `reel-<story>-v2`), rendered again
  from branch `claude/project-thread-wjij87` (use it, not `claude/project-thread-grgtdn`, when they are queued). **NOT QUEUED: "Hold until 2 January" stands.** Each story has `yt-<story>-v2` and `reel-<story>-v2`:
  6 Jan `lakshman-neend`, 7 `kuber`, 8 `gilhari`, 9 `vastu`, 10 `narad-shrap`, 11 `jalandhar`, 12 `hanuman-dhwaj`, 13 `yaduvansh`, 14 `kaushalya`, 15 `nandi`. The hosted files under those names are already the new ones; the copies for Sid end in `-line-up-youtube.mp4` / `-line-up-reel.mp4` (files named `-new-` are the old line).
  Before queueing, every one needs a passed report in `teams/yugyogii/sound/` on main. All 20 have it (31 Dec, 15:06 IST), tied to these files.
  Also on the branch: `push_records.py` saves a sound report whole. Before, a run started from a branch could keep an older run's words beside the new file's sha (two PASS results were lost that way), and `yugyogii-sound.yml` takes an optional start time. Detail: `teams/yugyogii/ROLE_LOG_jan-6-15-2027.md`.
- **30 Dec ~14:00 IST (Claude Duet thread, ten January videos):** Sid "Yes, start": the ten held 6 to 15 Jan videos have **second versions** (`yt-<story>-v2`, `reel-<story>-v2`, on branch `claude/project-thread-grgtdn`): one short closing line,
  no share asks, the question only in captions and first comment, story picture up to the end. Use these, not the first versions, once Sid gives his posting OK. **NOT QUEUED: "Hold until 2 January" stands.** Source test: shown on screen 6, 9, 13, 15 Jan
  against spoken 7, 11, 14 Jan; leave 8, 10, 12 Jan out (their source comes after 0:23). Lengths, groups and how to judge: `teams/yugyogii/ROLE_LOG_jan-6-15-2027.md`. The 15 Jan story must not go out after 16 Jan.
- **30 Dec ~17:00 IST (Claude Duet thread, ten January videos):** Sid "Put it live": `tools/yugyogii/push_records.py` now saves a brand new file. Before, it said "nothing new" for one, so the sound report of a video rendered for the first time was lost
  and the queue check then refused that video. Test: `tools/yugyogii/test_push_records.py`. How and where videos post is unchanged. The ten January videos stay unqueued until Sid's posting OK on 2 Jan.
- **30 Dec ~13:15 IST (Claude Duet thread, every number and where viewers leave):** Sid: "Measure every parameter to ensure we don't miss on any of them", and check where viewers leave in every video. For the **2 Jan review** read:
  `teams/yugyogii/reviews/2026-12-30-where-viewers-leave.md` (falls with the line and the scene, what the ten January videos share, morning against evening, bringing people back) and
  `teams/yugyogii/reviews/2026-12-30-every-metric.md` (all 338 named numbers of YouTube, Facebook and Instagram: 43 collected before, 150 now, the rest refused, empty or retired; Sid's ranked list; what only the apps show).
  **Correction: Facebook does give ages** (45+ is 32%, 55+ 13% of time watched on Shani Margi) and a curve per reel; the 28 Dec baseline is corrected. The long Ravana Short has 29% of viewers aged 45+.
  New daily files: `data/analytics/yugyogii-retention.md` and `.json`, `yugyogii-youtube-videos.json`, `yugyogii-meta-all-posts.json`. The YouTube curves run in their own job after the daily pull. Code: `tools/analytics/retention.py`, `tools/yugyogii/meta_all_posts.py`.
  Four more YouTube daily reports asked for (subtitles, end screens, cards, playlist), first files about 1 Jan. No new permission or key. Nothing posted, queued or changed on any channel; nothing here waits on Sid.
- **29 Dec 2026, ~15:40 IST, link reader fix merged (Sid: "Merge the fix").** An Instagram `/p/` link that mixes pictures and videos now comes back with every slide (before: one video slide only).
  Video slides still give their cover picture only, no transcript. One file: `tools/linkreader/read_link.py`. Nothing about posting, queues or secrets changed. Nothing waits on Sid.
- **28 Dec ~18:45 IST (Claude Duet thread, question-chain rule):** the rule Sid approved on 24 Dec ("After the read") had stayed on a side branch; it is now in the 9/10 gate,
  item 2 (Pacing), in `teams/MAHADEV_YUGYOGII.md`. It starts with scripts written after the ~12 Jan read. The 20 recipe uploads, the ten 6 to 15 Jan videos and the queue are unchanged.
- **28 Dec ~18:00 IST (Claude Duet thread, Telegram table):** Sid asked for a separate YugYogii table on his Telegram. `tools/yugyogii/telegram_report.py` + `yugyogii-telegram.yml` rebuild it after each
  scheduled daily pull (about 2:15 to 3:20 PM IST) into `data/analytics/yugyogii-telegram.json`; a missing platform is named in the text. On his pick "Use AMM's job", the last step of the AMM repo's `analytics.yml`
  sends it right after AMM's own message (GitHub starts that job anywhere from about 6 PM to 8 AM IST; after midnight it sends the last finished table). First one: 28 Dec, 10:21 PM. 29 Dec: the refresh failed once (a test with typed-in figures ran inside the daily job; removed) and now also starts after the Instagram/Facebook pull. **Reading note:** `last_7d` in
  `data/analytics/<date>.json` undercounts YouTube, because Analytics runs 1-3 days late (28 Dec: 603 there, 2,108 on the live counter). The table compares live counters 7 days apart. No posting or queue changed.
- **28 Dec 2026, comment replies live (Sid: "Switch them on", to the 54 replies shown to him).** Everyday comments (thanks, praise, chants, one-word answers, emoji) get one
  reply by themselves from the approved set: YugYogii `teams/yugyogii/comments/desk.json` (39 replies, YouTube, Instagram, Facebook), AMM `tools/comments/desk.json` in its
  repo (15 replies, YouTube, Instagram). Changing any reply switches posting off until Sid okays the new set (`approved_sha`). Everything else goes to `waiting.json` for his
  OK, collab and business first and on their own; okayed replies go in `approved.json`. Off switch: `"posting": false`. Code: `tools/comments/comment_desk.py`, the same file
  in both repos, change both. How it runs: `teams/yugyogii/comments/ROLE_LOG_comment-desk-2026-12-28.md`.
- **28 Dec 2026, AMM analysis and workflow (Sid: "workflow like yuyoggi to be implemented for amm as well").** AMM now has YugYogii's steps: niche researcher,
  separate fact-checker, "sounds like a person", sound check, 9/10 from an outside reviewer, weekly review: `teams/BRAHMA_AMM.md` "How each AMM Short is made",
  roles 8-10 in `AGENTS.md`. Starts with the first AMM video after the 17 Jan verdict; the five gift Shorts and that verdict are unchanged. `tools/analytics/pull.py`
  now also reads AMM's audience, places, search terms and retention. AMM Instagram numbers are readable through Buffer. Sid, 28 Dec: "Add the sound check": a new
  AMM Short with a sound fault is refused at render (AMM PR #467). Log: `teams/amm/ROLE_LOG_workflow-2026-12-28.md`.
- **29 Dec ~16:40 IST (Claude Duet thread, tools audit):** Sid "Start all three". (1) `data/analytics/latest.md` now says how each video holds viewers next to YouTube videos of similar length, for the **2 Jan review**
  (`hold_scores` in `tools/analytics/pull.py`). (2) From the **11 Jan** Instagram slots each `ig_caption` makes one ask, the send line: team file section "One ask in each Instagram caption", ready texts in
  `teams/yugyogii/drafts/2026-12-29-one-ask-captions.md`, read 25 Jan. **Whoever queues the 11 to 15 Jan reels uses those captions.** (3) Hindi words, size and story sounds for the look test are in `JANUARY_TEST_PLAN.md`,
  last section; they wait for Sid's yes to that test after the 12 Jan read. No queue entry, video or live post changed.
- **29 Dec ~14:10 IST (Claude Duet thread, Shani self-check reel):** `ig-shani-ghar` (67 s, leather puppets, Instagram + Facebook only) queued in `meta_queue.json` for
  **Sat 9 Jan 07:30 IST** on Sid's "Do it" (29 Dec 14:02 IST), moved from 15 Jan on his "Move to 9 January" (14:13 IST). Scored 8 and 8.3: a one-time exception to his 9 rule. Sound report passed. No yt_description on purpose (YouTube frozen to ~12 Jan).
  First comment posts by itself; Sid pins it. Source and log: `teams/yugyogii/drafts/2026-12-29-shani-number/`. Nothing waits on Sid.
- **28 Dec ~11:40 IST (Claude Duet thread, audience over 50):** Sid asked who watches by age and what holds back growth on all three platforms. **The daily pulls now record the audience**: YouTube age, gender,
  place, device, search terms, shares, retention and packaging (`youtube.yugyogii.audience` / `.settings` / `.reach` in `data/analytics/<date>.json`), Instagram and Facebook what Meta still gives. Baseline, full checklist and
  field guide for the **2 Jan review**: `teams/yugyogii/reviews/2026-12-28-audience-baseline.md`. Today: 25-44 are 77%, 45+ 8.7%, 55+ 2.4% (YouTube has no 50+ group). IG gives no ages. (30 Dec: FB does; see the entry of that day.)
  Nothing on any channel changed. Sid switched on the free YouTube Reporting API ~11:30 IST; cover impressions and click rate (`reach`) start about 30 Dec. Nothing waits on Sid.
- **28 Dec ~09:55 IST (Claude Duet thread, sound check):** Sid "Sound hearing check sud be deeply implanted for all videos for channel". Live on main: `tools/yugyogii/sound_check.py`,
  `sound_gate.py`, workflow `yugyogii-sound.yml`, a step in the puppet render. **New videos (the ten for 6 to 15 Jan too) need a passed report** in `teams/yugyogii/sound/` before Reviewer, Sid or queue:
  1) pull main into your branch, 2) render as usual, the report is written by the render; or run `gh workflow run yugyogii-sound.yml -f episodes="yt-x evening-x"` for videos already
  rendered, 3) red = fix what it names and render again, or (words only) the Reviewer clears it with a reason. The voice take must be in `episodes/<id>/audio/` on the branch you run it from.
  The 33 posts already queued are on `sound/exempt.json`: nothing about them changed. Log: `teams/yugyogii/ROLE_LOG_sound-check-2026-12-28.md`.
- **28 Dec 2026, ~07:10 IST (Claude Duet thread, Bhairav wording):** `yt-bhairav-v2` replaced `yt-bhairav` in the 28 Dec 07:30 YouTube slot on Sid's
  "Swap it" (one wrong line, "ब्रह्मा के वध"; 8/10 accepted this once). Old upload deleted. IG/FB reel unchanged. Puppet kit fixed for new renders: the camera
  no longer pulls back past the frame (black edges), hills reach the edge, new `pray` pose. Already rendered queue videos (e.g. yt-shishupal) still have the edges.
- **27 Dec ~13:55 IST (Claude Duet, YugYogii style samples thread):** Sid "One more round", then "Try the 2D shot". Last round of the 18 s sample scores 7 again. A 5 s Ravana shot with a 2D rig scores 4, level with the same scene from the sample: better acting, but the joined arm looks stuck on. A 2-minute video would still take about two days.
  Trials only: nothing uploaded, queued or changed. Rounds 3 and rig trial in `teams/yugyogii/drafts/2026-12-26-style-samples/ROLE_LOG.md`, rig code in `c-rig/`. Sid (27 Dec 14:30 IST): "Stop, use puppets", so this style stops. January test plan with big-face puppets: `drafts/2026-12-26-style-samples/JANUARY_TEST_PLAN.md`. Pilot made (Sid: "Make the pilot"): yt-kaushalya with big faces, scored 7 after two fixing rounds, so the January look test is off by its own rule. Code `d-pilot/`, last sections of that ROLE_LOG. Its sound checks grew into `tools/yugyogii/sound_check.py` (28 Dec). New acting version 28 Dec (Sid: "Find a way to make it 9"): still 7, pictures 7 against 4 for today's look on one ruler; free way tops out near 8. One 17 s scene as leather shadow puppets (`e-leather/`, 28 Dec): pictures 7, against 5.5 to 6 for the same scene of the new-acting version; about 8.5 at most. Sid 28 Dec 11:06 IST: "Make the full video", at 7 for this test only, not a posting OK. **Full 2-minute leather version made:** 7 from all four fresh reviewers, big-face version 6 to 6.5 from the same people; sound check passed. Not queued. **Sid 28 Dec 12:29 IST: "Use this look"** = the leather look is the test's new look, at 7. **Next:** pick the second story from the Mon 4 Jan topic study and make it in this look (one pair more before 12 Jan, no others). If the test runs, the 14 Jan slot needs a story other than Kaushalya. Runs only if Sid agrees after the 12 Jan read; the Kaushalya story also has a today's-look version planned for 14 Jan, so only one of them goes out.
- **27 Dec ~08:20 IST (Claude Duet, YugYogii style samples thread):** Sid "Winners' style" (a pick of look, not a yes to post). The 18 s sample is fixed and scores 7 (was 5); fact-check passes. Still under the 9/10 gate, so nothing was uploaded, queued or changed.
  Method, scores and what stops a 9: round 2 in `teams/yugyogii/drafts/2026-12-26-style-samples/ROLE_LOG.md`. **Waits on Sid:** another round for a 9, or not.
- **26 Dec ~23:57 IST (Claude Duet, YugYogii style samples thread):** Sid "Make one sample and also make one more sample with the winners style". Two 18 s openings of `yt-ravan-seekh` made to compare: puppets with big faces (scored 6), winners' style scenes (scored 5), current opening scored 2.
  Samples only: nothing uploaded, queued or changed. Code, scores and cost per video: `teams/yugyogii/drafts/2026-12-26-style-samples/`; art and its workflow are on branch `style-samples-2026-12-26`, not main. **Waits on Sid:** which style goes into the test from about 16 Jan.
- **26 Dec 2026 (Claude Duet, 10 YugYogii videos for 6-15 Jan):** all ten made on branch `claude/project-thread-grgtdn` (YouTube long cut + IG/FB reel each), fact-checked, 9/10. NOT queued: they wait for Sid's posting OK. Batch log: `teams/yugyogii/ROLE_LOG_jan-6-15-2027.md`. They are not among the 20 recipe uploads read on 12 Jan. On his OK: merge the episode folders to main and add the queue entries (reel texts are in each reel's `meta.json`, YouTube texts in `yt.json`). The branch also changes `host.sh`, the puppet workflow and the listen check: ask Sid before those go to main.
- **26 Dec ~18:30 IST (Claude Duet, YugYogii fact-checker thread):** Sid "Yes, do all three" and "Yes, add it". New role 10 Fact-Checker (AGENTS.md); the 9/10 gate now starts
  with a pass or fail fact-check and has item 9 "sounds like a person", for new scripts from the 6 Jan slots on. Missed checks done: `research/niche-2026-12-26.md` (3 recipes, 10 topics),
  `reviews/review-2026-12-26.md` (why YouTube views fell, rules scored, fix list), `reviews/fact-check-2026-12-26.md`. **Fixed and swapped in at the same slots (Sid 26 Dec 18:19 IST, "Yes to both"):**
  Ganesh-Shani 30 Dec (description), Vidur 31 Dec (YouTube, Instagram, Facebook), Jatayu 3 Jan, Jagannath heart 4 Jan: corrected cuts are episodes/<id>-v2, queue ids unchanged. Shishupal 28 Dec stays as a retelling.
  12 Jan pass mark is in growth fix 3: 0 or 1 of the 20 recipe videos over 600 views stops the recipe. Weekly runs are Claude Duet scheduled tasks: niche Mon, review Fri.
- **28 Dec ~07:25 IST (Claude Duet, AMM five Shorts thread):** Sid "Schedule all four": **AMM Shorts 2 to 5 are scheduled**, YouTube and Instagram, 06:00 IST on 1, 3, 5 and 7 Jan (Short 1 stays Wed 30 Dec).
  YouTube G7M0v2rq4oA, EUZC1UjPMzM, hIwXJ8KK6b0, mph9DzQGfCQ (private until the slot); Instagram in Buffer. Don't upload them again. First comment slots: AMM PR #465. Verdict Sun 17 Jan. Nothing waits on Sid.
- **26 Dec ~19:30 IST (Claude Duet, AMM five Shorts thread):** **Short 1 is scheduled** (Sid: "Yes, schedule Short 1"): YouTube video jC4g5KV9MuQ, private until Wed 30 Dec 06:00 IST; Instagram in Buffer, same time.
  Do not upload it again. Sid "Change the openings": Shorts 2 to 5 now open on a stated surprise, re-rendered and scored by separate reviewers (video, script, kit). AMM PR #464, merged.
  Slots, 06:00 IST: 2 Christmas cash Fri 1 Jan, 3 gift card Sun 3 Jan, 4 Venmo Tue 5 Jan, 5 free house Thu 7 Jan. Posting OK for 2 to 5: given 28 Dec, see above.
  Release file hashes: AMM repo drafts tracka-mm-g2-christmas-cash-1496a094, g3-gift-card-52ec6e74, g4-venmo-88475a50, g5-free-house-8e474e85. Older drafts of these four are superseded.
- **26 Dec ~15:10 IST (Claude Duet, AMM five Shorts thread):** all five gift and tax Shorts are made and scored 9/9/9 (video, script, kit) by a separate reviewer.
  AMM repo PR #462 (merged 26 Dec), role log `docs/proposals/money_math/gift_five/ROLE_LOG.md` (bundles, file hashes, skills used). Files in the project folder amm/gift-five/.
  Slots 06:00 IST: 1 Wed 30 Dec, 2 Fri 1 Jan, 3 Sun 3 Jan, 4 Tue 5 Jan, 5 Thu 7 Jan; YouTube plus Instagram through Buffer, no Facebook. **NOT uploaded or scheduled: waits on Sid's posting OK.**
  On his yes, per video: `youtube-upload.yml` (dry run, then write), Buffer Instagram post with the kit's own Instagram caption, slot added to `tools/instagram/ig_schedule.json`.
  Test inside the five: Shorts 3 and 4 open with 3 words on screen, the others with the full question; read on 17 Jan.
- **26 Dec ~12:45 IST (Claude Duet, AMM five Shorts thread):** Sid "Yes, do both" (12:09 IST): Mira stopped, AMM gets one last test of five gift
  and tax Shorts. Recorded in STATE.md and both team files. In flight in the AMM repo, branch claude/gift-tax-five: analytics fix (06:00 IST uploads
  were counted from the wrong day, so "stayed %" missed their first hours), then the five Shorts. Nothing uploaded or scheduled yet.
- **26 Dec ~08:35 IST (Claude Duet, YouTube queue thread):** Sid "Queue all 6": batch 3 queued (092f809), YT 3-5 Jan 7:30 AM/PM. All 20 recipe uploads now queued 27 Dec-5 Jan. Nothing scheduled on YouTube after 5 Jan yet.
- **26 Dec ~04:40 IST (Claude Duet, YouTube queue thread):** batch 3 (3-5 Jan) made and reviewed 9/10: Anusuya 2:28, Jatayu 2:18, Bhishma 2:11, Jagannath heart 2:08, Makardhwaj 2:13 (two lines added, re-voiced), Manu+Varaha 2:10. Listen checks PASS (Jatayu after a timing fix). Scene fixes re-rendered in 5. NOT queued: waits on Sid's posting OK (3 Jan AM uploads 1 Jan). On yes: queue_long.py per ep with slot_proposed, then push_records.py.
- **25 Dec ~07:20 IST (Claude Duet, YouTube queue thread):** batch 3 (last 6 of the 20, 3-5 Jan) scripted: Anusuya, Jatayu, Bhishma five arrows, Jagannath heart, Makardhwaj, Manu+Varaha; packs (d92f92e) and comps y{anusuya,jatayu,bhishma,jhriday,makar,manav}.jsx (eb6822c). Not voiced: waits for the Charon quota reset (~13:30 IST). Then listen check, render, review, Sid's OK (3 Jan AM uploads 1 Jan).
- **25 Dec ~07:10 IST (Claude Duet, YouTube queue thread):** Sid "Queue all 8": YouTube recipe batch 2 queued (c07ff21), 30 Dec-2 Jan 7:30 AM/PM IST. YouTube now set through 2 Jan. Next: the last 6 of the 20 (3-5 Jan), each needs his OK.
- **24 Dec ~22:30 IST (Claude Duet, YouTube queue thread):** recipe batch 2 built, 8 YouTube long cuts for 30 Dec-2 Jan (7:30 AM/PM IST):
  Ganesh-Shani, Lakshman Rekha, Vidur, Govardhan, Kalawa, Jagannath, Puri Ekadashi, Hanuman Seena (2:00-2:25 each). Comps
  tools/yugyogii/puppet/y{ganesh,lrekha,vidur,govardh,kalawa,jagann,puriek,yseena}.jsx; packs episodes/yt-*/yt.json (titles name the figure in
  English per "Batch 2 only"; first comments in the 24 Dec style); ROLE_LOGs 9/10. Voices 8 Charon requests 24 Dec; all listen checks PASS.
  Scene fixes re-rendered: Ganesh (2), Lakshman (1), Jagannath (2), Puri (1). NOT queued: waits on Sid's posting OK. On his yes:
  `python3 tools/yugyogii/queue_long.py <ep> <slot_proposed> "<Sid words>"` per video, then push_records.py. Remaining 6 of the 20 (3-5 Jan) not written.
- **24 Dec ~18:30 IST (Claude Duet, YouTube metadata check):** read-only check of all queued YugYogii YouTube videos with the yt-* skill
  (role log teams/yugyogii/ROLE_LOG_yt-metadata-check-2026-12-24.md). Sid "Batch 2 only": from batch 2 (30 Dec on) the English title tail names
  the story's figure (growth fix 9); #shorts dropped from the written title pattern to match what shipped. Batch 1 and uploaded titles unchanged.
- **24 Dec ~13:20 IST (Claude Duet, fixes 5-10 thread):** Sid pasted the profile copy himself on his phone. Read back by the profile pull (run 51538916404): FB Page name `YugYogii`, new intro, website = YouTube link; IG bio new (no "60 सेकंड में"). IG name field `YugYogii | पौराणिक कथाएँ` kept on purpose. Fixes 5-10 fully closed. Still open elsewhere: 5 IG test reels 3-7 Jan 13:00 (read 14 Jan); re-cut only if the 2 Jan length decision picks 80-120 s.
- **24 Dec ~09:30 IST (Claude Duet thread, video report):** Sid "Ok do as suggested" on the audit's report fix, rebuilt here (the other tool's
  commit never reached GitHub). `tools/yugyogii/video_report.py`: YT/IG/FB join by queue id (yt_done -> meta_queue done.ig/fb, "-v2" re-cut =
  its original), time + 2 shared words only for uploads no queue recorded, nothing claimed twice, unclaimed IG/FB posts get their own rows,
  scheduled/private uploads in a footer, new YT stay% (engagedViews/views), our own first comments out of YT cmts and the digest. Also fixed:
  Analytics columns were read under the wrong key, so avg s / % viewed / subs were always "-". Offline test: `tools/yugyogii/test_video_report.py`.
  Read-only; nothing posts. Next report run shows it.
- **24 Dec ~09:00 IST (Claude Duet thread, batch 1 comments):** verified the audit's claim (13 days of digests: 0 replies to our first comments;
  viewers write chants or one word). New first comments for the six 27-29 Dec YouTube videos (reviewer 9/10 each) in yt_queue.json, thumbs.json
  and episodes/*/yt.json; titles, videos, slots unchanged. Issue #11 closed (Gotra-v2 public). Log: teams/yugyogii/ROLE_LOG_yt-batch1-comments-2026-12-24.md.
- **24 Dec ~08:25 IST (Claude Duet, fixes 5-10 thread):** Sid "Do it yourself" on the FB Page name/intro + IG bio. One-off `yugyogii-meta-profile.yml` (df7a491) ran once: Meta refused all three FB fields (about/website need `pages_manage_metadata`, which `META_PUBLISH_TOKEN_YUGYOGI` lacks; name has no API). IG bio has no API. Browser try: Instagram sign-in went in, then reCAPTCHA; not passed after 3 rounds, window closed. Nothing changed on the profiles. Waiting on Sid: his Chrome, another sign-in try, or he pastes. Do not add the scope without his yes.
<!-- Newest first. One entry per session: date/time IST, who (Claude Duet or Claude Code), done, in flight, next, waiting on Sid. -->
- **24 Dec 2026, ~07:30 IST (Claude Duet thread, YouTube agent skill):** Sid "Install this skill for all channels" (github.com/Jakeschincariol/youtube-agent-skill, MIT). All files read: stdlib Python only, no network, keys, installs or posting. Copied unchanged as `.claude/skills/yt-*` with licence; notes in `.claude/skills/README.md`; per-team use in the "YouTube agent skill" section of each team file. AMM: from the first new video after the pause. Mira: only once a YouTube mirror exists. YugYogii: not on the 20 recipe uploads; starts after the ~12 Jan read (Sid: "Start after 12 Jan"); hookscore.py/title.py never on Hindi (wrong scores). AMM repo CLAUDE.md not changed (out of this repo).
- **23 Dec 2026, ~10:45 IST (Claude Duet thread, double FB reels):** cause: on 18 and 20 Dec 19:30 the posting run lost its record push and the 14:15 UTC run posted the FB Reel (and the IG first comment) again. Sid "1" (= Both): fix merged (poster checks the Page for the live Reel before every FB post; first comments only once), and the 2 low-play FB copies deleted by the guarded `fb_delete` pass (1226573353484883, 1499881028236694). Sid "Delete": the repeated IG first comment removed on both reels (oldest kept). Nothing waiting; task done. Role log: teams/yugyogii/ROLE_LOG_fb-double-reels-2026-12-23.md.
- **22 Dec 2026, ~08:50 IST (Claude Code, scheduled huddle):** read-only huddle; nothing queued or rendered. Found: FB Page has duplicate same-length reels 15 min apart for 18 Dec 19:30 and 20 Dec 19:30 (see ledgers/yugyogii.md 22 Dec note): check meta poster/retry for a double post. Proposed 3 Jan 07:30 = Jyeshtha (Lakshmi's sister) reel, needs Sid's OK. Stars Jan target dead.
- **22 Dec 2026, ~06:45 IST (Claude Duet thread):** Sid's Studio screenshot + API check: the old Gotra (TWD7-S1zp3Y) and Narak (K6-r3XafvkE) copies are
  still private with publishAt Dec 2027 (parked); the RE-CUTS Gotra-v2 (yKbHis2HaN8) and Narak-v2 (qy4kvt8Un38) were private with no publishAt, so
  Sid's 21 Dec "set both private" most likely hit the re-cuts. Gotra-v2 missed 21 Dec 19:30 (still private; asked Sid: publish now / 23 Dec 07:30 /
  not yet). Narak-v2 rescheduled to 22 Dec 19:30 IST. yt_upload.py now logs every recent upload's status and puts back a lost schedule on approved,
  not-held uploads (130afaf, tested). Caveat: if Sid ever privates an approved upload on purpose, add yt_hold first or the keeper restores it.
- **22 Dec 2026, ~06:45 IST (Claude Duet thread, YouTube queue):** Sid "Swap both" (21 Dec 23:23): Anna re-cut in 24 Dec 07:30 IG+FB (FB caption opener
  "आज मार्गशीर्ष पूर्णिमा है" removed); Ketaki long cut on YouTube 24 Dec 19:30, remake-dwarka-v2's YouTube entry held. Sid "Swap all" (22 Dec 06:26):
  Lakshmi, Manav (25) and Sankashti, Sabarimala (26) re-cuts on IG+FB; Manav/Sabarimala YouTube copies held; Ram naam (25) and Udupi (26) long cuts
  on YouTube 19:30. **Bug found and fixed:** push_records.py unioned meta_queue entries, leaving the four originals beside their re-cuts (would have
  double-posted 25-26 Dec); duplicates removed (af7214b), queues now merge by id (7057ed3, self-checked). 21-26 Dec is fully set on all platforms.
  **Next:** voice yt-shishupal/tulsi/shanta after the Charon reset, render, review; bring recipe batch 1 (27-29 Dec) to Sid.
- **22 Dec 2026, ~06:30 IST (Claude Duet thread, audit fixes 5-10):** Sid "Queue all 5" (06:25 IST). The 5 Instagram-native test reels are in
  teams/yugyogii/meta_queue.json: ig-mandir 3 Jan, ig-krodh 4 Jan, ig-pranam 5 Jan, ig-vrat 6 Jan, ig-muhurt 7 Jan, 13:00 IST, IG + FB with
  first comments, no yt_description (never YouTube). If E3 on 2 Jan picks 80-120 s, re-cut them before 3 Jan and bring them back to Sid to
  swap (see IG_NATIVE_TEST.md). Read on Thu 14 Jan.
- **21 Dec 2026, ~20:15 IST (Claude Duet thread, YouTube queue):** Rudra long cut uploaded private (cnp6D4tPgSI, public 23 Dec 19:30). All five long cuts
  at 9/10 (Rudra, Ketaki, Ram naam, Udupi, Jyeshtha spare). Recipe uploads at 9/10 with yt.json: yt-sampati (27 AM), yt-ravan-seekh (27 PM), yt-bhairav
  (28 AM); yt-shishupal/tulsi/shanta need voice after the 22 Dec Charon reset, then render. Nothing new queued. **Waiting on Sid:** Ketaki for YT 24 Dec.
- **21 Dec 2026, ~18:45 IST (Claude Duet thread, YouTube queue to 26 Dec):** All 24-26 Dec IG/FB re-cuts at 9/10: Anna (24 AM), Lakshmi (25 AM),
  Manav (25 PM), Sankashti (26 AM), Sabarimala (26 PM); not swapped yet (Sid's yes needed). **Anna date fix:** Margashirsha Purnima / Annapurna
  Jayanti are 23 Dec 2026 (Drik Panchang), but the queued original (24 Dec 07:30) says "आज मार्गशीर्ष पूर्णिमा" with a "पूर्णिमा 24" card, and its
  FB caption opens "आज मार्गशीर्ष पूर्णिमा है". anna-v2 drops that line; on swap also drop the caption opener. Long cuts at 9/10: Ketaki (24), Udupi (26);
  Ram naam re-rendering (hook fix), Jyeshtha spare. Fixes today: render runs now named by episode (`run-name`); re-cut hooks show the whole
  question at once (recut.json beat "0" overrides); Udupi lesson caption matched its trimmed line. **Waiting on Sid:** Ketaki on YouTube 24 Dec
  instead of the Dwarka re-cut (asked ~16:50 IST; Dwarka-v2's YT copy uploads ~22 Dec 19:30 IST unless held). Then: the five IG/FB swaps, Ram naam (25), Udupi (26).
- **21 Dec 2026, ~17:45 IST (Claude Duet thread, 14 reels for 27 Dec-2 Jan):** Sid "Build the 14 reels". **Done:** 14 FB+IG reels on the
  21 Dec recipe (strange fact as picture + words in the first 2 s, mid-story share ask, one-line lesson joined to the share ask),
  two a day 07:30 / 19:30 IST, Sun 27 Dec to Sat 2 Jan; puppet style, Gemini Charon; each scored 9/10 by the reviewer
  (teams/yugyogii/ROLE_LOG_reels-2026-12-27.md); blind listen check all pass; packs in each episode's PUBLISH_PACK.md (no
  yt_description, so they stay off YouTube). Kit: Royal got an opt-in `lift` pose (raised arm, default off). Voice workflow push now
  retries (a lost race had dropped 3 takes); listen check now tries the next model on a timeout instead of stopping the batch.
  **Queued 22 Dec ~06:40 IST on Sid's "Queue all 14":** 14 entries in meta_queue.json (IG + FB, first comments, no yt_description), covers as
  episodes/<id>/cover.jpg on main, videos on the media branch. Note: the 5 Panchmukhi follow-up reels
  proposed for FB/IG 27-31 Dec in another task would double those slots if he approves both. Renders share the one puppet render
  line with the YouTube-queue thread (media branch is force-pushed, so renders must stay one at a time).
- **21 Dec 2026, ~16:20 IST (Claude Duet thread, YouTube queue to 26 Dec):** Sid "Yes swap": Guru + Kutta (23 Dec, IG+FB) and Dwarka (24 Dec, all three)
  re-cuts are in their slots. Sid "Yes": Rudra long cut (2:10) queued for YouTube 23 Dec 19:30 IST (`yt_queue` long-rudra-naam-v2, uploads on the
  cron once inside 48 h). **Old parked YouTube copies of Gotra and Narak:** the swaps had parked them with a 2027 date (the API can't clear
  publishAt). Sid set both to Private himself in Studio (21 Dec): do NOT delete them; `unschedule()` skips videos already private with no publishAt,
  so they won't be re-parked. Future swaps: ask Sid about deleting the old copy instead of parking it.
  Sid "Use the long cuts": YouTube 24, 25, 26 Dec 19:30 get the remaining long cuts (plan Ketaki 24, Ram naam 25, Udupi 26; Jyeshtha spare)
  instead of the 1-min Dwarka/Manav/Sabarimala re-cuts, which stay on IG+FB. **Each long cut needs Sid's own yes first**; Dwarka-v2's YT copy
  enters the 48 h window 22 Dec ~14:00 UTC, so the 24 Dec question goes first. On a yes: `yt_hold` the re-cut's YT entry, then `queue_long.py`.
  Renders done and at 9/10: guru, kutta, dwarka, anna, lakshmi, manav (v2), rudra long. Sabarimala-v2 rendered; sankashti in render; then
  ketaki, jyeshtha, ramnaam, udupi, ysampati, yravanseek. Long recipe comps all 6 written; yshishup/ytulsi/yshanta need voice (next Charon reset).
- **21 Dec 2026, ~15:30 IST (Claude Duet thread, re-cuts to 26 Dec + YouTube recipe):** All 13 re-cut specs built (*-v2: guru, kutta, anna, lakshmi,
  dwarka, manav, sabarimala, sankashti + long ketaki, rudra, ramnaam, jyeshtha, udupi). Several base takes are split one phrase late around the
  lesson (kutta, sabarimala, sankashti, ketaki, udupi): captions follow the words as spoken, cuts only at clear pauses. Kit: `optionsLine` lets comment
  options come in with the question. New `tools/yugyogii/queue_long.py` queues a YouTube-only long cut on Sid's yes. Long recipe comps ysampati.jsx,
  yravanseek.jsx written; ybhairav/yshishup/ytulsi/yshanta still to write; yt-shishupal/tulsi/shanta still to voice (next Charon reset).
  **Waiting on Sid:** swap Guru + Kutta (23 Dec) and Dwarka (24 Dec) re-cuts (asked ~15:30 IST). Rudra long cut for YT 23 Dec 19:30 to ask next.
  Renders feed one at a time (the shared queue keeps one pending run; a newer pending one cancels it). Listen-check text quota ran out today.
- **21 Dec 2026, ~14:15 IST (Claude Duet thread, YouTube queue + re-cuts to 26 Dec):** Sid 13:31 IST "Ok": **22 Dec Atri (07:30, IG+FB)
  and Narak (19:30, IG+FB+YouTube) swapped for their 9/10 re-cuts.** Narak re-cut on YouTube = qy4kvt8Un38 (private, publishAt 22 Dec 19:30 IST,
  AI label on); old copy K6-r3XafvkE private (not deleted). The upload run lost a merge race again (rebase conflict, not a plain reject), so
  record steps in yugyogii-youtube.yml and yugyogii-thumbs.yml now use `tools/yugyogii/push_records.py` (three-way JSON merge: only our changes
  are applied onto the latest main; tested against a race). Dry run after: nothing left to upload.
  **Next:** voice inserts-2026-12-21b (26 share lines, 1 request) and the six yt-* long scripts (6 requests) after the Charon reset, without
  overlapping the 14-reel task's voice runs; then re-cut the 23-26 Dec reels and the five long cuts and bring 23 Dec to Sid first.
- **21 Dec 2026, ~12:30 IST (Claude Duet thread, YouTube queue + re-cuts to 26 Dec):** Sid: "Till 26 all new rules apply with learning to be a bit shorten".
  New tools: `tools/yugyogii/puppet/recut.py` (re-cut an approved take: drop the "हमारी सीख:" label, keep parts of lines, splice in newly voiced
  share lines matched in pace and level; spec in `<episode>/recut.json`), `recut_comp.py` (builds the re-cut's comp from the base comp),
  `tools/yugyogii/asr_check.py` + `yugyogii-asr-check.yml` (blind listen check: each line clip transcribed by the free Gemini text model without
  the script, compared in code; report `teams/yugyogii/reviews/asr/<id>.md`; trigger = commit `<episode>/asr.txt`), `tools/yugyogii/swap_recut.py`
  (swap a queued reel for its re-cut, only on Sid's yes). Posting/upload workflows now retry their record push (a lost race re-uploads/re-posts).
  **Done:** Gotra re-cut (remake-gotra-v2, 9/10, listen check PASS) swapped in for 21 Dec 19:30 on IG, FB and YouTube (Sid 12:11 IST "Swap it");
  YouTube yKbHis2HaN8 scheduled, old copy TWD7-S1zp3Y private (not deleted; delete needs Sid's yes).
  **Found:** the Narak original's last captions run one phrase late (take mis-split); its re-cut fixes it.
  **In flight:** Atri (22 Dec 07:30) and Narak (22 Dec 19:30) re-cuts rendered/rendering, need Sid's swap OK. Next: one Charon request after the
  13:30 IST reset voices 26 share lines (episodes/inserts-2026-12-21b) for the 23-26 Dec reels and the five long YouTube cuts (proposed YouTube
  mornings 22 ketaki, 23 rudra, 24 ramnaam, 25 jyeshtha, 26 udupi), then the 20-upload recipe from 27 Dec.
- **21 Dec 2026, ~11:30 IST (Claude Duet thread, audit fixes 5-10):** 5 Instagram-native test reels (episodes ig-*) rendered, Reviewer 9/10,
  posting packs ready; **waiting on Sid's posting OK** (13:00 IST 3-7 Jan, IG + FB, never YouTube; on yes, meta_queue entries per each
  PUBLISH_PACK). Sid "Re-cut if needed": if E3 on Sat 2 Jan picks 80-120 s, re-cut the 5 to that length before 3 Jan 13:00 IST (draft the
  longer scripts by Thu 1 Jan; 2 Jan = voice, render, 9/10, Sid's OK again). If E3 keeps the short length, no change. Plan in
  teams/yugyogii/drafts/2026-12-21-fixes-5-10/IG_NATIVE_TEST.md.
- **21 Dec 2026, ~10:55 IST (Claude Duet thread, audit fixes 5-10):** Sid: "Add it to the recipe" = one-line ending for YouTube recipe
  uploads from the 27 Dec slots (growth fix 3 (d) and rubric items 1/8): end on the last story picture, one lesson line under 5 s joined
  to the share ask, about 10 s after the last story beat, no explanation tail. Confirmed on the dog video: the lesson starts at 2:09, where
  the retention curve falls. No recipe upload exists yet, so nothing to rework. Not touched: the five 18 Dec follow-up long cuts
  (jyeshtha, ketaki, ramnaam, rudra, udupi), owned by another task and waiting on Sid's posting OK; they end with 15-25 s tails.
- **21 Dec 2026, ~10:45 IST (Claude Duet thread, audit fixes 5-10):** Dog story v2 (YouTube px5nr9FdlNs) logged as the YouTube baseline
  from Sid's Studio screenshots: 930 views, 74.6% stayed to watch, 84% average view of 2:29, +1 subscriber
  (teams/yugyogii/reviews/baseline-2026-12-21-yt-dog-v2.md). Recipe additions for uploads from the 27 Dec slots: share ask at the
  mid-story high point, the strange fact shown in the first 2 s, this video as the model; the 20-upload count starts 27 Dec. Reviewer
  rubric items 1 and 8 updated. Nothing scheduled changed.
- **21 Dec 2026, ~10:35 IST (Claude Duet thread, audit fixes 5-10):** Sid: "Add the 2 Jan check" (10:29 IST). Early warning check on the
  YouTube recipe, Sat 2 Jan 10 AM IST, run by a Claude Duet routine: swipe-away share and average % viewed of recipe uploads 48 h+ old vs
  the Shorts before 27 Dec; the recipe stops for rework only if most are clearly worse, else the ~12 Jan read stands (growth fix 3 in
  teams/MAHADEV_YUGYOGII.md). Same day, on Sid's "Both": YouTube channel description + keywords set (channel_profile.yml, done); Facebook
  name/intro and Instagram bio are Sid's pastes; 5 Instagram-native reels (episodes ig-*) voiced and rendering for 13:00 IST 3-7 Jan,
  each waiting for the 9/10 review and Sid's posting OK. Not queued.
- **21 Dec 2026, ~09:45 IST (Claude Duet thread, audit fixes 5-10):** Sid: "Start fixes 5 to 10" (21 Dec 08:56 IST). New section
  "Growth fixes 5-10" in teams/MAHADEV_YUGYOGII.md. **In force:** YouTube first (posting unchanged), YouTube text for new packs
  (800-1,500 char description, 9-12 hashtags), Facebook bars dropped as targets. **Live:** read-only profile pull
  (tools/yugyogii/profile_pull.py in the daily insights job -> data/analytics/yugyogii-profiles-latest.json). **Waiting on Sid's yes:**
  Facebook Page name YugYogi -> YugYogii and new bios on all three (drafts/2026-12-21-fixes-5-10/PROFILE_COPY.md; YouTube part can go
  by API, FB/IG are his taps); Instagram-native test, 5 reels 13:00 IST 3-7 Jan (IG_NATIVE_TEST.md). Role log:
  teams/yugyogii/ROLE_LOG_fixes-5-10-2026-12-21.md. Nothing in flight.
- **17 Dec 2026, ~20:10 IST (Claude Duet thread, niche research and growth audit): YouTube pull and redo.** Sid (17 Dec 19:14 IST): "if the already scheduled videos on yt are not likely to bring more views we cancel the scheduled upload and delete those videos starting from tomorrow schedule ... redo the yt videos with the new rules ... start working from today".
  - Reviewer verdict: `teams/yugyogii/reviews/review-2026-12-17-yt-schedule.md` (pull 10, keep 9). Pulled entries carry `"yt_hold"` in meta_queue.json: YouTube never uploads them; FB/IG still post them.
  - yt_upload.py now unschedules held entries already uploaded (private, publishAt null; parked a year out if YouTube keeps it; never deletes). Done live: OhiLvFfVOhE (Gita Jayanti carousel) and j6-W5QGXRPA (hanuman-08) are private.
  - **Deleting those two waits for Sid's yes.** HANDOFF "never edit or delete a scheduled item" still holds for everything else.
  - YouTube-only remakes go in `teams/yugyogii/yt_queue.json` (read by yt_upload.py) only after Sid's posting OK. First: `episodes/long-gita-akela` (150 s, LGITA) for 18 Dec 19:30, pack ready, not queued. When approved, put `yt_hold` on remake-gita-akela (its 20 Dec YT short) so the next long cut takes that slot.
- **17 Dec 2026, ~19:15 IST (Claude Duet thread, niche research and growth audit):** Sid said "Start fixes 1-4" (17 Dec 19:10 IST).
  New section "Growth fixes 1-4" in teams/MAHADEV_YUGYOGII.md for new reels: 120-170 s YouTube cut (FB/IG cut under 90 s from the same take),
  story in second 1, one recipe for 20 YouTube uploads from Sun 27 Dec slots (look from the 27 Dec remake review; no new YouTube test
  until the 20 are read ~12 Jan; the 28-29 Dec debate-hook test waits), proven 1M+ topics only. 20-26 Dec queue unchanged.
  **Next:** Mahadev scripts the first 27 Dec+ reels to this recipe; each still needs Sid's script and posting OK. Nothing in flight.
- **17 Dec 2026, ~19:05 IST (Claude Duet thread, niche research and growth audit):** Sid said "Add the roles" (17 Dec 19:01 IST).
  New roles 8 Niche Researcher (Mondays) and 9 Independent Reviewer (Fridays and before any new test) in AGENTS.md, YugYogii only,
  and a section in teams/MAHADEV_YUGYOGII.md. First run: teams/yugyogii/research/2026-12-17-niche-research-and-review.md (verdict:
  hold and length, not settings; 10 ranked fixes). **Waiting on Sid:** each fix that changes a live channel (YouTube long cut,
  one name everywhere, etc.) needs his yes; nothing in the queue or live pages changed. Nothing in flight.
- **17 Dec 2026, ~14:55 IST (Claude Duet thread, video-advice check):** Sid shared a Shorts data study (3,098 Shorts) and said
  "Add the rules". New "Hit and idea rules" section in teams/BRAHMA_AMM.md, VISHNU_MIRA.md and MAHADEV_YUGYOGII.md: normal = median of the
  last 20 posts at 7 days, hit = 3x normal, next 5 unscheduled posts reuse a hit's recipe, don't judge an idea on its first 10; AMM switches
  idea after 20-30 Shorts with no hit; YugYogii keeps one format (no plain famous retellings; Dec 20-27 evening test keeps one look). Each
  pre-upload/pre-post check now applies them first. Queued and approved posts unchanged. Nothing in flight.
- **17 Dec ~12:55 IST (Claude Duet, morning reels task):** Sid said "Yes" (17 Dec 12:50 IST) to queue all 7 morning reels.
  Added to teams/yugyogii/meta_queue.json (morning-<ep>, 07:30 IST Sun 20 - Sat 26 Dec, IG + FB with first comments) and
  thumbs.json (YouTube direct upload, AI label, first comment; pin in Studio). Slot-keeper handles posting. Nothing waits on Sid.
- **17 Dec ~11:50 IST (Claude Duet, morning reels task):** Sid: "Voice all 7" (17 Dec 10:41 IST) = voice, render and covers. All 7
  morning reels voiced (Charon), rendered and QA-checked: media/yugyogi/morning-<ep>-puppet.mp4 (sankashti re-rendered for a salt label fix).
  Packs in episodes/morning-*/PUBLISH_PACK.md. Covers: free Z-Image art run (episode covers-morning-2026-12-20) then cover_compose.py ->
  episodes/morning-*/cover.jpg, all 7 done 17 Dec ~12:35 IST (stills-cpu workflow fixed: mkdir images/ + from_run input).
  Videos + covers sent to Sid for his posting OK; only then meta_queue.json 07:30 IST Sun 20 - Sat 26 + thumbs.json
  (drafted entries ready). **Nothing queued yet.**
- **17 Dec ~09:30 IST (Claude Duet, morning reels task):** Sid: "What about morning schrit" / "Schedule" (17 Dec 08:13 IST). 7 morning scripts for the 07:30 IST slot of Sun 20 - Sat 26 Dec written and source-checked: episodes/morning-ambarisha (Ekadashi), morning-neelkanth (Soma Pradosh), morning-atri-tridev (eve of Datta Jayanti), morning-24-guru (Datta Jayanti), morning-anna (Purnima), morning-lakshmi (Friday), morning-sankashti (Sankashti). Role log ROLE_LOG_morning-2026-12-20.md. **Waiting on Sid's script OK** (due Sat 19 Dec); then voice, render, covers, his posting OK, then meta_queue 07:30 slots + thumbs.json. Nothing queued yet.
- **16 Dec ~20:20 IST (Claude Duet, evening remake task):** Sid said "Render all 7" (16 Dec 17:44 IST). All 7 evening remakes for the
  19:30 IST slot of Sun 20 - Sat 26 Dec are voiced (Charon), rendered and QA-checked; videos on the media branch as
  `remake-<id>-puppet.mp4` (narak crash fixed in rnarak.jsx, 78ae70e). Sid then asked "Upgrade the 7 cover but make it 10": new covers =
  free Z-Image art (yugyogii-stills-cpu, episode covers-evening-2026-12-20) + question centred via tools/yugyogii/cover_compose.py,
  saved as teams/yugyogii/episodes/remake-*/cover.jpg, all 7 done 16 Dec ~22:50 IST (gotra, kutta, dwarka redrawn; YugYogii mark fixed under the pill). Packs in
  episodes/remake-*/PUBLISH_PACK.md; role log ROLE_LOG_evening-remake-2026-12-20.md. 17 Dec 08:05 IST Sid: "Queue all 7" = all 7 in meta_queue.json
  (19:30 IST Sun 20 - Sat 26, cover = raw main cover.jpg, yt_description so the direct upload takes them) and thumbs.json first comments.
- **16 Dec ~17:15 IST (Claude Duet, follow-ask task):** Sid: every video carries a follow/subscribe ask; YugYogii now, AMM and Mira only
  after the Fri 18 Dec follower check. Done for YugYogii: new FB/IG follow line on the 7 unposted queue entries, YouTube subscribe line in
  the descriptions of 08, Gita-Surya, 09 and on the YouTube first comment of all 7 (scheduled YouTube descriptions not edited). Rule now in
  teams/MAHADEV_YUGYOGII.md ("Follow / subscribe ask on every video"), HANUMAN_SERIES_RULES.md and PRE_UPLOAD_CHECK.md. Role log:
  teams/yugyogii/ROLE_LOG_follow-ask-2026-12-16.md. Next: same for AMM and Mira after Friday's check.
- **16 Dec 2026, ~08:05 IST, Claude Duet:** Sindoor Short went out on time on all three (YouTube 07:30, IG/FB 07:32,
  AI label 07:42); posting watch routine ended after 4 on-time slots. Gita Jayanti: on Sid's pick the same 7 slides also go
  to YouTube as a 28 s Short on Fri 18 Dec 12:30 IST, and on 16 Dec Sid asked for music, so it now has an own-made
  tanpura/bansuri bed with a bell at 0 s. Sid approved ("Build it after Friday") the AMM cutter that makes Shorts from each
  long video, to start after the Fri 18 Dec follower check; each Short still needs his posting OK. Next: 16 Dec 19:30 slot,
  Buffer leftovers ~14:00, FB plays check.
- **15 Dec 2026, ~20:30 IST, Claude Duet:** wrote this file and linked it from `AGENTS.md`. Today: YugYogii direct YouTube
  upload merged and live; FB Reel retry/alert live; Meta app published by Sid. Next: check 16 Dec 07:30 and 19:30 slots
  (YouTube public on time, FB Reel plays above 1-2), AMM IG first comment at 06:15, Buffer leftovers at ~14:00.
  Waiting on Sid: Part 2 YouTube Studio read; share the YugYogii Page once in his own groups;
  confirm Mira's "AI-generated profile" label in Instagram Account Status by 19 Dec.

### 22 Dec ~06:50 IST (YugYogii YouTube queue thread)
- Sid "7.30 am today": Gotra re-cut (yKbHis2HaN8) slot moved to 22 Dec 07:30 IST; uploader run 50943050770 set publishAt 2026-12-22T02:00Z. Thumbs item posts its first comment once public; Sid pins in Studio.
- Open: old parked copies TWD7-S1zp3Y (Gotra) and K6-r3XafvkE (Narak) private until Dec 2027; delete waits on Sid's yes. Voice yt-shishupal/tulsi/shanta after the 08:00Z Charon reset.

### 22 Dec ~21:15 IST (YugYogii YouTube queue thread)
- Recipe batch 1 (27-29 Dec, YouTube only) all six at 9/10 with yt.json packs and ROLE_LOGs: Sampati 27 07:30, Ravan 27 19:30, Bhairav 28 07:30, Shishupal 28 19:30, Tulsi 29 07:30, Shanta 29 19:30. Not queued: waits on Sid's posting OK (asked on the task).
- Voiced Shishupal/Tulsi/Shanta 22 Dec (3 Charon requests). Listen check found the lesson captions of Shishupal and Tulsi off by ~2 s (the voice split put the lesson's first sentence in the line before); fixed in timing.json at the real pauses, re-rendered, re-checked clean. Worth checking the same on future whole-take voices.
- To queue on Sid's yes: queue_long.py <ep> <slot> "<Sid words>" for each of the six.

### 23 Dec ~08:05 IST (YugYogii YouTube queue thread)
- Sid "Queue all 6": recipe batch 1 queued in yt_queue (b0c4f62): Sampati 27 07:30, Ravan 27 19:30, Bhairav 28 07:30, Shishupal 28 19:30, Tulsi 29 07:30, Shanta 29 19:30 IST. Uploads start ~25 Dec 07:30 (48 h ahead). First comments via thumbs.json; Sid pins.
- Next: recipe batch 2 (30 Dec onward) of the 20, scripts not written yet; each batch needs Sid's posting OK.
