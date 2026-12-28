# 10 videos, one a day at 19:30 IST, 6-15 Jan 2027 (batch log)
Ask: Sid 26 Dec 2026 "Make the 10" (YouTube long cut + one reel for Instagram and Facebook each). Every video still needs his posting OK; nothing here is queued.
These 10 are NOT among the 20 recipe uploads read on 12 Jan. Per-episode logs: `episodes/<yt-id>/ROLE_LOG.md`; reel packs: `episodes/<reel-id>/PUBLISH_PACK.md` + `meta.json`.

| Slot | YouTube | Reel | Comp / reel comp |
|---|---|---|---|
| Wed 6 Jan | yt-lakshman-neend | reel-lakshman-neend | ylneend / rlneend |
| Thu 7 Jan | yt-kuber | reel-kuber | ykuber / rkuber |
| Fri 8 Jan | yt-gilhari | reel-gilhari | ygilhari / rgilhari |
| Sat 9 Jan | yt-vastu | reel-vastu | yvastu / rvastu |
| Sun 10 Jan | yt-narad-shrap | reel-narad-shrap | ynarad / rnarad |
| Mon 11 Jan | yt-jalandhar | reel-jalandhar | yjaland / rjaland |
| Tue 12 Jan | yt-hanuman-dhwaj | reel-hanuman-dhwaj | ydhwaj / rdhwaj |
| Wed 13 Jan | yt-yaduvansh | reel-yaduvansh | yyadu / ryadu |
| Thu 14 Jan | yt-kaushalya | reel-kaushalya | ykaush / rkaush |
| Fri 15 Jan | yt-nandi | reel-nandi | ynandi / rnandi |

**Fact-checker (10).** Scripts: 4 rounds, all pass before voicing. Kits: 7 pass, 3 one-line fixes applied (gilhari "मुट्ठी भर रेत", hanuman-dhwaj who names Drona and Karna, nandi "किसी पुराण में ये प्रसंग हमें नहीं मिला"). Not opened: Ananda Ramayana in Sanskrit, a full Matsya 252-253.
**Voice (4).** One Charon take each. A word-time check (`tools/yugyogii/word_times.py`) found line ends cut in the wrong place in 7 takes, which had also made some lines too fast or slow: re-cut from the takes with `split.cuts_s` and `pace_by: voiced`. yt-lakshman-neend said "योग गुरु" for the channel name: the phrase is re-used from the yt-kuber take.
**Editor (5).** Reels are cut by `tools/yugyogii/puppet/reel_cut.py` from `recut.json`: change "seq" and re-run if the 2 Jan length decision changes the length. Kit camera no longer zooms out past the frame (thin black edges).
**Reviewer (9).** Round 1 on the rendered cuts: 9 of 20 at 9/10; named fixes applied to the other 11, then scored again: all 20 cuts at 9/10. Nobody has listened to the audio yet.
**Pipeline, on this branch only:** branch renders have their own lane, and `tools/media/host.sh` adds files without downloading the branch and refuses to overwrite someone else's change.

## Sound check, 28 Dec 2026 (Editor)
Measured on the hosted files: all 20 cuts have no faults (loudness -14.3 to -15.5 LUFS, no clicks, no cut or covered words). Word check: all 20 PASS (finished 15:35 IST).
The branch copy of `asr_check.py` waits 4 minutes for a slow answer and reads clip numbers written like a clock (00:24); the 0.80 match limit is unchanged.
Sid, 28 Dec: "Hold until 2 January". Nothing queued.
