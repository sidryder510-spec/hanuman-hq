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

## Second versions, 30 Dec 2026 (Sid "Yes, start"; NOT QUEUED)
Why: YouTube Studio and our own curves (`reviews/2026-12-30-where-viewers-leave.md`) show viewers leaving when the closing asks start. In all ten, both cuts: one short closing line ("युगयोगी को फ़ॉलो और सब्सक्राइब कीजिए") right after the last story beat with the story picture still up, no share asks, no spoken question or 1-2-3 card (the question is in the captions and first comment). Old versions stay untouched beside them. Folders `yt-<story>-v2` and `reel-<story>-v2`; all made by `tools/yugyogii/puppet/second_cuts_jan.py`, no new voice request.

**Source test, groups set before any numbers.** Shown on screen: 6, 9, 10, 13, 15 Jan. Spoken: 7, 8, 11, 12, 14 Jan. In 8, 10 and 12 Jan the source only comes after 0:23, too late to change the opening, so **compare 6, 9, 13, 15 (shown) with 7, 11, 14 (spoken)** and leave 8, 10, 12 out. Look at who is still watching at 0:04 to 0:16, videos with 100+ views, curves 3 days after posting. Seven videos is a hint, not proof.

| Slot | Story | Source | YouTube before -> now | Reel before -> now |
|---|---|---|---|---|
| Wed 6 Jan | lakshman-neend | shown | 127.6 -> 111.0s | 71.4 -> 65.3s |
| Thu 7 Jan | kuber | spoken | 131.2 -> 121.8s | 83.2 -> 78.5s |
| Fri 8 Jan | gilhari | spoken, comes late: left out | 123.7 -> 110.1s | 76.6 -> 74.4s |
| Sat 9 Jan | vastu | shown | 123.2 -> 111.8s | 85.4 -> 79.9s |
| Sun 10 Jan | narad-shrap | shown, comes late: left out | 121.8 -> 106.1s | 74.3 -> 66.3s |
| Mon 11 Jan | jalandhar | spoken | 124.9 -> 111.0s | 81.9 -> 83.0s |
| Tue 12 Jan | hanuman-dhwaj | spoken, comes late: left out | 132.5 -> 117.6s | 85.2 -> 75.1s |
| Wed 13 Jan | yaduvansh | shown | 123.2 -> 107.2s | 77.9 -> 67.3s |
| Thu 14 Jan | kaushalya | spoken | 122.1 -> 109.0s | 87.5 -> 86.8s |
| Fri 15 Jan | nandi | shown | 121.5 -> 105.6s | 77.3 -> 77.2s |

Nine of the ten YouTube cuts are now under the 120 s minimum: accepted, the cut seconds are the asks Sid approved removing. Reels of 11, 14 and 15 Jan did not get shorter: lines had to go back in so the story joins (independent check).
The 15 Jan story says Mattu Pongal is "this time on 16 January": don't post it after that day.

**Reviewer, second versions (30 Dec).** Round 1: 16 of 20 cuts at 9/10; held: vastu x2 (card over the trident), jalandhar reel (body out of frame), kuber YouTube (not rendered yet). Fixed, all 20 rendered again with the last picture held. Round 2: all 20 at 9 for script, video and kit. Nobody has listened to the audio.
**Pipeline, on this branch only:** `kit.jsx` has `hold` (last picture stays under the closing line) and `bubble.to`; `reel_cut.py` takes a newly voiced line's scene; `push_records.py` now records a brand new report file (on main it still says "nothing new", so a new video's sound report is lost there unless `yugyogii-sound.yml` is run for it; the fix waits for Sid's yes).
**Sound check, second versions (30 Dec, 14:06 IST).** All 20 PASS: no measured faults, every spoken word matched, reports in `sound/` on main and tied to the hosted files. Six needed the word check again (free daily limit, or the checker numbered the lines wrong); no video was changed for it.
