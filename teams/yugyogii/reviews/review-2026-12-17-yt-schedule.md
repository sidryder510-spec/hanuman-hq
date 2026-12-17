# Independent Reviewer: YouTube schedule from 18 Dec (17 Dec 2026)

Sid, 17 Dec 2026 19:14 IST: "if the already scheduled videos on yt are not likely to bring more views we cancel the
scheduled upload and delete those videos starting from tomorrow schedule. We keep the same or any other topic and redo
the yt videos with the new rules and input from researcher and reviewer ... start working from today itself".

Scope: YouTube only. Instagram and Facebook keep every post as queued, so the 20-26 Dec evening remake test and the
FB/IG length test keep running there. Nothing is deleted until Sid says yes to the list below.

Tested against growth fixes 1-4 (teams/MAHADEV_YUGYOGII.md) and the niche research
(research/2026-12-12-niche-50-accounts.md, research/2026-12-17-niche-research-and-review.md).
Every item fails fix 1 (all are 42-80 s; the rule is 120-170 s on YouTube), so length alone decides nothing here.
The reviewer pulls what also fails the topic or story rules, and keeps the proven, standalone stories as fallbacks
until their long cut is approved.

## Pulled from YouTube (yt_hold in meta_queue.json)

| Slot (IST) | Entry | YouTube id | Why |
|---|---|---|---|
| Fri 18 Dec 12:30 | gita-jayanti-carousel | OhiLvFfVOhE (scheduled, now private) | A list of 5 shlokas, no story (fix 2); list posts aren't a 1M+ format in our niche (fix 4); extra third slot |
| Fri 18 Dec 19:30 | hanuman-08 | j6-W5QGXRPA (scheduled, now private) | Part 8 of a serial; needs parts 1-7. Niche data: later parts fall 10x or more (fixes 2 and 4) |
| Sat 19 Dec 19:30 | hanuman-09 | not uploaded | Part 9 of the same serial (fixes 2 and 4) |
| Sun 20 Dec 07:30 | morning-ambarisha | not uploaded | Calendar topic, no 1M+ proof in the niche (fix 4) |
| Mon 21 Dec 07:30 | morning-neelkanth | not uploaded | Same |
| Tue 22 Dec 07:30 | morning-atri-tridev | not uploaded | Same |
| Wed 23 Dec 07:30 | morning-24-guru | not uploaded | Same; also a list (24 gurus), not one story |
| Thu 24 Dec 07:30 | morning-anna | not uploaded | Same |
| Fri 25 Dec 07:30 | morning-lakshmi | not uploaded | Same |
| Sat 26 Dec 07:30 | morning-sankashti | not uploaded | Same |

The two uploaded ones are made private with their schedule removed (yt_upload.py, run by yugyogii-youtube.yml), so
they never go public. Deleting them, and nothing else, waits for Sid's yes.

## Kept on YouTube for now

| Slot (IST) | Entry | Why kept |
|---|---|---|
| Fri 18 Dec 07:30 | hanuman-chiranjeevi | "Why is Hanuman still alive" is a standalone top topic; story starts at second 0; our best like rate (12.8 per 100 views). Fails length only |
| Sat 19 Dec 07:30 | gita-surya | Standalone curiosity hook ("Gita was first told not to Arjun, but to whom?") the day before Gita Jayanti. Fails length only |
| Sun 20 - Sat 26 Dec 19:30 | the 7 evening remakes | Each topic is a niche outlier with 1M+ or 2,000x+ proof (remake_of in lines.json); story at second 0. Fail length only |

## How the redo runs

- Long YouTube cuts (120-170 s, story in second 1, proven topic) of the 7 evening topics are made first, in slot order,
  because their sources and art already exist: Gita akela, Gotra, Narak dwar, Kutta dharma, Dwarka, Manav, Sabarimala.
- Each long cut takes the earliest open YouTube evening slot (first: Fri 18 Dec 19:30, then Sat 19 Dec 19:30). When a
  topic's long cut is approved, that topic's short is held on YouTube (no same story twice in a week), which opens its
  later slot for the next long cut. If the long cuts keep up one a day, every YouTube evening from 18 Dec carries one.
- YouTube mornings 20-26 Dec stay empty unless a second long cut a day is ready. One good long video a day beats two weak ones.
- Every remake runs all team roles with a role log, Gemini Charon in one request, CTA, AI label, first comment and a
  centre-square cover, and goes to Sid for his posting OK before it enters teams/yugyogii/yt_queue.json.
- Fix 3 (one recipe for 20 uploads) now starts with the first approved long cut, not Sun 27 Dec. The kept shorts are
  left out of the read. Read 7 days after the 20th recipe upload.

Reviewer score of the old schedule for YouTube: 4/10 (all short; 10 of 19 also fail topic or story).
