# Hanuman · भाग 4 (Surasa) — Mahadev role log

Earlier legs ran in the 12 Dec huddle run (see STATE.md "12 Dec huddle update"); their outputs are in this folder:
**Scout** (topic set by PLAN_DEC_2026.md: Part 4 Surasa), **Script** (lines.json, approved by Sid 11 Dec 21:07 IST, line 7 fix approved 12 Dec),
**Verse check** (PUBLISH_PACK.md: valmikiramayan.net Sundara 1, 5-1-145 to 171), **Visual/Editor** (h04 puppet render on the media branch,
40.4 s, voice Gemini Charon in one request, split_ok true per audio/take.json).

## 12 Dec 2026, after Sid's OK (19:49 IST: "Part 4 publish yt ig and fb now")
**Publisher.**
- File check: media branch yugyogi/hanuman-04-puppet.mp4 (8,020,579 bytes, 40.4 s, 1080x1920) is the file Sid was shown; Buffer read back the same size and length.
- Cover check: hanuman-04-puppet-thumb.png title, pill and Surasa/Hanuman all inside the centre 1:1; 9:16, 3:4 and 1:1 crops checked.
- YouTube: Buffer post 6b1d5862669944ad5fdb2114, shared now 19:51 IST, sent. Title, description and AI label (isAiGenerated true) from PUBLISH_PACK.md. Video ony8XGhjmBM.
- Thumbnail + YouTube first comment: thumbs.json entry "भाग 4"; job set the thumbnail and posted the first comment 19:51 IST.
- Instagram + Facebook: meta_queue entry hanuman-04 (caption, cover, first comment from PUBLISH_PACK.md). The first run started 15 s before the entry's time and skipped it; re-ran by hand.
  Facebook video 2637536886660414 posted with first comment. Instagram publish returned a Meta 500 ("retry later") but the Reel went live at 19:54 IST
  (seen in the insights read, id 18084005633736884); marked done by hand so the queue does not post it twice. Instagram first comment was not posted.
**Hanuman QA.** Live on all three; one gap (IG first comment). Lesson: a Meta 500 on media_publish can still publish; check recent media before any retry.
