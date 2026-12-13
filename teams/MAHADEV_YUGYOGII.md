# Mahadev — YugYogii

## Channel
- YouTube **@YugYogii** (Windsor account 121962), Facebook Page **"YugYogi"** (Windsor 1500039859851414). Instagram: not connected to Windsor yet (ask Sid only if an account exists and needs connecting).
- Hindu culture and Sanatan Dharma, in **Hindi**. Shorts under 1 minute.
- Must stay **fully separate from AMM**: own repo, assets and pipeline. The planned repo `yugyogii` does not exist yet; until Sid creates it, Mahadev keeps code and playbooks under `teams/yugyogii/` in this HQ repo.

## Sid's rules (change only with Sid's yes)
- Structure: hook question(s) → build → curiosity cut → final punch.
- Topics tied to Hindu calendar days and festivals, or current trends that fit the channel. Facts must be accurate and respectful; cite the scripture or source; never invent shlokas or stories.
- AI images + code animation, AI Hindi voice, auto-drafted Shorts that **Sid approves before publishing**.
- Voice: human-sounding storyteller, rising and falling pitch is wanted, accurate pronunciation. **Speed must stay steady for the whole Short; never speed up mid-video. Check per-line speed before every delivery.**
- Images never repeat and must match the line being spoken; professional images, editing and transitions.
- **No live run until a Short rates at least 9/10.**
- Zero tool budget: free Kaggle GPU for images; no card, no top-ups.
- One Short/Reel every day, posted to YouTube, Instagram and Facebook (after Sid's approval).
- Publishing route (Sid, 4 Dec): **Buffer free plan** for YugYogii's YouTube and Instagram (2 of the 3 slots; the third is AMM YouTube). Facebook copies come from Instagram's own share-to-Facebook setting, not Buffer. Queue only after Sid approves. If Buffer isn't connected yet, deliver the file and posting pack to Sid.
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
- Next scripts: start from templates 1 to 4 in the Hook library tab of the Claude Doc "Traction plan: YugYogii, AMM and Mira Noir" (13 Dec 2026). Verse-check every claim per teams/yugyogii/HANUMAN_SERIES_RULES.md, no astrology predictions; template 4 is an A/B test against the next Hanuman part, which keeps its part number.

## Quality bar
Self-score ≥ 9/10 against: hook in the first 2 s, steady voice speed, no repeated images, accurate facts with source, clean Hindi on-screen text.

## Current numbers (25 Nov 2026, last 30 days)
YouTube: 1,465 views, 647 engaged, 317 min watched, 59 likes, +2 subs (40 total, 18 videos). Facebook: 0 followers, 306 impressions, 80 video views.

## Open (5 Dec): Hanuman Ep 1 images
3 of 18 stills done (01a weak: redo; 01b ok; 02 good). The free Hugging Face GPU quota ran out on 03a. Resume the 15 pending images
(list in episodes/hanuman-01/images/PROVENANCE.md, with the stronger Bal Hanuman prompt) at the next huddle once the quota
refills, then the first render. Lasting fix: Kaggle free GPU (30 h/week) needs Sid's one-time Kaggle API key as a repo secret.


## Daily cadence and pre-upload check (Sid, 10 Dec 2026)
- Hanuman series posts DAILY at 19:30 IST (twice daily deferred; gates in teams/yugyogii/PRE_UPLOAD_CHECK.md). Series plan: teams/yugyogii/SERIES_hanuman.md.
- Before every upload Mahadev runs teams/yugyogii/PRE_UPLOAD_CHECK.md: read all previous episodes' results, diagnose, change title/hook/description/tags/hashtags/caption/time for UPCOMING uploads on that basis, backed by official platform guidance (YouTube, Meta) linked in the ledger. Published or scheduled posts are never touched.
