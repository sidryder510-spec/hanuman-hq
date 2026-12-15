# Facebook Reel alert — Mahadev role log, 15 Dec 2026

Sid's go: "Add the alert" (15 Dec), then "Put it live" (15 Dec 15:20 IST).
Change: a failed Facebook Reel is retried once on the next run (after checking the Page's reels so it never posts twice);
after a second failure Facebook is marked "skipped" for that entry and a GitHub issue opens. No Page-video fallback
(those got 0 FB Reels plays from 12 Dec). Instagram path untouched. Workflow gains `issues: write` and GITHUB_TOKEN.

**1. Scout / 2. Writer / 3. Verse check / 4. Visual Designer / 5. Editor.** No content change. Score: n/a.

**6. Publisher (reviewer).** Read the diff against main 51a6b4b:
- "skipped" is truthy, so the entry counts as done and is not retried after the alert; IG retries unchanged.
- The live check matches the Page's /video_reels by description == caption, created no earlier than 1 h before the slot,
  which is what fb_reel() publishes; a failed check does not block the retry.
- `continue` sits after the IG leg, so skipping FB never skips Instagram for the same entry.
- meta_queue.json not touched. All 10 undone entries are in the future (next: hanuman-shani-tel 19:30 IST today), so the
  push-triggered run on merge has nothing due and posts nothing.
Tests: `pytest -q tools/yugyogii/test_meta_post_carousel.py` 4 passed; script run OK (network faked). Score 9/10.

**7. Analyst.** To judge: the next FB Reel failure should show one retry, then one issue "Facebook Reel failed: <id>".
Zero alert issues while reels post normally. Score: n/a until a real failure.

**Shipped by:** Publisher leg (merge to main), Sid's "Put it live".
