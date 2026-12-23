# Role log: double Facebook reels, 18 and 20 Dec 2026 (Mahadev, 23 Dec 2026)

Task: Sid's Tasks page, "Clear YugYogii's double Facebook reels" (from the 22 Dec huddle flag). Free tools only.

**Data Miner & Analyst** (GitHub Actions logs of every yugyogii-meta run 14-23 Dec, data/analytics/yugyogii-meta-latest.json)
- Every IG and FB post the poster made since 14 Dec: each slot posted once except two Facebook Reels.
- hanuman-08 (18 Dec 19:30 IST): FB 1226573353484883 at 14:02 UTC (0 plays) and FB 1546347724222901 at 14:16 UTC (247 plays, 22 Dec pull).
- remake-gita-akela (20 Dec 19:30 IST): FB 1484168460494369 at 14:01 UTC (62 plays) and FB 1499881028236694 at 14:16 UTC (34 plays).
- Instagram did not double (live_reel check), but the second run posted the Instagram first comment again on both reels
  (18104435435093649, 18088951511345012): each likely has the same first comment twice. Not verified on the live post.
- 21, 22 and 23 Dec slots: one post each on IG and FB.

**RCA (5 whys)**: second FB copy <- the 14:15 run posted the FB Reel again <- the record said nothing was posted <- the 14:00
run's "Record what was posted" push was rejected (main had moved) <- the push had no retry, and the FB live check ran only
after a recorded FB failure. Root cause: the poster trusted the git record alone for Facebook.
21 Dec change (push retried up to 6 times) makes a lost record rarer, not impossible.

**Fix** (branch fix/fb-reel-double-post, tests pass, old code fails the new lost-record test): check the Page for the live Reel
before every FB Reel post, and post IG/FB first comments only when the same text is not already there.
Not merged: it changes posting behaviour, so it waits for Sid's yes (HANDOFF merge rule). Carousel FB posts have no live
check yet; none queued through 7 Jan.

**Publisher**: nothing deleted. Suggest removing the lower-play copy of each pair (1226573353484883, 1499881028236694) on Sid's yes.
If 1499881028236694 goes, point remake-gita-akela done.fb in meta_queue.json at 1484168460494369.

## 23 Dec, after Sid's "1" (= Both, 10:32 IST in the main chat)
**Publisher**: fix merged to main (1c5dbbc); its first run posted nothing. Guarded `fb_delete` pass added (c694a1f) and run
51253103866 deleted FB 1226573353484883 (18 Dec, 0 plays) and 1499881028236694 (20 Dec, 34 plays). Kept: 1546347724222901
(247 plays) and 1484168460494369 (62 plays); remake-gita-akela's record now points at the kept copy.
**Data Miner**: both IG reels show comments_count 2 (22 Dec pull), and the 14:15 UTC run logs show the poster posted the
first comment a second time on each, so each has the same first comment twice. Removing one waits for Sid's yes.
**Publisher** (Sid "Yes"/"Delete", 10:46 IST): one-off `ig_comment_dedupe` (907c923), run 51254718548 deleted the later
copy of our first comment on each IG reel (17918153541584079 on hanuman-08, 17883242973633788 on remake-gita-akela);
the oldest copy stays. Task done.
