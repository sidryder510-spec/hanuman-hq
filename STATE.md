# STATE — where we left off (read this first in every new chat)

Updated at the end of every Hanuman chat and every huddle. Current state only; history is in `reports/` and `ledgers/`.
Last updated: 2026-12-28 IST (Mira stopped; AMM on one last five-Short test, with YugYogii's workflow ready for any video after it).

## Standing rules (from Sid)
- Sid talks only to Hanuman. Team work happens in team folders; the chat gets huddle minutes, decisions, escalations,
  and daytime event updates (one short message per event).
- Huddle 08:13 IST, report by 09:30 IST; minutes end with SID'S ACTIONABLES per channel (📌 pin, 🎨 create, ⬆️ upload,
  ✅ approve, manual minutes today).
- Least manual work for Sid; free tools only; no spend without Sid's yes; his OK before anything publishes.
- AMM repo has its own strict CLAUDE.md (publishing rules there; its old literal-SHA merge rule is replaced by the merge rule below).
- **Merge rule (Sid, 11 Dec 22:45-22:49 IST, all projects): "Never ask me to merge with alpha numeric"; "commit codes don't wait for my approval ... after thorough analysis and [it] shouldn't impact the architecture"; "For all projects".**
  After review and passing tests, merge changes that don't touch architecture yourself and tell Sid in one line what went in. Still ask him a plain yes/no
  (naming the change, never asking him to type a commit hash) for changes to how or where things post or upload, access, keys or permissions, anything
  that could cost money, or how repos or pipelines are set up. Each video's posting OK is unchanged.
- **YugYogii voice lock (Sid, 11 Dec 20:15 IST): every video uses the Shani Margi voice = Gemini Charon** (puppet-kit README names Charon for the
  Ep 1 / Shani cut; Part 3 log calls parts 1-2 Charon; confirm against the Shani render if in doubt). Part 3 went out in edge-tts Madhur because the
  Gemini free quota ran out; Sid found it very slow with pronunciation errors. Never fall back to Madhur: `voice.py` now refuses non-Gemini engines.
  If Charon is out of quota the part waits for the reset (about 13:30 IST) and Hanuman tells Sid.
- **YugYogii length cap (Sid, 11 Dec; from 14 Dec only the control arm of the 80-120 s test, see below): parts are 42-46 s (about 95 words)**, a test against 50-58 s parts (own IG/FB data: the 42-45 s Ravana reels kept 41-42% of
  length watched on IG; parts 1-2 and Shani 15-20%; confounded by format, topic, voice). Judge at 48 h on average watch %. vidIQ is not used (credits out;
  own IG/FB/YT/Windsor/FavStash data covers own channels).

## Traction plan in force (Sid, 14 Dec 2026 07:27 IST: "Follow all the recommendation ... have all required approval")
Source: Claude Doc "Traction plan: YugYogii, AMM and Mira Noir" (13 Dec). Details per team in the "Traction plan in force" section of each team file.
- **YugYogii (Mahadev):** Facebook first, 2 reels a day with timely or "own life" hooks; no "भाग N" up front (end card only); 80-120 s vs 42-46 s
  test, decide 2 Jan; missed-slot alert live (`.github/workflows/slot-alert.yml`). Bars: FB Page 265 by 19 Dec, 390 by 26 Dec, 500 by 29 Dec.
- **AMM (Brahma):** no new long videos until a Short on that topic passes 5,000 views (L1 17 Dec and L2 19 Dec stay scheduled); one Money Math
  Short a day with a contradiction hook and a federal figure; narrator framing chosen for the YouTube review risk; IG mirror only. E4 bar 10 Jan.
  YPP before 1 Feb 2027 is not reachable (4 subs, ~2 h); earliest realistic YouTube income late 2027.
- **Mira (Vishnu):** 3 travel-moment stills reels a week, judged on Facebook first; review 15 Jan (under 100 followers across IG+FB = pause).
- **Sid-only steps:** share the YugYogii Page once in his own groups; confirm Mira's "AI-generated profile" label in Instagram Account Status by 19 Dec.
- Every new post still gets Sid's OK; published and scheduled items are never touched.

## Mira stopped, AMM on one last test (Sid, 26 Dec 2026 12:09 IST: "Yes, do both")
Replaces the 14 Dec pause of both channels, and the AMM and Mira lines of the traction plan above.
- **Mira (Vishnu): stopped.** Pages stay up; no new packs, stills or reviews; the Kaggle and LivePortrait tests are dropped. Huddle line: "stopped".
- **AMM (Brahma): one last test.** Five native Shorts on gifts and US taxes, one every other day from about 30 Dec, repeating the 19 Dec gift tax
  Short's recipe. No new long videos; the long-video Shorts cutter is dropped. Bar: one of the five passes 1,000 views with 30% staying past the
  opening, else Hanuman recommends stopping AMM. Verdict read Sun 17 Jan 2027. Each Short still needs Sid's posting OK.
  28 Dec: all five are scheduled (30 Dec, 1, 3, 5, 7 Jan, 6:00 AM IST). Workflow for any later AMM video: `teams/BRAHMA_AMM.md`, "How each AMM Short is made".
- YugYogii (Mahadev) is unchanged and keeps the effort.

## Goal: monetize YugYogii by end Jan 2027 (Sid, 12 Dec 08:34 IST)
- **Round 2 roadmap (DRAFT, Sid 12 Dec 08:59 asked for a sure-shot plan): `teams/yugyogii/MONETIZATION_R2_ROADMAP.md`**: 4 lanes (A Stars with 2 reels/day, B own Chalisa booklet, C Amazon Associates, D YouTube early tier 2027); done = Stars on OR first real rupee by 31 Jan; focus proposal: AMM maintenance, Mira paused to Feb. **Sid 12 Dec 09:13 IST: YES to 2 reels/day; YES follow line from Part 4 (visual pill on the mantra beat + caption line, see HANUMAN_SERIES_RULES.md); YES booklet with meanings + images (draft in private Project only, never this public repo); NO pause: all three channels continue.** Meta Monetize screen (Sid, 12 Dec 09:19 IST, Page > Professional dashboard > Monetize): Stars 2 of 4 criteria met; Subscriptions 2 of 3 met; Content monetization invite only; Partnership ads ready to set up. Confirmed 09:22: Stars missing only 500 followers (138 now) + 500 held 30 consecutive days (country, 18+ met; access up to 2 days after). Subscriptions missing only 5,000 followers: kept as a STRETCH target (Sid 12 Dec 09:24: "not difficult"); needs ~640k FB plays at the Shani follow rate (7.6/1,000), same actions as Stars, judged weekly. Competitor pull 12 Dec (teams/yugyogii/research/2026-12-12-competitor-reels.md): Granthvani 145K / 66 posts, Kyu Gatha 4.9K / 24 posts, Animo Effect's Shani Margi reel 664K IG plays vs ours 1.3K: 5K is reachable; the gap is hook packaging (viewer's own life: family argument + scripture answer, what to offer, who it affects), not the niche. 07:30 slot switches to that format (proposed to Sid). 50-account study 12 Dec (teams/yugyogii/research/2026-12-12-niche-50-accounts.md): numbered serials decay 10x+ after Part 1 in every case; story winners run 65-160 s with own voiceover; Jagannath/Kaal Bhairav temple secrets and surprising-Hanuman stories hit 1M+. Proposed to Sid: drop 'भाग N' framing (standalone hook parts), A/B 80-120 s vs 42-46 s. Voice/graphics/motion not studied yet: needs Instagram video host allowed. Meta needs up to 2 days to switch Stars on after day 30, so 500 is needed by ~29 Dec (not 1 Jan) to be on by 31 Jan: about 21 net followers a day.
- **Round 1 plan: `teams/yugyogii/MONETIZATION_R1.md`** (role-by-role brainstorm, Hanuman QA calls, calendar to 31 Jan, pace line, stop rules).
- Baseline 11 Dec: YT 45 subs, 563 views/7 d; FB Page 137 followers; IG 4 followers.
- Verdict: YouTube ads and the YouTube early tier are NOT reachable by 31 Jan. Only gate that can open: **Facebook Stars** (500 Page followers held 30 days, India listed) -> 500 by ~1 Jan. Odds about 1 in 3 as things run, about 1 in 2 if the plan works. Stars income will be near zero; eligibility is the milestone. The 1 Feb YouTube change does not affect Stars.
- FB Content Monetization is invite-only. YouTube long game: 500 subs + 3,000 h or 3M Shorts views (early tier, unchanged after 1 Feb).
- Pace line: ~265 followers 19 Dec, ~390 on 26 Dec, 500 on 1 Jan. Under 250 on 26 Dec with no new hit -> tell Sid, Stars moves to Feb.
- Sid decisions pending (yes/no): follow end line from Part 6; share Page link once in his own groups; check Meta Business Suite "View Page eligibility"; Amazon affiliate test after 500.
- AMM has the same arithmetic problem (4 subs, 426 views/7 d): flagged to Sid, not planned here.

## Channels and routes
- **AMM (Brahma)**: repo `sidryder510-spec/american-money-mechanics` (private). Buffer: AMM YouTube + AMM Instagram.
  Money Math #1-#5 posted (5-9 Dec); nothing scheduled after M5. FavStash comment-to-DM live on M5 IG Reel (keyword PLAN).
  M6 (health FSA deadline): Sid approved the script 9 Dec 12:17 IST; bundle hash and render go still to run in an AMM-repo session.
- **Mira Noir (Vishnu)**: prompts private (Claude page "Mira week prompts"), images by Sid, posting via Metricool. Nothing published
  since 23 Nov; 9 Dec tram carousel was planned for 20:15 IST (not confirmed posted). Windsor Instagram for Mira needs re-sign-in.
- **YugYogii (Mahadev)**: Hanuman series "हनुमान: अनसुनी कथाएँ".
  - **Part 5 "सूर्य को गुरु क्यों?" (hanuman-05) built 13 Dec by the "Get YugYogii Part 5 out Monday morning" task (owner: that task; huddle please don't start a second Part 5).** Slot Mon 14 Dec 07:30 IST. Script, Charon voice (1 request), render, PUBLISH_PACK.md and ROLE_LOG.md in the episode folder. Sid approved 13 Dec 11:00 IST ("Queue, keep number"): Buffer YouTube scheduled Mon 14 Dec 07:30 IST (post 6b1e2d924e5641fbcca24f03, isAiGenerated true), thumbs.json + meta_queue.json (FB caption, IG-only caption, first comment) added. Check after the slot: YouTube live + AI label, thumb/first comment, IG + FB posted (crons can lag).
  - Sid 10 Dec: **43 parts**, Shorts under 1 min, numbered "हनुमान · भाग N" thumbnails, cliffhanger each part. Plan, audit and
    format lock live in the claude.ai Project docs (yugyogii-hanuman-43-part-series-plan / -message-and-fact-audit / -series-format-lock).
  - **Format locked to the Shani Short** (Sid 10 Dec): puppet stage, Hindi pills on top, English caption box (Sid may switch to Hindi).
  - Part 1 live YouTube 9 Dec 19:32 IST (v3 cut, four tusks). Shani Margi live YouTube 10 Dec 07:31 IST (Sid moved it to morning).
    IG + FB for both: kit sent to Sid 9 Dec; he posts them by hand (no YugYogii IG/FB connector).
  - **Part 2 "शक्ति कैसे भूले?" approved by Sid 10 Dec 16:24 IST, scheduled in Buffer for TODAY Thu 10 Dec 19:30 IST** (Sid moved it) (post 6b1a84ecb999e87ed7de3db8, 50.4 s).
    Voice: Gemini **Charon** (Sid's pick 10 Dec), brisk kathavachak style, evened by `even_pace.py` (lines 2.4-3.1 w/s). Music: `music.py` bed.
    Thumbnails: automatic. `yugyogii-thumbs.yml` (every 15 min 18:30-22:15 IST) sets each entry in `teams/yugyogii/thumbs.json`
    once live; secret `YT_WRITE_TOKEN_YUGYOGII` (youtube.force-ssl) added by Sid 10 Dec, sign-in tested OK. Add each new part's thumb there.
    Part 2 live YouTube uQ73bCQnftQ (10 Dec 19:32 IST); custom thumbnail set by the job 19:56 IST.
    Instagram + Facebook: automatic. `yugyogii-meta.yml` (every 15 min) posts entries in `teams/yugyogii/meta_queue.json`
    (only Sid-approved parts) as an IG Reel (AI label, cover, first comment) + FB Page video. App "YugYogi Publisher",
    secret META_PUBLISH_TOKEN_YUGYOGI (Page token, never expires; Meta data access must be re-confirmed by ~12 Mar 2027:
    remind Sid ~1 Mar). Token check OK 10 Dec 19:52. GitHub cron can lag: push the queue/thumbs file to run at once.
    Insights: `yugyogii-meta-insights.yml` daily 07:40 IST -> data/analytics/yugyogii-meta-latest.json (token now has
    read_insights, instagram_manage_insights, pages_read_user_content, pages_manage_engagement, instagram_manage_messages).
    11 Dec read: Shani Short FB Reel 14.3k plays, +125 follows, 15 shares (IG 1,281 views); Part 2 IG 879 / FB 205;
    Part 1 IG 130 / FB 241. Avg watch 9-15 s on ~50-58 s Reels (low retention). Part 2 IG+FB were posted by Sid 10 Dec 19:30.
    Key: `GEMINI_API_KEY` secret in hanuman-hq (free tier, ~3 req/min, so ~5 min per part). IG + FB for Part 2: Sid posts by hand.
  - Render route now: write `h<N>p.jsx` on `kit.jsx` -> commit `episodes/<id>/voice.txt` (one Gemini request per part, merged 11 Dec) -> pull audio/timing.json -> Remotion render
    (local chrome-headless-shell, 2 cores, ~6 min) -> `tools/media/host.sh add yugyogi`.

## YugYogii automated journey (built 11 Dec; Sid's only step: approve the part)
- 07:40 IST GitHub `yugyogii-meta-insights.yml`: IG + FB insights -> data/analytics/yugyogii-meta-latest.json, then
  `video_report.py` -> teams/yugyogii/video-reports/<date>.md (every recent video on YT/IG/FB, 48 h and 7 d flags, part vs
  part, last 26 h viewer comments without names or our own first comments). YT/IG/FB rows join by queue id; YT stay%,
  avg s and % viewed come from Analytics (fixed 24 Dec: the report read the wrong key and always fell back to live counts).
- 08:13 IST huddle (scheduled task "Hanuman morning huddle"), CHECKPOINT 6: lessons -> ledgers/yugyogii.md, a count of
  comments waiting (`teams/yugyogii/comments/waiting.json`; no reply drafts or reply asks: Sid gets that list at 20:12 IST), next part's script (teams/yugyogii/HANUMAN_SERIES_RULES.md), voice workflow, h<NN>p.jsx scene, GitHub render
  (`yugyogii-puppet.yml`, commit puppet.txt), then the MP4 + thumbnail sent to Sid with "Reply approve Part NN".
- ON SID'S "approve Part NN" (any Hanuman chat session does this, same day):
  1. Buffer (org 6b06526af4f825225feeab7a): upload_asset the media-branch MP4, create_post on YugYogi YouTube channel
     6b07a5f88541f09ecba8e93f, customScheduled at the slot, metadata.youtube {type short, title from PUBLISH_PACK.md,
     categoryId 24, isAiGenerated true, madeForKids false}.
  2. Append {"match": "भाग NN", "image": <media thumb URL>, "first_comment": <pinned-comment text>, "done": false} to
     teams/yugyogii/thumbs.json and push (sets the thumbnail and posts the channel's first comment on YouTube).
  3. Append {"id", "at" (slot, +05:30), "video", "cover", "title", "caption", "first_comment", and from Part 5 "ig_caption" (Instagram-only caption)} to teams/yugyogii/meta_queue.json
     and push (IG Reel + FB Page post go out at the slot; Facebook always on, Sid's rule).
  4. Comment replies: `yugyogii-comments.yml` answers everyday comments by itself (28 Dec). For the rest read `teams/yugyogii/comments/waiting.json`; the main
     chat brings that list to Sid once a day, so the huddle only counts it. On his OK an entry goes in `approved.json` beside it and the job posts it.
  5. Tell Sid: queued. No pinning (Sid 11 Dec: no manual pins; no API can pin): the channel's own first comment goes out
     automatically on YouTube, Instagram and Facebook.

## Open items
- Sid: pin Part 2 comment at 19:30 Thu 10 Dec; IG/FB copies; caption language (English vs Hindi); IG/FB for Part 1 and Shani if not yet posted; AMM M6 render go.
- **Part 4 "सुरसा की परीक्षा" (Sat 12 Dec 19:30): script APPROVED by Sid 11 Dec 21:07 IST (teams/yugyogii/episodes/hanuman-04/lines.json, 97 words, est. 44-46 s).** Next: Mahadev verse check at 08:13 Sat, voice after ~13:30 quota reset, render, Sid approves the MP4 before any upload. Not voiced: committing voice.txt starts the voice job. Part 3 is live in Madhur (stays unless Sid asks). One-request voicing (Sid: "Build the one", 11 Dec 22:26 IST): merged by Sid 11 Dec 22:37 IST (PR #1). `voice.py` voices a whole part in ONE Gemini request (default `voice_mode` whole), saves `audio/take.wav` + `take.json`, and `split_take.py` cuts it into lines; a re-run reuses the saved take (no request). Fallback: `"voice_mode": "per_line"` in lines.json or the workflow's mode input. First live test = Part 4 voice run after the ~13:30 IST reset: check take.json (split_ok, ratios) and listen to every line before render.
- Hanuman: follow teams/yugyogii/PLAN_DEC_2026.md (Sid 11 Dec): Part 4 Surasa Sat 12 Dec 19:30; Vivah Panchami eve Short Sun 13 Dec 07:30; parts 5-8 alternate 07:30/19:30 (slot test, readout 18 Dec); Gita Jayanti eve 19 Dec 07:30; Hanumad Vratam eve 21 Dec 07:30. Part 2 has only 6 YouTube views vs 880 IG: check YT distribution (title, Shorts shelf) in the 12 Dec huddle.
- media branch still holds posted files (Part 1 v1/v3, Shani, old hanuman-01): drop once Sid confirms IG/FB copies are posted.
- Buffer free plan full (3 channels). Two old stuck runs in hanuman-hq Actions (harmless).

## 12 Dec huddle update
- vivah-panchami-2026 (post Sun 13 Dec 07:30): script (102 words) + PUBLISH_PACK written, verse-checked, date confirmed on Drik Panchang. Status: script awaiting Sid's approve; NOT voiced (Gemini quota resets ~13:30 IST), not rendered.
- hanuman-04 (Sat 12 Dec 19:30): approved script has one failing line (7: Surasa's words); fix proposed in episodes/hanuman-04/PUBLISH_PACK.md, needs Sid's OK. Not voiced yet. PUBLISH_PACK written.
- Windsor reads paused (free plan allows 1 account, 7 connected): Sid's call (upgrade or disconnect). Part 2 YouTube label isAiGenerated=false (Buffer); Sid to check Studio banner/label.
- Next: after ~13:30 IST voice event Short first, then Part 4; scene jsx, render, send MP4 to Sid; queue only after "approve".
- Sid approved at 12 Dec huddle reply: "approve vivah script" (vivah-panchami-2026 script) and the Part 4 "line 7 fix" (applied to hanuman-04/lines.json line 7: "सुरसा अपने रूप में लौटीं। बोलीं, जाइए, आपका कार्य सिद्ध हो।"). This approves the SCRIPTS only; each MP4 still needs his "approve <item>" after render before anything is queued. Voice waits for ~13:30 IST quota reset.
- 12 Dec 13:50 IST: vivah-panchami-2026 rendered, awaiting Sid (MP4 43.0 s, media branch yugyogi/vivah-panchami-2026-puppet.mp4 + -puppet-thumb.png). Voice used 1 Gemini request, split_ok true (first live one-request run). Not queued. Part 4 voice started (script with approved line 7).
- 12 Dec ~14:10 IST: hanuman-04 (Part 4) rendered, awaiting Sid: 40.4 s (below the 42-46 s band; voice took 1 Gemini request, split_ok), script with approved line 7 fix; MP4 on media branch yugyogi/hanuman-04-puppet.mp4 + -puppet-thumb.png. Slot Sat 12 Dec 19:30 IST. Not queued. On "approve part 4": follow the ON SID'S APPROVE steps (Buffer, thumbs.json match "भाग 4", meta_queue.json), then get_post check isAiGenerated true.
- 12 Dec 19:49 IST Sid: "Part 4 publish yt ig and fb now and vivah video ok". **Part 4 published** (missed the 19:30 slot): YouTube ony8XGhjmBM via Buffer 19:51 IST (thumbnail + first comment set), Facebook video 2637536886660414 (+ first comment), Instagram Reel 19:54 IST (Meta returned a 500 on publish but the Reel went live; marked done by hand; IG first comment NOT posted). **Vivah Panchami queued for Sun 13 Dec 07:30 IST**: Buffer YouTube post 6b1d5865669944ad5fdb2117 (isAiGenerated true), meta_queue IG+FB entry, thumbs.json entry (thumbnail job runs from 18:30 IST). Role logs: episodes/hanuman-04/ROLE_LOG.md, episodes/vivah-panchami-2026/ROLE_LOG.md.
- 12 Dec 20:07 IST Sid: "Add the check". meta_post.py now looks for the entry's Reel on Instagram (same caption, posted from 1 h before the slot) before every Instagram post and right after any failed publish; if found it marks it done (and posts the IG first comment) instead of posting again. Tested offline (5 cases).
- 12 Dec ~20:30 IST Sid: "Yes" to an Instagram-only caption test from Part 5. Same video, cover and time on all three; only the IG caption changes (opens on the viewer's own life or a reason to save, still ends with the follow line). meta_post.py reads "ig_caption" for Instagram (and for the duplicate check) and "caption" for Facebook. Judge after about 10 parts vs Parts 1-4 on IG views, shares and saves (ledger entry).
- 12 Dec 21:34 IST Sid: "Post it" (Part 4 IG first comment). meta_post.py got a one-off "ig_comment_retry" flag: posts the entry's first comment on its live Reel once (skips if already there), then removes the flag. Set on hanuman-04. Tested offline (10 cases).
- 12 Dec 22:03 IST Sid (all channels): the first comment is posted by default on every post. YugYogii already does this (thumbs.json for YouTube, meta_queue.json for IG + FB); rule written into HANUMAN_SERIES_RULES.md. Pinning has no API on any of the three, so it is by hand.
- 13 Dec 07:30-07:45 IST: **Vivah Panchami published.** YouTube eIMtS7psxro via Buffer 07:30 (thumbnail + first comment set by a hand-started thumbs run). GitHub stopped firing scheduled runs after ~22:30 IST 12 Dec, so the Meta job was started by hand: IG Reel 18035539916916254 and FB video 2517633995311710 at ~07:40 with first comments. Buffer reads isAiGenerated false after sending (true when scheduled), same as Part 2; Correction 13 Dec 08:25 IST: the YouTube API never returns containsSyntheticMedia on a read (only in write replies), so whether Buffer's label reached YouTube cannot be checked from here. Sid: "Switch it on" -> ai_label.py (thumbs workflow) switched it on for Vivah eIMtS7psxro and Part 4 ony8XGhjmBM; YouTube's update reply confirmed true. Other uploads untouched. 13 Dec 08:12 IST Sid: "Switch on for new uploads": ai_label.py also switches it on for every upload published from 13 Dec 08:12 IST (NEW_FROM); the thumbs workflow now also runs 07:30-09:15 IST so morning posts get it the same morning. Each video is set once and recorded in teams/yugyogii/ai_label_done.json.

- 14 Dec 09:05 IST huddle: Bhima (hanuman-bhima, Mon 14 Dec 19:30) and 'सूर्य रुकते नहीं' (hanuman-06, Tue 15 Dec 07:30) rendered, awaiting Sid's 'approve' (not queued). Tue 15 Dec 19:30 and 16-20 Dec slots empty: Part 7 planned for 15 Dec 19:30. Part 2 YT 8 views: needs Sid's Studio read. AMM M11 (401k, IRS-verified) needs Sid's script/hook OK.

- 15 Dec 09:00 IST huddle: queue (meta_queue) holds every slot to Sat 19 Dec 19:30, all rendered; nothing new made. FB copies of 12-14 Dec posted as Page videos (0 Reels plays); Reels route live from 15 Dec 07:30: check plays above 0 after each slot. Empty slots from Sun 20 Dec: picks A (Ekadashi rice practice question, 07:30) and B (Part 10, 19:30) to be made at the 19 Dec huddle. Part 2 Studio read still with Sid.

- 16 Dec 09:00 IST huddle: nothing new made (queue full to Sat 19 Dec 19:30). Picks for 20 Dec 07:30 (Ekadashi rice, Mokshada Ekadashi/Gita Jayanti Sun 20 Dec), 20 Dec 19:30 (Part 10), 21 Dec 07:30 (Hanuman Jayanti twice a year, Hanumad Vratam Tue 22 Dec) to be made at the 19-20 Dec huddles. Bhima (94.8 s) not a valid E3 point. Part 2 Studio read still with Sid.

- 18 Dec 09:00 IST huddle: Brahma/Vishnu still paused (no new word from Sid after the 18 Dec check). YugYogii: no new production (slots to 26 Dec filled). FB 139 vs bar 265: bars 265/390/500 will be missed, Stars to Feb (Reviewer, review-2026-12-18.md). Decision for 20 Dec huddle: Hanumad Vratam Short for the held 22 Dec 07:30 slot, with Drik Panchang check. Nothing awaiting Sid's approval from this run.

- 21 Dec 08:50 IST huddle: Brahma/Vishnu still paused. Nothing new made: every YugYogii slot to 26 Dec 19:30 is queued (Gotra tonight 19:30, atri-tridev Tue 22 Dec 07:30). First open slots 27 Dec 07:30 / 19:30; five evening scripts exist unrendered. Hanumad Vratam dropped (no slot, date not verified for New Delhi). Bars 265/390/500 missed: Stars moves to Feb (told Sid). Nothing awaiting Sid's approval from this run.

- 24 Dec 09:00 IST huddle: Brahma/Vishnu still paused. Nothing new made (all slots to 2 Jan 19:30 queued). Lessons for Gandiva (48 h) and sindoor (7 d) in ledger. Open flags: two YouTube uploads at 24 Dec 19:30 in yt_queue.json; YT packs for 30 Dec-2 Jan unwritten (needed by 28 Dec); Jyeshtha 3 Jan needs a verse-level source. Nothing awaiting Sid's approval from this run.

- 25 Dec 08:55 IST huddle: Brahma/Vishnu paused (no new word from Sid). Nothing new made: every YugYogii slot to 2 Jan 19:30 is queued and batch 3 (3-5 Jan) is scripted, unvoiced (waits Charon reset ~13:30 IST). Annapurna reel IG 1,192 (9.7x median) logged as a viewer-life-hook data point. 25 Dec insights job had not landed at 08:25 IST. Nothing awaiting Sid's approval from this run.

- 26 Dec 08:55 IST huddle: Brahma/Vishnu paused. Nothing new made (slots to 2 Jan queued; batch 3 awaits Sid: 5 of 6 topics overlap queued items). IG +33% is one reel (Annapurna). Nothing awaiting Sid approval of a render.

- 27 Dec 09:00 IST huddle: Mira stopped; AMM G1 scheduled 30 Dec 06:00 IST (G2-G5 on 1, 3, 5, 7 Jan need Sid's posting OK each). YugYogii: nothing to make, all slots queued (IG/FB to 2 Jan, YT to 5 Jan). Open for Sid: batch 3 topic order, Bhairav wording ("ब्रह्मा के वध", live 28 Dec 07:30), Gita-core YouTube rule proposal. Nothing awaiting Sid's approval of a render.

- 29 Dec 09:05 IST huddle: Mira stopped. AMM: five gift-tax Shorts verified scheduled in Buffer (IG), IG source now Buffer aggregate; no stop verdict before 17 Jan. YugYogii: nothing to make (29 Dec 19:30 Shanta and 30 Dec 07:30 Ganesh-Shani queued); first open IG/FB slot Sun 3 Jan 07:30, YT Wed 6 Jan 07:30: Sid's batch 3 topic order needed by ~1 Jan. Nothing awaiting Sid's approval of a render.

- 30 Dec 09:00 IST huddle: Mira stopped. AMM G1 live 30 Dec (YT 06:00, IG 06:03 IST), G2-G5 scheduled. YugYogii: nothing to make (30 Dec 19:30 and 31 Dec 07:30 queued); first open IG/FB slot Sun 3 Jan 07:30, YT Wed 6 Jan 07:30: Sid picks batch-3 topic order (ledger 30 Dec). Nothing awaiting Sid's approval of a render.

- 31 Dec 09:05 IST huddle: Mira stopped. AMM G1 live (IG 57 views, YT 64 at 3 h), G2-G5 scheduled; G4 1099-K threshold to re-read before 5 Jan. YugYogii: nothing to make (31 Dec 19:30 and 1 Jan 07:30 queued); first open slots IG/FB 3 Jan 07:30, YT 6 Jan 07:30: topic order decided (roti, thali, gotra last), verse checks first. 2 Jan E3 readout due. Nothing awaiting Sid's approval of a render.
