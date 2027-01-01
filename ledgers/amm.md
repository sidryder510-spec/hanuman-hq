# Learning ledger — amm

Newest first. One entry per piece or per analysis. Format:
```
## YYYY-MM-DD — <piece or analysis>
Hypothesis: what we changed and why it should beat the last piece
Result (48 h / 7 d): numbers, sample size
RCA: root cause
Lesson: what we keep, drop or test next (with source link if learned from research)
```

## 2026-12-03 — Short: credit card pays even when you pay in full
Hypothesis: proven demand (385K-view breakout on the same topic) plus a number-first hook ('Pay in full? The store still paid $2.35.') beats the recent uploads.
RCA: views fell 132 -> 22 because only one Short went up after 25 Nov; AMM gets almost no views without new uploads. Sample too small to judge hooks.
Hanuman QA: label the $2.35 swipe-fee figure as a merchants' group estimate or replace it with a neutral source before rendering.
Result: pending (needs Sid's go to render).

## 2026-11-25 — Baseline (Windsor, last 30 days)
Set up by Hanuman. See teams/ file for the baseline numbers. No pieces logged yet under the Tridev system.

## 2026-12-05 — Money Math M1 (inflation) as first Short after the 9-day gap
Hypothesis: approved question hook "Did your pay keep up with prices?" + frame-0 motion + BLS +29.6% beats the 10-24% held baseline.
Judged at 7d: 40+ views, 25%+ held, 1+ comment (under 100 views is direction only).
RCA of the gap: PR #437 merged 4 Dec; batch waits on Kokoro seed run and the render go (both Sid's).
Result: pending (render not started).

## 2026-12-06 — Money Math M1-M5 status and batch 2 proposal (FSA)
Hypothesis: question hook + official number on a deadline topic (FSA, 31 Dec) beats M1's 10-24% held baseline.
Result (48 h / 7 d): M1 sent 5 Dec, M2 sent 6 Dec, M3-M5 scheduled to 9 Dec; no per-video data yet (Windsor quota). Judge M1 at 48 h (7 Dec) and 7d (12 Dec): 40+ views, 25%+ held, 1+ comment.
RCA: no returning audience, views only in a new upload's first days. Correction: 5 Dec ledger entry "render not started" is stale; batch was rendered and scheduled 4 Dec.
Lesson: read Buffer list_posts before any AMM supply claim. Supply ends 9 Dec; batch 2 needs Sid's hook approval and IRS-sourced FSA figures.

## 2026-12-07 — M6 (FSA) build step; Instagram login expired
Hypothesis: deadline question hook + IRS carryover number beats M1's 10-24% held baseline. Judge at 7d after publish: 40+ views, 25%+ held, 1+ comment (under 100 views = direction only).
Result: M1 48 h readout MISSING (Windsor YouTube quota used up until 13:30 IST); re-check after that. YouTube 7d 10 views vs 121 (mostly predates M1).
RCA: no returning audience. New fact: Instagram (@americanmoneymechanics) authorisation expired; Buffer M3 failed, FavStash reauth required.
Lesson: check Buffer post status each morning; an expired channel fails silently until the post is due. Hook screen text must equal the spoken words (Sid rule); numbers not spoken are a variant Sid must approve.

## 2026-12-08 — M6 (FSA) plan; M4 live, Instagram auth restored in Buffer
Hypothesis: question hook "Can $680 of your FSA vanish on December 31st?" (fallback without the number if Kokoro spoken time is over 2.5 s) beats M1's 10-24% held baseline. Judge 7d after publish: 40+ views, 25%+ held, 1+ comment (under 100 views = direction only).
Result (48 h / 7 d): channel 7d 127 views vs 85, +1 sub; per-video M1-M4 still missing (Windsor quota, re-pull after 13:30 IST).
RCA: no returning audience; measurement gap, not a hook verdict.
Lesson: latest.md is the figure of record; Buffer shows M1-M4 sent on both platforms, supply ends 9 Dec. Hook wording, bundle hash and render go are Sid's and not yet given.

## 2026-12-09 — M6 (FSA); M5 live, supply out
Hypothesis: question hook "Can $680 of your FSA vanish on December 31st?" (fallback without the number if Kokoro spoken time is over 2.5 s) with a conditional payoff beats M1's 10-24% held baseline. Judge 7d after publish: 40+ views, 25%+ held, 1+ comment (under 100 views = direction only).
Result (48 h / 7 d): channel 7d 185 views vs 57, +1 sub; IG 145 vs 15 views; per-video M1-M5 still missing.
RCA: five uploads in five days, no returning audience, no banked batch (bundle, hash and render go wait on Sid).
Lesson: "vanish" hooks need a conditional payoff and no forfeiture titles; Rev. Proc. 2025-32 s4.15 gives up to $680 carryover if the plan allows, plan year unconfirmed. Hook wording approved, hash and render go are Sid's.

## 2026-12-10 — M6 (FSA); supply still out
Hypothesis: question hook "Can $680 of your FSA vanish on December 31st?" with a conditional IRS payoff beats M1's 10-24% held. Judge 7d after publish: 40+ views, 25%+ held, 1+ comment (under 100 views = direction only).
Result (48 h / 7 d): channel 7d 273 views vs 33, +1 sub (4 total); IG 150 vs 0; per-video M1-M5 still missing.
RCA: one gated approval chain (script, hash, render go), no banked batch; with 4 subs views follow uploads.
Lesson: two M6 script drafts exist (6 Dec v2 approved, 9 Dec newer): Sid picks one. Unsourced claims (year-end deadline, grace period) need an IRS source before the claims ledger. Slot realistic 11 Dec.

## 2026-12-10 (update from Sid, live)
Sid approved the M6 (FSA) script. His message did not say whether it is the 6 Dec v2 or the 9 Dec draft; treat the approval as for the current M6 script and confirm the version in the AMM repo before the build. Bundle hash and render go are still Sid's.

## 2026-12-11 — M6 (FSA); build not started
Hypothesis: question hook "Can $680 of your FSA vanish on December 31st?" with conditional IRS payoff holds >25% (M1-M4 held 40-64% on 44-137 views, direction only). Judge 7d after publish: 40+ views, 25%+ held, 1+ comment.
Result (48 h / 7 d): channel 7d 355 views vs 27, +1 sub; IG 150 vs 0 views, reach 130 vs 0; M5 per-video missing.
RCA: views follow uploads; 4 subs; no banked batch, one gated approval chain.
Lesson: no M6 files exist in the AMM repo; bank 3 scripts behind M6; fallback hooks must use already-approved wording; "December 31st" only fits calendar-year plans.

## 2026-12-12 — Brahma
Hypothesis: banking 3-4 rendered Shorts ahead of time keeps 7d views above 400 (judge: 40+ views, 25%+ held, 1+ comment per video; n under 100 = direction only).
RCA: reach follows uploads only (4 subs); supply gated by one chain. M6 FSA already uploaded and scheduled 12 Dec 06:00 IST (AMM repo state), earlier "render go pending" lines were stale.
Lesson: read the AMM repo PROJECT_STATE before reporting AMM status.

## 2026-12-14 — Brahma
Hypothesis: M11 (2027 401(k) limit, 21 Dec) with a question hook spoken and the contradiction (401(k) up $1,000, IRA flat $7,500) on screen from frame 0 holds 35%+. Judge 7 d after publish; under 100 views = direction only. Figures verified on IRS IR-2026-136. Needs Sid's script and hook-wording OK; not scheduled.

## 2026-12-27 — Hanuman/Brahma
HYPOTHESIS: G1 (mm-g1-one-day, live 30 Dec 06:00 IST) keeps 30%+ past the opening with the hook on screen from frame 0; judge at 48 h (1 Jan). Under 100 views = direction only. Bar for the five-Short test: one Short at 1,000 views and 30% stayed, verdict 17 Jan.
NOTE: M10 stayed 9% (92 of 969) despite 87% viewed: the opening, not the body, is the loss. AMM IG numbers missing (FavStash has no AMM IG).

## 2026-12-28 — Brahma
HYPOTHESIS: G1 keeps 30%+ past the opening (judge 1 Jan at 48 h; under 100 views = direction only). G2-G5 (stated-surprise openings) scheduled 1-7 Jan 06:00 IST. Bar for the test is YouTube-only (AMM IG unreadable). Verdict 17 Jan.
NOTE: 7d views 23 vs 1,279 is provisional (YouTube lag). Check Buffer/YouTube read-back for all five before 30 Dec 06:00 IST.

2026-12-29 BRAHMA: YT 7d 10 views vs 1,267; IG (Buffer 22-29 Dec) 3 posts, 50 views, 3.0 s avg watch, 0 follows. Hypothesis unchanged: G1 keeps 30%+ past the opening (judge 1 Jan, <100 views = direction only). IG read route: Buffer get_aggregated_post_metrics. No stop verdict before 17 Jan.

## 2027-01-01 — Brahma
G1 read (Buffer): YT 108 views at about 33 h, IG 57 views at 6.45 s of 34 s. Correction: the 971-view gift-tax line in analytics is the 19 Dec Short, not G1. Bar unread (stayed % missing).
HYPOTHESIS 2027-01-01: G1 YT stays 30%+ past the opening; judge on the 2 Jan pull (missing = re-check). Secondary: G2 stay% beats G1, judge 3 Jan at 100+ views.
G4 1099-K threshold ($20,000 and 200 transactions) matches the IRS FAQ page updated 17 Nov 2026; no change.
