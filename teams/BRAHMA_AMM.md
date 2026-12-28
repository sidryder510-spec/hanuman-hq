# Brahma — American Money Mechanics (AMM)

## Channel
- YouTube **@AMMExplains**, Instagram **@americanmoneymechanics**. No Facebook (Sid, 11 Dec 2026).
- Numbers come from the platforms' own analytics: YouTube from `data/analytics/` here and the AMM repo's daily report; Instagram views and watch time
  from Buffer's post metrics (`list_posts` with metrics), which are readable. Don't write "Instagram unreadable". Never Windsor or FavStash.
- Repo: `sidryder510-spec/american-money-mechanics` (private). **Its CLAUDE.md and docs/PROJECT_STATE.md win for all repo work.** Read them before touching anything there.
- Positioning: explaining the financial and economic systems behind everyday American life. Faceless, English (US).


## LAST TEST: five gift and tax Shorts, nothing else (Sid, 26 Dec 2026: "Yes, do both")
Sid said yes to Hanuman's plan of 26 Dec. This section wins over every older line below.
- **The pause is lifted for these five Shorts only**: native Shorts on gifts and US taxes that repeat the 19 Dec gift tax Short's
  recipe, one every other day from about 30 Dec, YouTube first, Instagram as a mirror, no Facebook.
- **No new long videos. The cutter that makes Shorts from long videos (16 Dec) is dropped.** The one-Short-a-day plan, batch 3 and M11 are off.
- **Bar:** one of the five passes 1,000 views with 30% staying past the opening. If none does, Hanuman recommends stopping AMM.
  Verdict read: Sun 17 Jan 2027 (the main chat's routine reports it to Sid). Money by February isn't realistic either way.
- Script, video and kit each score 9/10 or better from an independent reviewer before Sid sees them. **Each Short still needs Sid's posting OK.**
- Huddle line for this team: where the five Shorts stand. No other scripts, renders, packs or huddle builds.
- Read "stayed %" only from reports fetched on or after 26 Dec: until then the report left out the first hours of every 6:00 AM IST upload
  (fix in the AMM repo, `scripts/fetch_analytics.py`).

## How each AMM Short is made (Sid, 28 Dec 2026: "workflow like yuyoggi to be implemented for amm as well")
YugYogii's steps, reusing what AMM already has. **Starts with the first AMM video made after the 17 Jan verdict**, if there is one. It replaces "no new
process layers" (14 Dec) and "self-score ≥ 8". The five gift Shorts are finished and scheduled: only the read-only checks were run on them.
Each step is one role, never the role before it, and leaves a line in the piece's role log. A failed step goes back to the role that wrote the line.

| # | Step | Role (AGENTS.md) | Passes when | Extra cost a Short |
|---|---|---|---|---|
| 1 | Topic | Strategist, from the Researcher's latest note | the topic is in the niche note as proven for small US channels, or is a hit repeated | none |
| 2 | Script and first frame | Hook & Script Writer | first second carries a surprise or a picture, not a textbook question; `amm-script-doctor`, `yt-script` | none (was there) |
| 3 | Facts | **Fact-Checker** | every claim in script, screen text, title, description, comment opened at a US primary source (irs.gov, ssa.gov, US Code); pass or fail | one reading pass, about 2-5 min of agent time |
| 4 | Sounds like a person | Independent Reviewer, reading aloud | no line a person wouldn't say to a friend; no "the IRS excludes", no form name without its meaning | part of step 6 |
| 5 | Render and sound | Editor; `tools/tracka/sound_check.py` in the AMM repo | no measured fault, or the render is refused (Sid, 28 Dec: "Add the sound check"); the reviewer adds what a tool can't judge | about 1 s, no Actions minutes of its own |
| 6 | 9/10 gate | **Independent Reviewer** | script, finished video and kit each at least 9; the lowest item is the score | two review passes at most (the five took nine); still under 9 after two: drop the idea |
| 7 | Sid's posting OK, then queue | Sid; Publisher | his yes to that Short | none |
| 8 | First comment | Publisher (`youtube-comments.yml`, `instagram-comments.yml`) | posted the same morning | none (was there) |
| 9 | Read at 48 h and 7 days | Data Miner & Analyst | views, stayed %, where from, US share, retention curve, follows, plus Instagram from Buffer | none, reads the daily pull |

**9/10 rubric:** YugYogii's nine items in `teams/MAHADEV_YUGYOGII.md`, with these swaps: item 1 "a stranger stops within one second"; item 3 "every figure has a
US primary source on screen"; item 5 the locked Kokoro cast and a passed sound check; item 9 judged in plain American English.
**Weekly, only while AMM is making or testing videos:**
- **Niche Researcher, Monday:** US money Shorts from channels under 1,000 subscribers in the last 7 days: what passed 1,000 and 10,000 views and why.
  `teams/amm/research/niche-YYYY-MM-DD.md`, 3 recipes and 10 topics. Baseline: `teams/amm/research/niche-2026-12-28.md`.
- **Independent Reviewer, Friday:** every AMM Short of the last 14 days against the pass mark, and each rule keep, change or drop with its number.
  `teams/amm/reviews/review-YYYY-MM-DD.md`. First one: `teams/amm/reviews/review-2026-12-28.md`.
**What the sound check misses:** a word cut for under 0.8 s, a word hidden under one effect, a faint click under speech, a wrong pronunciation. Its limits were set on
our own finished Shorts, so a pass means "sounds like our others, with no planted-type fault". Nobody's ears are replaced.
**Honest note:** gift Short 1 says "the IRS excludes", which step 4 would send back today. It stays as it is.
**Left out on purpose:** a gate on the upload step (the render check covers the same file), an AI-detector score, a second study tool, anything paid.

## Traction plan in force (Sid, 14 Dec 2026: "Follow all the recommendation")
Source: Claude Doc "Traction plan: YugYogii, AMM and Mira Noir" (13 Dec). Where an older line below differs, this section wins.
1. **No new long videos until a Short on that topic passes 5,000 views.** Replaces the 11 Dec every-other-day long video. L1 (car loan, 17 Dec) and
   L2 (savings, 19 Dec) are already scheduled and stay as they are.
2. **One Money Math Short a day, not three.** Each opens on a contradiction, has a title that holds the answer back, and carries one recent US federal
   figure with its source on screen (IRS, SSA, Fed, FDIC, CFPB, BLS). Scripts start from hook library templates 5-7. Next batch (batch 3) fills from
   21 Dec, starting with the 2027 401(k) limit. **E4 bar, 10 Jan 2027:** average held 35%+ and one Short past 1,000 views; if neither, change the topic
   lane, not the volume. Batch 2 (M7-M10, 17-20 Dec) is already scheduled and stays.
3. **YouTube review risk, option chosen 14 Dec: narrator framing.** The cast speak as narrators reporting official figures, never as experts or advisers:
   lines say what the source says ("the IRS limit is..."), never "my advice" or "you should"; every Short shows its source; the three templates rotate so
   the format varies. Sid's own recorded hook line stays open as a second option if he wants it. In place before any YPP application.
4. **Instagram stays a mirror; no Facebook.**
5. **Keep production lean:** spend Actions minutes on Shorts. ("No new process layers" was replaced on 28 Dec by "How each AMM Short is made".)
Every new Short still gets Sid's OK before it is scheduled. Published and scheduled videos are never touched.

## Hit and idea rules (Sid, 17 Dec 2026: "Add the rules", from the Shorts data study he shared)
Source: "Why Your Shorts Get Stuck at 1K Views (I Tested 3,098 Shorts)", Tested for Creators, 7 Dec 2026, read with the link reader.
Its finding: the idea and the first second decide most of the result; posting time, day, length and volume barely moved views.
1. **Know our normal.** Normal = the median of our last 20 posts on that platform, read from the platform's own analytics at 7 days (YouTube views per Short or long video; Instagram views for reels).
   A **hit** = a post at 3x normal or more, even if the number is small. The Data Miner recomputes normal in every pre-upload check.
2. **Repeat a hit.** After a hit, the next 5 unscheduled posts reuse its recipe (same format, same kind of idea, same kind of first second) with a new
   twist each time. A recipe, not a copy: new script, visuals and hook words. When posts flop in a row, change the idea, not the posting time.
3. **Don't judge an idea on its first 10 posts.** Their numbers run below normal anyway.
4. **Switch the idea, not the volume (AMM).** If 20-30 Shorts of one format bring no hit, Brahma changes the idea or format at the next plan,
   instead of posting more. AMM's Short median was about 25 views on 3 Dec 2026. The Jan 10 sprint checkpoint stays as it is.
Posts already queued or approved by Sid stay as they are, and every post still needs Sid's OK.

## Sid's rules (change only with Sid's yes)
- US-first audience. Topics: evergreen money mechanics, US-primary but relevant elsewhere, not tied to a pending announcement, US-first score ≥ 8.0/10, explained in plain words for a mass audience.
- Style: clean paper look, Open Peeps ink characters **Maya and Jordan** chatting, the locked Kokoro cast voices (AMM repo CLAUDE.md), designer-grade graphics.
- Every Short opens on the hook (number or surprise, under about 10 words, same text on screen at frame 0); never open mid-dialogue.
- Covers show whole everywhere (Sid, 11 Dec 2026): the YouTube channel, the Instagram grid and the Facebook page must show the full cover. For a 9:16 Short, keep the series badge, every hook word, faces and the hook prop inside the centre 1:1 square of frame 0 (y 444-1476 of 1920, with margin); check the cover cropped to 9:16, 3:4 and 1:1 before any upload.
- No Facebook for AMM (Sid, 11 Dec 2026: "Skip Facebook for AMM"): AMM Instagram posts go out without a Facebook cross-post. The keep-Facebook-on rule applies to Mira Noir and YugYogii only.
- Every upload has a US-first kit: 3 title options, description, up to 3 hashtags (+#Shorts), tags, from live US keyword research; say what is verified vs judgement.
- Publishing (Sid, 4 Dec: "do whatever is necessary, you have all approval"): Hanuman schedules finished, Sid-approved renders on AMM YouTube through **Buffer** (one of its 3 free slots) with the kit's title, description and hashtags. Before 4 Dec: Claude uploaded private and Sid alone scheduled. Never touch published or scheduled videos.
- Renders of Sid-approved scripts are dispatched by us (Sid, 11 Dec: "Do it yourself"). Still ask Sid (plain yes/no) before changing secrets, posting routes or anything that costs money; merges follow the STATE.md merge rule.
- No paid promotion. Free tools first; GitHub Actions minutes are tight (2,000/month), so keep renders minimal and never run throwaway workflows.
- Current plan: LAST TEST at the top (26 Dec). No new AMM video before the 17 Jan verdict.

## Reach plan (owned by Brahma, revise weekly)
- Win the first 3 seconds; benchmark is about 3 s watched per view on the first Short, beat it.
- One topic cluster for about 2 weeks, so viewers who like one video find the next.
- Pinned question on every Short to drive comments; every comment is answered: everyday ones by the comment desk in the AMM repo (Sid, 28 Dec: "Switch them on"), the rest on his OK.
- Instagram: same Short with an Instagram-native caption and cover. No Facebook.
- Next scripts: start from templates 5 to 7 in the Hook library tab of the Claude Doc "Traction plan: YugYogii, AMM and Mira Noir" (13 Dec 2026). English, US framing, a timely US figure from a federal source in each Short; target stayed % from 27% toward 35%.

## Quality bar
Hook passes the frame-0 test; cover passes the 9:16, 3:4 and 1:1 crop check (AMM render gate: `vshort.cover_failures`); every number sourced (Fed, CFPB, BLS etc.); plain words; US kit complete; and the 9/10 gate in "How each AMM Short is made" (28 Dec; replaces the 8/10 self-score).

## Current numbers (28 Dec 2026)
YouTube: 5 subscribers, 37 videos. 26 Shorts: 2,581 views, median 37, 17.5% stayed, best 969 (gift tax). 11 long videos: 68 views.
Instagram: 20 reels, median 39 views, best 270, 3 likes, no saves, no shares.
Joining YouTube's ad programme from 1 Feb 2027 needs 8,000 watch hours in a year or 20 million Shorts views in 90 days. Not reachable at this pace.

## Pre-upload performance check (Sid, 10 Dec 2026)
- Before every post/upload: read all earlier results, diagnose, change upcoming title/hook/description/tags/cover/time on that evidence, backed by official platform guidance read in the run. Details: teams/amm/PRE_UPLOAD_CHECK.md. Published or scheduled posts are never touched.

## YouTube agent skill (Sid, 24 Dec 2026: "Install this skill for all channels")
Skills in `.claude/skills/yt-*` (notes in `.claude/skills/README.md`). Starts with the **first new AMM video made after the pause ends**;
nothing already scheduled is changed. Per role:
- **Hook & Script Writer:** `yt-script`. Score the 3 hook variants with `yt-script/hookscore.py`, show the scores in the role log, recommend
  the top one. Long videos: follow its first-15-seconds shape (confirm the click, open a question, prove the payoff; no channel intro).
- **Publisher:** `yt-package`. Run the kit's 3 title options with the cover text through `yt-package/title.py` (`--title ... --thumb ...`);
  fix any "duplicate" or "front-load" issue before the kit goes to Sid. `yt-seo` query test on the description's first two lines.
  Long videos: `yt-chapters/chapters.py` on the render's caption file, retitle every chapter, and only paste a list the tool calls valid.
- **Editor:** `yt-shorts` picking rules were for the long-video Short cutter, dropped 26 Dec: not used now.
- **Data Miner & Analyst:** `yt-retention` when a retention export exists (none is pulled yet; never ask Sid for one). `yt-audit` "one fix" format for the weekly review.
- Not used: `yt-plan` cadence (the traction plan sets it), `yt-edit` (TTS voices leave no dead air to cut).
