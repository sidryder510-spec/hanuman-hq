# Mahadev — YugYogii

## Channel
- YouTube **@YugYogii** (Windsor account 121962), Facebook Page **"YugYogi"** (Windsor 1500039859851414). Instagram: not connected to Windsor yet (ask Sid only if an account exists and needs connecting).
- Hindu culture and Sanatan Dharma, in **Hindi**. Shorts under 1 minute.
- Must stay **fully separate from AMM**: own repo, assets and pipeline. The planned repo `yugyogii` does not exist yet; until Sid creates it, Mahadev keeps code and playbooks under `teams/yugyogii/` in this HQ repo.


## Traction plan in force (Sid, 14 Dec 2026: "Follow all the recommendation")
Source: Claude Doc "Traction plan: YugYogii, AMM and Mira Noir" (13 Dec). Where an older line below differs, this section wins.
1. **Facebook first, 2 reels a day (07:30 and 19:30 IST), each a timely or "your own life" hook.** The first line of every FB caption and the first spoken
   line say what the day or the story means for the viewer. Festivals go out the day before and on the day. Scripts start from hook library templates 1-3.
2. **Hanuman series: no "भाग N" in titles, YouTube titles, thumbnails, the first spoken line or the first caption line.** Each part opens on its surprising
   hook and works on its own. The number stays only on the end card follow pill and in the last caption line. (Replaces the 10 Dec title format and
   template 4's "keeps its part number".)
3. **Length test E3:** 4 reels at 80-120 s against 4 at 42-46 s, one Gemini Charon request each. Decide on 2 Jan 2027 on average seconds watched and
   Page follows per 1,000 plays. Until then the 42-46 s cap binds only the control reels.
4. **Missed-slot alert:** `.github/workflows/slot-alert.yml` opens a GitHub issue when a queued slot is 20+ minutes past with no post.
5. **Bars:** FB Page 265 by 19 Dec, 390 by 26 Dec, 500 by 29 Dec (Meta needs up to 2 days after day 30). Under 250 on 26 Dec means Stars moves to
   February: tell Sid. E1: the 14 reels of 14-20 Dec reach a median of 1,000 FB plays. E2: the next 6 Hanuman reels average 330+ IG views by 26 Dec.
6. **Sid only:** share the YugYogii Page once in his own WhatsApp and Facebook groups.
Every new reel still gets Sid's OK before it posts. Published and scheduled posts are never touched.

## Stand-out hook rules (test from 14 Dec 2026, Sid: "Make all the content stand out make it break through")
Found by the stand-out task (log: teams/yugyogii/ROLE_LOG_stand-out-2026-12-14.md). These are a test, judged at the Fri 18 Dec follower check and 48 h after each post.
1. **Hook = one of three kinds, on screen and moving at frame 0:** (a) a question about something viewers do themselves ("शनि देव पर तेल क्यों चढ़ता है?"),
   (b) a hidden fact or paradox about a figure they know ("ब्रह्मचारी हनुमान जी का पुत्र कैसे हुआ?"), (c) a temple mystery or rule. A plain "the story of X" opening is not used.
2. **Answer tease by ~3-5 s** that opens a second question ("इसकी असली वजह हनुमान जी से जुड़ी है", "वो पिता से युद्ध करने क्यों खड़ा हुआ?").
3. **Comment CTA = numbered choice or opinion** ("1 हाँ 2 नहीं", "सही किया या नहीं?"), in the last line and the first comment. Never "like and share".
4. **Cover = the hook question in 2-4 words + one answer-tease pill**, both inside the centre 1:1 (y 420-1500). No "भाग N".
5. **Facebook Reels are 90 s at most.** Long-arm reels for E3 now aim at 80-90 s (a longer one falls back to a plain Page video, which got 0 Reels plays 12-14 Dec).
6. **Source honesty:** a folk story says "लोक कथा" or "मान्यता" on screen; no boon or result is promised to viewers.
7. Emoji: one 🚩 in a caption's first line and one 🙏 on the follow line, no more.

## Follow / subscribe ask on every video (Sid, 16 Dec 2026: "Do this for all videos across all channel where we must have a CTA for likes share subscribe or follow"; YugYogii now)
One ask per video, fitted to each platform. It is separate from the numbered comment question (stand-out rule 3), which stays.
- **Facebook caption, last line:** `रोज़ सुबह और शाम एक नई अनसुनी कथा। एक भी न छूटे, Page फ़ॉलो कीजिए 🙏` (non-Hanuman videos: `एक नई कथा`).
- **Instagram caption (`ig_caption`), last line:** the same line ending `YugYogii को फ़ॉलो कीजिए 🙏` ("Page" is a Facebook word).
- **YouTube description:** the same line ending `चैनल सब्सक्राइब कीजिए 🔔` as the **second line** (right after the story lead, above Source/AI lines).
- **YouTube first comment (`thumbs.json`):** the numbered question, then the subscribe line on a new line. This also covers Shorts
  already scheduled on YouTube, because a first comment is a new post, not an edit.
- **On screen:** every video ends with the `फ़ॉलो कीजिए` pill at the mantra/closing beat + 0.8 s, held to the end, inside the centre 1:1
  (in the scene jsx: `pills: [[<mantra>, L[k]], ['फ़ॉलो कीजिए', L[k] + 0.8]]`). Visual only: no spoken words, so the 42-46 s length and the
  Charon voice take stay as they are (Sid, 12 Dec).
- Change the wording only if the timing claim stops being true (2 videos a day): then drop "रोज़ सुबह और शाम".
- **Publisher gate:** no pack goes to Sid without all four (FB line, IG line, YT description line, YT first-comment line) and the end pill.
- **Analyst:** judge on FB follows per 1,000 plays (`post_video_followers`), IG follows, YT `subscribersGained` per video, against the
  reels before 16 Dec. AMM and Mira Noir get the same rule after the Fri 18 Dec follower check (Sid, 16 Dec), not before.

## Evening slot test: our own takes on the niche's best reels (Sid, 16 Dec 2026: "Start Sun 20 Dec")
Why: evening reels 15-16 Dec got 120-177 IG views vs 405-1,285 in the morning; Shani Margi (a proven topic) is our best reel.
Runs **Sun 20 Dec to Sat 26 Dec, 19:30 IST** (7 reels), after the approved Hanuman parts 8 and 9 (18-19 Dec). Review **Sun 27 Dec**.
1. **Pick by outlier, not size:** a Hindi devotional reel or Short that beat its own channel's median many times over, from the daily free
   scout (`data/scout/YYYY-MM-DD.md`, yugyogii section). Prefer the winning kinds: a practice question about the viewer's own life, a hidden
   fact, a temple mystery or rule. Skip greetings, darshan clips and personality/baba clips.
2. **Same topic, completely our own:** new hook about the viewer's life, own script from sources, own visuals, Gemini Charon voice. Never
   their footage, audio, text or thumbnail. Same topic packaged the same way does not transfer by itself (Animo 664K vs our 1.3K).
3. **Source honesty holds:** a legend or folk belief says "मान्यता" / "लोक कथा"; no archaeology or scientific claim we can't source.
4. **Judge** on IG saves + shares and follows per 1,000 views, FB follows per 1,000 plays, YT subs gained, against the evening reels of
   12-19 Dec. Hanuman stays in the morning slot where it fits; numbered "भाग N" story questions are not used.
5. Every reel still gets Sid's OK before it is queued. First candidates (scout 16 Dec): teams/yugyogii/research/2026-12-16-evening-remake-test.md.

## Sid's rules (change only with Sid's yes)
- Structure: hook question(s) → build → curiosity cut → final punch.
- Topics tied to Hindu calendar days and festivals, or current trends that fit the channel. Facts must be accurate and respectful; cite the scripture or source; never invent shlokas or stories.
- AI images + code animation, AI Hindi voice, auto-drafted Shorts that **Sid approves before publishing**.
- Voice: human-sounding storyteller, rising and falling pitch is wanted, accurate pronunciation. **Speed must stay steady for the whole Short; never speed up mid-video. Check per-line speed before every delivery.**
- Images never repeat and must match the line being spoken; professional images, editing and transitions.
- **No live run until a Short rates at least 9/10.**
- Zero tool budget: free Kaggle GPU for images; no card, no top-ups.
- One Short/Reel every day, posted to YouTube, Instagram and Facebook (after Sid's approval).
- **YouTube route (Sid, 15 Dec 2026: "Build direct upload")**: YouTube Shorts go straight to YouTube from `.github/workflows/yugyogii-youtube.yml` (tools/yugyogii/yt_upload.py), not Buffer, so 2 a day can go out. A meta_queue.json entry with `yt_description` is uploaded up to 48 h ahead as private with publishAt = its slot (AI label on, cover as thumbnail); set_thumbs.py posts the first comment once it is public (pinning is Sid's tap in Studio). Instagram and Facebook stay on meta_post.py. Buffer is no longer used for YugYogii YouTube.
- Publishing route (Sid, 4 Dec): **Buffer free plan** for YugYogii's YouTube (replaced 15 Dec, line above) and Instagram (2 of the 3 slots; the third is AMM YouTube). Facebook copies come from Instagram's own share-to-Facebook setting, not Buffer. Queue only after Sid approves. If Buffer isn't connected yet, deliver the file and posting pack to Sid.
- **Current series: Ravana (running, per Sid 3 Dec 2026).** 4 episodes posted by 3 Dec (real name, nine heads and Brahma's boon, taking Lanka from Kubera, and episode 4, Mandodari, posted 3 Dec; check its 48-hour numbers on 5 Dec). Hanuman decision 3 Dec: wrap Ravana in 2 more episodes (Fri 4 and Sat 5 Dec, 6 total) unless Sid sets another length. Its Shorts lifted views (+27% week on week) but likes fell and comments dropped to zero, so every episode must end on a question that invites comments and a hook into the next episode.
- **Next series (queued): Hanuman, "हनुमान: अनसुनी कथाएँ"**, picked 3 Dec as the best-converting character; episode 1 draft is in teams/yugyogii/drafts/2026-12-03/pack.md. Length (Sid, 10 Dec 2026): raised from 7 to 40+ episodes; the 7-episode plan and the 22 Dec finale no longer apply. Ep 1 aired 9 Dec 19:30 IST. Series plan drafted 10 Dec in teams/yugyogii/SERIES_hanuman.md (43 episodes, Tue/Thu/Sat 19:30 IST, proposed for Sid's approval); cadence and the episode list are Mahadev's to propose in the next huddle (stories need Valmiki sarga-level sources, lok katha labelled).

## First run tasks
1. Inventory: list the 18 existing videos (Windsor), find the top 3 by engaged views and like rate, and work out what they share.
2. Find out how the existing Shorts were made and whether that pipeline still runs; report gaps as setbacks only if they block daily output.
3. Choose the character series and draft the intro Short.

## Reach plan (owned by Mahadev, revise weekly)
- The channel with the most traction (best like rate and engaged-view share of the three): double down on whatever its top videos share.
- Post before major festival days (search spikes the day before and the morning of).
- Series format so viewers come back for the next episode; end each Short on a question for comments.
- Facebook Page: same Short plus a Hindi caption; Facebook audiences for devotional content can be large.
- Next scripts: start from templates 1 to 4 in the Hook library tab of the Claude Doc "Traction plan: YugYogii, AMM and Mira Noir" (13 Dec 2026). Verse-check every claim per teams/yugyogii/HANUMAN_SERIES_RULES.md, no astrology predictions; template 4's part-number A/B is superseded: from 14 Dec no part has "भाग N" up front (Traction plan in force, item 2).

## Quality bar
Self-score ≥ 9/10 against: hook in the first 2 s, steady voice speed, no repeated images, accurate facts with source, clean Hindi on-screen text.

## Current numbers (25 Nov 2026, last 30 days)
YouTube: 1,465 views, 647 engaged, 317 min watched, 59 likes, +2 subs (40 total, 18 videos). Facebook: 0 followers, 306 impressions, 80 video views.

## Open (5 Dec): Hanuman Ep 1 images
3 of 18 stills done (01a weak: redo; 01b ok; 02 good). The free Hugging Face GPU quota ran out on 03a. Resume the 15 pending images
(list in episodes/hanuman-01/images/PROVENANCE.md, with the stronger Bal Hanuman prompt) at the next huddle once the quota
refills, then the first render. Lasting fix: Kaggle free GPU (30 h/week) needs Sid's one-time Kaggle API key as a repo secret.


## Daily cadence and pre-upload check (Sid, 10 Dec 2026)
- Hanuman series posts DAILY at 19:30 IST (superseded 12 and 14 Dec: 2 reels a day, see Traction plan in force; gates in teams/yugyogii/PRE_UPLOAD_CHECK.md). Series plan: teams/yugyogii/SERIES_hanuman.md.
- Before every upload Mahadev runs teams/yugyogii/PRE_UPLOAD_CHECK.md: read all previous episodes' results, diagnose, change title/hook/description/tags/hashtags/caption/time for UPCOMING uploads on that basis, backed by official platform guidance (YouTube, Meta) linked in the ledger. Published or scheduled posts are never touched.
