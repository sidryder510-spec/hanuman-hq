# AMM and Mira: schedule what is made, then pause (14-15 Dec 2026)

Sid's words: "U r right first let's focus on yugyogii" (14 Dec 17:40Z); "Amm schedule all that is made till now and then pause and socwith mira" (14 Dec 18:59Z).

## Role log
- **Brahma (AMM) producer check:** every finished AMM YouTube video is already uploaded and scheduled: $10,000 (15 Dec), deposit (16 Dec),
  M8 + L1 (17 Dec), M9 (18 Dec), M10 + L2 (19 Dec), M7 (20 Dec). Nothing finished is left off YouTube. Batch 3 and M11 are not built.
  2026-11-28 owner hold on ns2 D/E/F stays (not proposed).
- **Brahma distribution check:** 9 finished Shorts never went to the AMM Instagram mirror (last IG post 9 Dec): M6, car who-picks-rate,
  car rollover, $10,000, deposit, M7-M10. Proposed to Sid as one a day, 15-23 Dec; waits on his yes. No Facebook (AMM rule).
- **Vishnu (Mira) check:** the 3 week-of-16-Dec reels are scheduled in Metricool (Sid moved them to 15, 17, 19 Dec 2 PM IST). Nothing else is finished
  (13 Dec Navigli reel never got images; Kaggle face test made nothing postable).
- **Hanuman QA:** pause recorded in STATE.md and both team files; scheduled items untouched.

## 15 Dec: AMM Instagram mirror scheduled (Sid: "Post all 9")
- **Brahma publisher:** 9 reels scheduled in Buffer on AMM Instagram, one a day 16-24 Dec at 06:00 IST, kit captions + 3 hashtags, AI label on,
  shared to feed, no Facebook. Order: $10,000, deposit, M8, M9, M10, M7, M6, car who-picks-rate, car rollover.
- **Brahma editor:** Google Drive takes about 7 MB per file through the connector, so each video was re-encoded to about 6.5 MB for the hand-off
  (SSIM 0.99 against the cover-safe master). Buffer kept its own copy; Drive copies trashed.
- **Hanuman QA:** Buffer refused first comments (paid feature). Comment texts are kept outside this repo; each goes on its reel after it is live,
  per Sid's first-comment rule.

## 15 Dec: AMM Instagram first comments automated (Sid: "Add the key", "Merge")
- Brahma publisher: Buffer free plan refuses first comments; built AMM PR #457 (instagram-comments.yml, 00:45 and 03:15 UTC, Instagram's own API, kit pinned_comment only, one per reel, AMM account only). Merged 15 Dec on Sid's yes after review fixes; CI green on the merged head.
- Hanuman QA: comment text checked against each kit (9 of 9 match). Job says NOT READY until Sid adds secret AMM_IG_TOKEN; first live reel Dec 16 06:00 IST.
