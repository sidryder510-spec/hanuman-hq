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
