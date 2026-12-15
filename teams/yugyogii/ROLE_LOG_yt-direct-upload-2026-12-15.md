# Direct YouTube upload — Mahadev role log, 15 Dec 2026

Sid's go: "Build direct upload" (15 Dec 19:37 IST), after Buffer refused the 19:30 IST Shani oil Short on YugYogii YouTube
("daily posting limit for this channel has been reached"; Buffer free = one YouTube post a day, so 2 a day can't run there).
Merge still needs Sid's plain yes, because it changes how YouTube posts upload.

**1. Scout / 2. Writer / 3. Verse check / 4. Visual Designer / 5. Editor.** No content change. Titles, covers and the
YouTube descriptions are the ones Sid already approved; the descriptions were copied word for word from the Buffer posts
into meta_queue.json as `yt_description` (9 entries, shani-tel to hanuman-09). Score: n/a.

**6. Publisher (builder and reviewer).**
- New tools/yugyogii/yt_upload.py + .github/workflows/yugyogii-youtube.yml, same shape as AMM's upload_tool (resumable
  videos.insert, private + publishAt at the slot), but YugYogii's own key (YT_WRITE_TOKEN_YUGYOGII, already saved,
  scope youtube.force-ssl, which covers uploads) and its own channel: nothing shared with AMM.
- Every upload: AI (altered/synthetic) label on, made-for-kids off, category 24, Hindi, cover set as thumbnail.
  First comment stays with set_thumbs.py, which now waits until the video is public (a scheduled private video can't take it).
- Guards: channel must be UCrCXXY4hrZnEMtEknk4fMYQ; same title already on the channel = skip; at most 3 uploads a run
  (quota 1,600 units each of 10,000 a day); slots more than 12 h past are skipped; dry run on any branch but main.
- Lock check: a direct upload still not public 10 min after its slot opens one GitHub issue (unaudited API projects can
  have uploads locked private; AMM's own direct upload went public on 12 Dec, but this project is untested).
- Slot keeper also starts the upload job at every slot, so the next 48 h stay uploaded even when GitHub cron skips.
Tests: `python tools/yugyogii/test_yt_upload.py` passed (late slot goes public, future slot scheduled, IG-only and
carousel entries left alone, dry run uploads nothing, duplicate and per-run caps hold, lock check reads status).
Branch dry run (run 49560132191): key scope youtube.force-ssl, channel YugYogi (UCrCXXY4hrZnEMtEknk4fMYQ), plan =
shani-tel public now, sindoor 16 Dec 07:30 IST and makardhwaj 16 Dec 19:30 IST scheduled; hanuman-07 and panchmukhi next run.
Score 9/10 (one point off until the first live upload shows the video went public, not locked).

**7. Analyst.** To judge: tonight's Shani oil Short public on YouTube with AI label and cover; no "locked private" issue;
both 16 Dec slots go public on time with no Buffer copy.

**Buffer:** each YugYogii YouTube post in Buffer is removed once its direct upload is scheduled, so nothing posts twice.
