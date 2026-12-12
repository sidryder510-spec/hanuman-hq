# AMM daily per-video report — Brahma role log, 12 Dec 2026

Sid's go: "Build the AMM report" (12 Dec 12:57 IST), answering the suggestion to build for AMM the same daily per-video report YugYogii has, from the AMM repo's own YouTube access.
Each role ran its own leg per AGENTS.md and teams/BRAHMA_AMM.md. Nothing rendered, uploaded, posted or queued. No workflow, schedule, secret or scope changed.

**1. Scout.** No topic work. Input: the revamp finding (11 Dec) that long videos get under 100 impressions each and Shorts hold about 20% against the 30% line. Score: n/a.

**2. Hook & Script Writer.** No script changed. The pre-render checklist (AMM `docs/ANALYTICS_LEARNINGS.md`) now points every script at the report's "What to change next", checkpoints and lessons sections. Score 9/10.

**3. Visual Designer.** No change. Score: n/a.

**4. Editor.** No change. Score: n/a.

**5. Publisher.** No change to Buffer, the YouTube upload step or any slot. Two new mapping files to keep up per upload: `docs/channel/video_labels.json` and `docs/channel/video_kits.json` (video id -> tracka bundle). Score 9/10.

**6. Data Miner & Analyst (owner of this change).** Extended the existing daily fetcher (`scripts/fetch_analytics.py`, AMM PR #453) instead of a new job:
   - Checkpoints: each video's first 2 and first 7 days only, read 3 days after the window ends because YouTube lags 2-3 days. Rejected the simpler "lifetime numbers on day 2": a dry run on the stored history showed 0 views for every Money Math Short at 48 h.
   - Verdicts: Shorts held % against 30% / 20% / 16%; long videos impressions against 100 and % viewed against 30%.
   - Lessons check: each kit's `lessons_applied`, what is new or dropped against the previous video of the same type, the score change, and a caution under 100 views.
   - "What to change next" now sits in latest.md, not only Telegram, plus a long-video reach rule.
   - Tests: 7 new, full suite 1,163 pass. Instagram stays a manual FavStash read (no AMM Meta token in the job; free plan shows 7 days).
   First live run (12 Dec, AMM run 48949068734, success): checkpoints.json written for 25 videos.
   - Money Math at 48 h: M2 35%, M4 32%, M3 31% held (at the 30% line); M5 26%, M1 21%. Views 43-132 each.
   - Question-opening Shorts B and V8 ($10,000) held 35% and 41% at 7 days. Car Short (72-month) 15% on 532 views.
   - Every long video got 0-38 impressions in its first week (V1-V8): a being-shown problem, not a watching one.
   - Lessons check: M1-M5 kits list the same 13 lessons (M3 adds C14), so held moved 21-35% with no lesson change. The lists can't explain the spread yet.
   Score 9/10.

**7. Community & Distribution.** No change. Instagram Reels (FavStash, last 7 days): 4-71 views each, 50-86% skip, no likes, saves, shares or comments. Score: n/a.

**Overall QA: 8.5/10.** The lessons check can only compare lesson lists; the Money Math kits share nearly the same list, so it shows little until a video changes one lesson at a time.
