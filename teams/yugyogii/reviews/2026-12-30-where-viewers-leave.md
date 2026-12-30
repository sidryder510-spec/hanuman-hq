# Where viewers leave, and what the ten January videos share (written 30 Dec 2026, for the 2 January review)

Sid asked (30 Dec): check retention for every video, find where it falls, improve those parts. No script, voice, video, title or queue was changed for this file.
The 20 recipe videos stay as they are until the 12 January read. The ten January videos (6 to 15 Jan) are held; Sid decided their change on 30 Dec, see section 5.

Sources: YouTube's own curves (100 points per video, pulled 30 Dec, `data/analytics/yugyogii-retention.json`, readable map in `yugyogii-retention.md`), Facebook's reel curve and Instagram's
skip rate (`data/analytics/yugyogii-meta-all-posts.json`), the voice timings per line, and frames of the videos at each drop. Studio's assistant (Sid pasted it 30 Dec) was used only after a check, section 7.
Percentages can pass 100 because people watch a part twice. Under 100 views a curve is too thin to read; those are never used as proof here.

## 1. The answer
1. **People leave when the story ends and the asks begin.** This is in all 19 videos with a script and 60+ views. During the story about 0.2 to 1 in 100 viewers leave each second; from the lesson or first closing ask it is mostly 3 to 7 in 100 (1 to 10).
2. **The biggest loss is still the opening, 0:04 to 0:12.** Shorts under a minute lose 46 points there, the 2-minute stories 27. Against other YouTube videos of the same length, this is where our short ones are weakest (they beat only 24% of them); our long ones beat 55% here and are weakest at the end (47%).
3. **The middle of the 2-minute stories is good.** It beats 75% of YouTube videos of that length. The middle share ask costs almost nothing, with one exception (Udupi).
4. **The spoken source line is a hint, not a finding.** It looks bad in two big videos and harmless in three others.
5. **The ten January videos already fixed the opening** (source joined into a story sentence, big characters, no empty book card). **What they still share is the ending: 11 to 13 seconds after the story is over.**
6. **Reality check: holding viewers has not brought more views so far.** Over the 36 videos since 22 Nov with 20+ views, average % watched and views don't move together (rank correlation about -0.2). Panchmukhi was watched 37% and got 1,041 views; the dog story 83% and 946. Fix the ending because it is cheap and measurable, not because it will surely raise views.

## 2. Every video with a drop worth reading (YouTube, 100+ views, newest style first)
"Closing" starts at the lesson or the first closing ask. "Lost" = share of those still there at that moment who are gone by the last second.

| Video (views) | Opening fall, line and scene | Closing: length, lost | Leaving per second: before, during |
|---|---|---|---|
| Ravana lessons (1,107) | 0:06-0:11, -24. "This is a folk tale, not in Valmiki" on an empty stage with a small book; Ravana and Lakshman have left the screen | 19 s, 56% | 0.6%, 3.1% |
| Dog story (946) | 0:06-0:11, -18. Indra's chariot, then "who was that dog?"; people and dog stay on screen | 20 s, 49%: lesson 79 to 61, pet question 60 to 43 | 0.3%, 2.6% |
| Udupi (266) | 0:01-0:07 slow fall; book card for 6.6 s | 14 s, 45%. Middle ask at 1:27: 65 to 49 in 8 s | 1.9%, 3.5% |
| Ram naam (260) | slow fall, book card for 7 s, no cliff | 15 s, 24% | 0.6%, 1.7% |
| Gandiva (180) | slow | 23 s, 27%; falls only at "comment 1, 2 or 3" | 0.2%, 1.2% |
| Ketaki (175) | 0:06-0:12, -33. Book card, then two kings arguing | 16 s, 69% | 1.0%, 4.5% |
| Panchmukhi (1,041) | **0:04-0:09, -53.** "This is not in the Valmiki Ramayana" on an empty stage with a book and a lamp | 12 s, 69% | 0.8%, 6.2% |
| Hanuman part 3 (1,109) | 0:04-0:09, -29. Gods giving boons one by one | 14 s, 78%: "your view? comment" alone 37 to 14 | 1.9%, 6.0% |
| Shani Margi (657) | 0:05-0:10, -31. "Since 27 July he was retrograde", then three leaves on an empty stage | 16 s, 70%: "save" 42 to 34, "share" 34 to 22 on a bare icon screen | 0.9%, 4.6% |
| Hanuman name (509) | 0:04-0:09, -39 | 18 s, 64%: "comment Jai Bajrangbali" 39 to 22 | 0.8%, 3.7% |
| Shani oil (443) | 0:04-0:09, -40. Shani in a cage in Lanka; nobody new moves | 8 s, 73% | 1.7%, 10.1% |
| Hanuman chiranjeevi (316) | 0:04-0:09, -38. Coronation scene | 11 s, 70% | 1.5%, 7.0% |
| Brahma boon (1,488), Dev Deepawali (1,585), Kubera (612), Ravana name (823), Chiranjeevi (588), Vedavati (348), Nandi curse (197) | no script file; all fall 25 to 45 points between 0:04 and 0:10, Vedavati most (97 to 40 by 0:12) | all fall 10 to 31 points in the last 5 s | |

The full list with every drop, line by line, is in `data/analytics/yugyogii-retention.md` and refreshes daily.

**No curve yet (7):** Ganesha and Shani, Shanta, Hanuman tulsi, Shishupal (886 views), Kaal Bhairav: YouTube's API is 1 to 3 days behind. Hanuman sindoor (32 views) and Hanuman part 2 (8 views): too few views.
**Too thin to read (under 100 views):** Sampati, Rudra, Gita 3 doors, Hanuman 5, Hanuman 6, Makardhwaj, Bhima, Vivah Panchami, Mandodari, Matsya, Sankashti, Kalabhairav.

## 3. The patterns, one by one
- **Closing asks: proven on our own data.** In all 19 scripted videos with 60+ views leaving speeds up from that moment. In the 2-minute stories our standing against similar videos drops from better than 75% in the middle to 47% in the last 12 seconds, so this is not only "everybody leaves at the end".
- **Lesson line ("our lesson", the moral): starts the exit.** 3.7% leave per second against 1.2% in the story. The viewer hears that the story is over. The screen usually says so too: a new calm background with one figure.
- **Comment and subscribe ask: 5.6% per second. Mantra or last line: 6.2%.** In Shorts under a minute up to half of those left go during this one line (Hanuman part 3: 37 to 14).
- **Middle share ask: mostly free.** Ravana 0.1% per second, Ram naam 0.0%, Ketaki 0.6%, all at the level of the story around them. Udupi is the exception (2.3% during, 2.5% after): its ask came right after the riddle was solved, so there was nothing left to wait for. Rule for scripts: put the middle ask while a question is still open.
- **Does the share ask earn its place?** In the first 4 hours the 7 recipe uploads got 1,405 views and 1 share, with two share asks each. Too early to judge, but it earns little so far.
- **Spoken source line: mixed.** Compared with what other videos lose in the same seconds: Panchmukhi kept 49% where 70% was normal, Ravana 80% against 87%. But Udupi kept 90% against 83%, Ram naam 85% against 82%, Shani oil 70% against 66%. The two that suffered say "this is **not** in the Valmiki Ramayana" on an empty stage. So the suspicion is the empty book card and the word "not", not naming the source.
- **Scene changes:** no cliff at ordinary scene changes inside the story. The steep falls sit on screens where the characters are gone: the book card, the single icon, the option list.
- **Watched again:** almost only the first 1 to 3 seconds, where the video loops (dog 132%, Chiranjeevi 138%, Ravana 120%). Inside stories only small bumps of about 2 points (Ketaki: Shiva appears, 1:01; Gotra: the marriage rule, 0:32). Nothing to copy yet.

## 4. Facebook and Instagram
- **Facebook gives a curve per reel (we said on 28 Dec it did not; that was wrong).** Of the plays that get past about 2 seconds, a typical reel holds 76% at 0:03, 49% at 0:05, 29% at 0:10, 24% at 0:15, 16% at 0:30 (46 small reels together). Shani Margi (7,264 such plays): 66% at 0:05, 49% at 0:14, 37% at 0:29. Its opening falls on "Since 27 July he was retrograde"; a second fall shows at 0:29-0:34, as the Hanuman tale turns to Shani's promise, but that is where our reading of Meta's points changes, so it may not be real.
  Facebook decides even faster than YouTube: half are gone by 0:05. Meta doesn't document where its 41 points sit. Seconds up to 0:30 is our reading, checked against its own 15 s and 30 s counts; after 0:30 trust the shape, not the second.
- **Instagram gives a skip rate (left within 3 seconds), no curve.** Openings that **state** something strange lose fewer people than openings that **ask**: 7 statement openings 41.9% skipped (1,494 views), 28 question openings 50.2% (5,768 views). All seven are the new recipe, so the recipe and the sentence type can't be separated. The ten January videos all open with a statement.
- Best: "Ravana's real name was not Ravana" 29%. Worst: "Why does Hanuman have five faces?" and "Why is oil offered to Shani?" 64%.

## 5. The ten held January videos
Checked: voice timings and frames of all ten YouTube cuts, closing times of the reel cuts too.

| Date | Story | Source in the first 15 s? | Middle share ask | Closing, YouTube (reel) | Of that, question and follow |
|---|---|---|---|---|---|
| 6 Jan | Lakshman's sleep | "folk tale says" at 0:15, inside the story | 1:01 | 12.0 s (11.9) | 6.7 s |
| 7 Jan | Kubera | "written in the Shiv Puran" 0:10-0:16, inside the story | 1:25 | 12.2 s (12.0) | 6.9 s |
| 8 Jan | Squirrel | no; at 0:27, "this is a folk tale" | 1:23 | 11.9 s (11.8) | 7.0 s |
| 9 Jan | Vastu | "the Matsya Puran tells" 0:08-0:13, inside the story | 1:20 | 12.0 s (11.9) | 6.3 s |
| 10 Jan | Narad's curse | no; at 0:26, inside the story | 1:08 | 12.1 s (11.9) | 7.5 s |
| 11 Jan | Jalandhar | "in the Shiv Puran his name is" 0:07-0:15, inside the story | 1:20 | 13.4 s (13.3) | 8.4 s |
| 12 Jan | Hanuman on the flag | no; at 0:24, inside the story | 1:09 | 12.4 s (12.2) | 6.5 s |
| 13 Jan | End of the Yadus | "the Mausal Parva tells" 0:07-0:15, inside the story | 0:49 | 12.3 s (12.2) | 6.1 s |
| 14 Jan | Kaushalya | **"They say this is from the Anand Ramayan, not Valmiki" 0:08-0:17**, the nearest to the old bare line | 1:09 | 11.2 s (11.2) | 6.0 s |
| 15 Jan | Nandi | "a folk tale told in South India at Pongal" 0:08-0:13 | 1:18 | 11.9 s (11.7) | 6.6 s |

- **Opening: leave it.** Seven name the source inside 15 seconds, none on an empty book card, and big characters stay on screen. Two weak pictures: 13 Jan at 0:08 (a palace with nobody in it for a moment) and 15 Jan at 0:04 (a calendar and a plate, no figure).
- **Ending: all ten share the weak part.** Moral with "tell your family" (about 5 s), then the 1-2-3 card with "comment, follow and subscribe" (6 to 8 s). On the card the character shrinks to the bottom corner. Published videos lost a quarter to three quarters of the people still there in this stretch.

### The fix, decided by Sid on 30 Dec ("Yes, start"), and what this file says about it
Sid's decision: in all ten, one short subscribe or follow line at the end, no share asks, the viewer question moves to the first comment. Five of the ten show the source on screen instead of saying it. The work runs in the task that makes the ten videos; posting stays on hold until 2 January.
- **Shorter ending: the numbers support it.** Today's closing is 11 to 13 s. If it were gone completely, Ravana lessons would have been watched 72% instead of 69%, the dog story 88% instead of 84%. Expect 2 to 4 points, not a jump, and more people who hear the follow line.
- **Keep the last story picture under the follow line.** The new empty screen is part of the exit signal.
- **Dropping the middle share ask gains little by itself**: it cost almost nothing, except where nothing was left to wait for (Udupi).
- **Source spoken or shown: pick the pairs with care.** Only seven have a source in the first 15 seconds (6, 7, 9, 11, 13, 14, 15 Jan), and all say it inside a story sentence, which is not the old bare line. In 8, 10 and 12 Jan it comes after 0:23, too late to touch the opening. For a clean comparison change 7, 11 and 14 Jan and keep 9, 13 and 15 Jan as the other side; 14 Jan is the one most like the old line.
- **How to judge it:** the closing against the seven recipe videos already out (leaving per second in the last 12 s: Ravana 3.1%), the source against each other at 0:04-0:16. Each video needs 100+ views. Read curves 3 days after posting.

## 6. What to write differently after 12 January
1. End on the last story picture. One ask, 5 to 6 seconds, over that picture.
2. No screen without a character, above all before 0:15.
3. Name the source inside a story sentence; never open with what a scripture does not contain.
4. Middle ask only while a question is still open.
5. Open with a strange fact, not a question (test, not proven).

## 7. How far Studio's assistant can be trusted
Tables saved next to this file: `2026-12-30-studio-assistant.csv` (43 Shorts) and `2026-12-30-studio-assistant-key-moments.csv` (13 Shorts). Source: YouTube Studio's Ask Studio, pasted by Sid 30 Dec. **Its views are the first 4 hours only**; never mix them with lifetime views.
- **Key moments: they agree with YouTube's API.** 71 points could be compared (10 of 13 Shorts); the typical difference is 0.5 points. 8 differ by more than 5, six of them on Sampati, which had 21 views then and 64 now. For Shishupal, Kaal Bhairav and tulsi only Studio has numbers yet.
- **Average % viewed: 2.6 points apart (typical, 20 Shorts with 80+ early views).** Two are far off: Ram naam 66% early, 107% lifetime (a few people looped it); Ravana name 69% early, 55% lifetime.
- **"Stayed to watch" against engaged views over views (the API's nearest number):** 3.9 points apart, the API figure usually lower. Good enough to rank videos.
- Its "typical, above, below" compares only with our own average, so it says nothing about how good a video is.
- **The three claims checked:** (a) last asks: **confirmed** on Ravana, dog and Sampati; Shishupal and tulsi rest on Studio alone. (b) source line: **a hint only**, see section 3. The dog story that went live is the timing file we used: the voice was remade 18 Dec 07:48 IST, before the approved cut, and the 148.8 s file matches YouTube's 2:29. (c) Sampati's fall after the middle ask: 64 views, not usable; the bigger videos show no such fall except Udupi.

**Stayed to watch by length (first 4 hours, weighted by views):** 110 s and longer 73.7% (13 videos), up to 60 s 50.2% (26). The 7 recipe uploads 73.3%, the 36 before 53.3%. But the 110 s+ videos before the recipe already had 74.3%, so **the gain is length, not the recipe.**

## 8. Morning against evening (YouTube)
| Since 11 Dec | Videos | Typical views, first 4 hours | Typical views now | Stayed to watch |
|---|---|---|---|---|
| Morning, 7:30 | 12 | 27 | 96 | 55.7% |
| Evening, 7:30 | 16 | 121 | 221 | 64.1% |

Recipe uploads: 4 mornings 45 and 67 now, 3 evenings 383 and 886 now, with the same share staying (73.5% and 73.3%). Studio says our viewers are most active 7 to 10 PM. **Not proven that the hour is the cause:** the slots carried different stories, and the evening ones were chosen as the stronger ones. A clean test is the same kind of story swapped between slots.

## 9. Bringing people back
Studio: 4,203 new viewers, 13 returning, 0 regular. End screens don't exist on Shorts. Ideas, cheapest first (judgement unless marked):
1. **"Related video" on each Short**: a link to the next story in the same series, set in Studio by hand (the API can't). It is the only tappable link on a Short. Data behind it: the few people who open our channel page watch 4.7 minutes per view on average, against 58 seconds overall.
2. **Say the next story by name in the last line**, in place of the second share ask: "tomorrow: why Nandi was punished". Costs nothing in a new script.
3. **Fixed series by weekday** (Tuesday Hanuman, Saturday Shani), so a viewer knows when to return. Captions already name the day.
4. **Playlists per series**: only one exists. Little effect in the Shorts feed, some on the channel page.
Judge it by returning viewers in Studio once a month; the API doesn't give that number.

## 10. The question that started this: viewers over 50
- **Facebook does show ages, and it is our oldest audience.** Shani Margi: 32% of watch time from 45+, 13% from 55+ (3,561 minutes). The other two reels Meta gives ages for are small (79 and 27 minutes): 20% and 47% from 45+.
- **On YouTube the long stories bring older viewers.** Ravana lessons (1,107 views): **29% are 45+, 12.5% are 55+.** Dog story (946): 20% and 5%. The four short ones with 1,000+ views: 7 to 15% are 45+, 0 to 3% are 55+. Two videos are not proof, but both point the same way as on 28 Dec.
- YouTube hides small age groups, so "0%" on videos under about 900 views means hidden, not none.
