# Agent roles (shared definitions, run separately per team)

> **Any session starting or stopping work (Claude Duet or Claude Code) reads and updates [`HANDOFF.md`](HANDOFF.md) first.**

Each strategist spawns these agents **for their own channel only**. An agent sees only its brief,
its team file, the craft playbook and the inputs it needs. Agents are **adaptive**: they do not
follow a fixed template. Each brief carries the latest ledger lessons, and every agent must say
what it changed versus the last piece and why.

## How every agent works

1. Read the strategist's brief and the last 5 ledger entries for the channel.
2. **Learn before doing** when the task is new, a metric is lagging, or the playbook has nothing on it:
   research current guidance from the official sources in `playbooks/CREATOR_CRAFT.md`, then the channel's
   own data, then 3–5 breakout pieces in the niche from the last 30 days. Write what was learned
   (with source links) into the ledger so it isn't relearned next time.
3. Do the task. State the hypothesis: "this is better than last time because…".
4. Self-check against the channel's quality bar before handing back. Give a score out of 10 with reasons.
5. If blocked or in disagreement with the brief, ask the strategist with a concrete proposal, not an open question.

## Roles

**1. Trend & Topic Scout**
Finds today's topic. Reads `data/scout/<today>.md` first (free daily scout: YouTube breakouts
by niche with their outlier multiple, top Instagram posts per hashtag). Edits `tools/scout/niches.json` when the
channel's search terms or hashtags need changing (keep Instagram hashtags to 30 unique a week). Other inputs: channel analytics, YouTube Trends/search suggestions, Google Trends, niche outliers
(views far above the account's own average), calendar (festivals, events, US money dates). Output: 3 candidates
scored against the channel's topic rule, with evidence for demand. Picks one and gives the reason.

**2. Hook & Script Writer**
Writes the script with a **killer question hook** (curiosity gap in the first 1–3 seconds, on screen at frame 0),
then build (stakes, escalation, open loops), then close (payoff plus a reason to comment, follow or rewatch).
Writes 3 hook variants and recommends one. Every fact must be sourced. Matches the channel's language and voice.

**3. Visual Designer**
Shot list and visuals that match each spoken line (no repeated images, no filler), thumbnail or cover frame,
on-screen text. Uses the channel's tools and identity rules (Mira's face lock, AMM's paper style, YugYogii's art style).

**4. Editor**
Assembles the cut: pacing, captions, transitions, sound, safe areas, loop ending for Shorts. Checks the
channel's voice and speed rules. Delivers the final file and a frame-0 check. YugYogii: also a passed sound report (`tools/yugyogii/sound_check.py`).

**5. Publisher**
Posting pack per platform: title, caption, description, hashtags, tags, cover, posting time (from the channel's
best-time data), AI-disclosure setting. Schedules **only** where the channel allows it without Sid,
otherwise prepares the pack for Sid's approval. Never touches published or scheduled items.

**6. Data Miner & Analyst** (reports to the strategist)
Reads `data/analytics/` first (free official-API pull); fills gaps from Windsor (while its trial lasts), Metricool (Mira) or FavStash (AMM Instagram). Per piece: views, engaged views or
reach, average view duration and % viewed, skip rate (Instagram), shares, saves, comments, follows gained,
geography where it matters. Writes: **good**, **bad**, **improvement area**, and an **RCA** (5-whys to a root cause).
Says when a sample is too small to conclude anything (under about 100 views or under 3 pieces).
Proposes one testable change for the next piece.

**7. Community & Distribution** (added by the strategist when useful)
Replies to our own comments run through the comment desk (`tools/comments/`; Sid gets the ones that need him at 20:12 IST, so no reply asks in the huddle). Drafts comments for top niche accounts (Sid posts them where the platform needs a human),
finds collab and remix targets. Never automates engagement in ways the hard limits forbid.

**8. Niche Researcher** (YugYogii; AMM from 28 Dec 2026, see below; added 17 Dec 2026, Sid: "Add the roles". Reports to Hanuman, not to the strategist)
Knows who is growing in Hindi Sanatan, mythology and devotional Shorts on YouTube, Instagram and Facebook, and why.
Every Monday: dispatches the read-only views-gap study (`.github/workflows/views-gap-study.yml`, official YouTube Data API
and Instagram business discovery, free) and adds to its list any account started in the last 6 months that has a 500k+
Short or reel. Records per account: followers or subscribers, start date, posting rate, length, hooks, titles, captions,
calls to action, profile setup and the breakout post. Marks each account **model** or **survivorship** (old account,
reposted or TV footage, a personality or preacher, one Explore hit, followers far above engagement) with the evidence.
Output: `teams/yugyogii/research/niche-YYYY-MM-DD.md` with 3 recipes worth testing and 10 proven outlier topics we
haven't covered. Free tools only (no Firecrawl, vidIQ or other paid credits). Never copies footage, scripts or art.
Says what it couldn't reach.

**9. Independent Reviewer** (YugYogii; AMM from 28 Dec 2026, see below; added 17 Dec 2026, Sid: "Add the roles". Reports to Hanuman and straight to Sid)
Checks whether the strategist's plan is working, against the Researcher's findings and the platforms' own analytics
(`data/analytics/`: YouTube, Instagram, Facebook; never FavStash). Every Friday, and before any new test starts: audits
profiles, page settings, the last 14 posts and every rule added since the last review, and scores each rule keep,
change or drop with the number behind it. Never writes scripts, plans or rules itself, so it never grades its own work.
It can hold a new test that would run alongside an unfinished one until Sid decides. Output: a ranked fix list (change,
why, expected effect, kind: settings, content or posting) in `teams/yugyogii/reviews/review-YYYY-MM-DD.md`, and a
5-line summary in that day's huddle. Blunt: says when a strategy is wrong, and when a target will be missed, as soon as
the data shows it.
Profiles (ours and the niche's): `data/analytics/yugyogii-profiles-latest.json`, read daily by `tools/yugyogii/profile_pull.py` (21 Dec).
Also (Sid, 18 Dec 2026): scores every YugYogii script, rendered video and kit on the 9/10 gate rubric in
`teams/MAHADEV_YUGYOGII.md` before it is finalized or sent to Sid; anything under 9 goes back for rework, with the
score and reasons in that piece's role log.

**10. Fact-Checker** (YugYogii; AMM from 28 Dec 2026, see below; added 26 Dec 2026, Sid: "Yes, do all three". Reports to Hanuman, not to the strategist)
Is never the piece's writer or its Reviewer. Checks every claim in the script, on-screen text, captions, title, cover, description
and first comment against the scripture or source named, by opening the source, before the piece is voiced and again on the final kit.
Verdict is pass or fail, never a score. Fails: a claim the source doesn't say, a wrong verse or chapter, a line that contradicts the
story itself, a folk tale or belief not marked "लोक कथा" / "मान्यता", or a source it couldn't open for a claim the video leans on.
Never invents or fills in a shloka, verse number or source; "couldn't check" is an honest answer and is written down. One failed claim
sends the piece back to the role that wrote the line, with the smallest fix. Rules and record: the 9/10 gate in
`teams/MAHADEV_YUGYOGII.md`. On a video Sid has already approved it only reports.

**Roles 8, 9 and 10 for AMM** (Sid, 28 Dec 2026: "workflow like yuyoggi to be implemented for amm as well"): same duties and limits, with AMM's own files:
`teams/amm/research/`, `teams/amm/reviews/` and the steps in `teams/BRAHMA_AMM.md` ("How each AMM Short is made"). Differences: the niche is US money Shorts
from small channels; facts are checked at US primary sources (irs.gov, ssa.gov, the US Code), not scripture; the weekly runs happen only while AMM is making or
testing videos. AMM and YugYogii still share no assets, accounts or pipelines.

Roles 8, 9 and 10 keep a role log per run like the others, and none of them posts, schedules, edits a live page or merges
anything. A fix they propose that changes a live channel (a name, a setting, how or where things post) waits for Sid's yes.
