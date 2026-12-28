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
