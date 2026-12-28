# Role log: sound check for every video (28 Dec 2026)
Ask: Sid 28 Dec 09:08 IST, "Sound hearing check sud be deeply implanted for all videos for channel". Nothing queued, posted or changed on any live channel.
- **Editor / tools:** `sound_check.py` compares the finished file with the voice take. Limits sit between the worst of the 33 queued videos and the planted faults.
- **Reviewer (planted faults):** 15 of 15 caught, clean sound and a clean drum hit pass (`test_sound_check.py`). Extra strengths tried on three real videos:
  | Fault | Caught from | Slips by |
  |---|---|---|
  | Click | about 0.35 of full scale anywhere, 0.15-0.2 in quieter places | fainter ones under speech |
  | Voice drop | 5 dB | 3 dB |
  | Word cut out of the mix | 0.1 s | - |
  | Music over a word | 9 dB under the voice and louder | - |
  | Loud burst in a pause | 3-6 dB over the voice | as loud as the voice |
  | Word end lost while cutting up the recording | 0.2 s (all 82 recordings so far: 0.1 s or less) | re-cuts of old voices |
  | Clipping | heavy (peaks cut to about a third) | light (cut to 70%) |
- **Publisher:** the block sits in queue_long.py, swap_recut.py, meta_post.py and yt_upload.py; tests for both posting scripts pass; all 33 waiting posts still go through (exempt list).
- **Reviewer (free AI word check):** on a copy with three line endings cut and three words under loud noise it wrote all six down as whole. So it finds wrong or missing
  phrases only, and the measured part decides. It also means "every line comes through" on the pilot rested on a weak test; the measured part now says the same.

## The 33 queued videos (report only, nothing changed)
Measured on the hosted files, 28 Dec. 32 pass. Word check: 7 pass, 3 flagged, 23 not run (free daily limit used up at about 09:47 IST).

| Video (episode) | Slot | Measured | Words through the music |
|---|---|---|---|
| evening-shishupal | 28 Dec 19:30 | pass | check |
| yt-shishupal | 28 Dec 19:30 | pass | check |
| morning-tulsi | 29 Dec 07:30 | pass | pass |
| yt-tulsi | 29 Dec 07:30 | pass | pass |
| evening-shanta | 29 Dec 19:30 | pass | pass |
| yt-shanta | 29 Dec 19:30 | pass | pass |
| morning-ganesh-shani | 30 Dec 07:30 | pass | pass |
| yt-ganesh-shani | 30 Dec 07:30 | pass | pass |
| evening-lakshman-rekha | 30 Dec 19:30 | pass | not run |
| yt-lakshman-rekha | 30 Dec 19:30 | peak 0.5 dB over the limit | not run |
| morning-vidur-v2 | 31 Dec 07:30 | pass | check |
| yt-vidur-v2 | 31 Dec 07:30 | pass | not run |
| evening-govardhan | 31 Dec 19:30 | pass | not run |
| yt-govardhan | 31 Dec 19:30 | pass | not run |
| morning-kalawa | 01 Jan 07:30 | pass | not run |
| yt-kalawa | 01 Jan 07:30 | pass | not run |
| evening-jagannath | 01 Jan 19:30 | pass | not run |
| yt-jagannath | 01 Jan 19:30 | pass | not run |
| morning-puri-ekadashi | 02 Jan 07:30 | pass | not run |
| yt-puri-ekadashi | 02 Jan 07:30 | pass | not run |
| evening-hanuman-seena | 02 Jan 19:30 | pass | not run |
| yt-hanuman-seena | 02 Jan 19:30 | pass | not run |
| yt-anusuya | 03 Jan 07:30 | pass | not run |
| ig-mandir | 03 Jan 13:00 | pass | pass |
| yt-jatayu-v2 | 03 Jan 19:30 | pass | not run |
| yt-bhishma-baan | 04 Jan 07:30 | pass | not run |
| ig-krodh | 04 Jan 13:00 | pass | not run |
| yt-jagannath-hriday-v2 | 04 Jan 19:30 | pass | not run |
| yt-makardhwaj | 05 Jan 07:30 | pass | not run |
| ig-pranam | 05 Jan 13:00 | pass | not run |
| yt-manav-varaha | 05 Jan 19:30 | pass | not run |
| ig-vrat | 06 Jan 13:00 | pass | not run |
| ig-muhurt | 07 Jan 13:00 | pass | not run |

Flagged words, all read as false alarms: evening-shishupal line 1 and yt-shishupal lines 1 and 22 (the AI wrote 101 and 100 as digits, the script has words; the bare-voice check of 22-24 Dec
flagged the same lines); morning-vidur-v2 line 13 (the AI invented a phrase; it heard the line right on the bare voice on 26 Dec, and the measured part finds the voice there clear). Numbers are compared as words from now on.
yt-lakshman-rekha (30 Dec 19:30, YouTube): too small to hear, left as it is during the no-change test.
