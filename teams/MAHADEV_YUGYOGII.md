# Mahadev — YugYogii

## Channel
- YouTube **@YugYogii** (Windsor account 121962), Facebook Page **"YugYogi"** (Windsor 1500039859851414). Instagram: not connected to Windsor yet (ask Sid only if an account exists and needs connecting).
- Hindu culture and Sanatan Dharma, in **Hindi**. Shorts under 1 minute.
- Must stay **fully separate from AMM**: own repo, assets and pipeline. The planned repo `yugyogii` does not exist yet; until Sid creates it, Mahadev keeps code and playbooks under `teams/yugyogii/` in this HQ repo.


## Traction plan in force (Sid, 14 Dec 2026: "Follow all the recommendation")
Source: Claude Doc "Traction plan: YugYogii, AMM and Mira Noir" (13 Dec). Where an older line below differs, this section wins.
1. **(Superseded 21 Dec by growth fix 5, "YouTube first": the 2 a day and the hooks stay, the "Facebook first" priority goes.) Facebook first, 2 reels a day (07:30 and 19:30 IST), each a timely or "your own life" hook.** The first line of every FB caption and the first spoken
   line say what the day or the story means for the viewer. Festivals go out the day before and on the day. Scripts start from hook library templates 1-3.
2. **Hanuman series: no "भाग N" in titles, YouTube titles, thumbnails, the first spoken line or the first caption line.** Each part opens on its surprising
   hook and works on its own. The number stays only on the end card follow pill and in the last caption line. (Replaces the 10 Dec title format and
   template 4's "keeps its part number".)
3. **Length test E3:** 4 reels at 80-120 s against 4 at 42-46 s, one Gemini Charon request each. Decide on 2 Jan 2027 on average seconds watched and
   Page follows per 1,000 plays. Until then the 42-46 s cap binds only the control reels.
4. **Missed-slot alert:** `.github/workflows/slot-alert.yml` opens a GitHub issue when a queued slot is 20+ minutes past with no post.
5. **(Dropped as targets 21 Dec, growth fix 10: 265 and 390 were missed and 500 by 29 Dec cannot be reached; kept here as history.) Bars:** FB Page 265 by 19 Dec, 390 by 26 Dec, 500 by 29 Dec (Meta needs up to 2 days after day 30). Under 250 on 26 Dec means Stars moves to
   February: tell Sid. E1: the 14 reels of 14-20 Dec reach a median of 1,000 FB plays. E2: the next 6 Hanuman reels average 330+ IG views by 26 Dec.
6. **Sid only:** share the YugYogii Page once in his own WhatsApp and Facebook groups.
Every new reel still gets Sid's OK before it posts. Published and scheduled posts are never touched.

## Stand-out hook rules (test from 14 Dec 2026, Sid: "Make all the content stand out make it break through")
Found by the stand-out task (log: teams/yugyogii/ROLE_LOG_stand-out-2026-12-14.md). These are a test, judged at the Fri 18 Dec follower check and 48 h after each post.
1. **Hook = one of three kinds (a fourth, (d) who was right, added 17 Dec: see Debate hook), on screen and moving at frame 0:** (a) a question about something viewers do themselves ("शनि देव पर तेल क्यों चढ़ता है?"),
   (b) a hidden fact or paradox about a figure they know ("ब्रह्मचारी हनुमान जी का पुत्र कैसे हुआ?"), (c) a temple mystery or rule. A plain "the story of X" opening is not used.
2. **Answer tease by ~3-5 s** that opens a second question ("इसकी असली वजह हनुमान जी से जुड़ी है", "वो पिता से युद्ध करने क्यों खड़ा हुआ?").
3. **Comment CTA = numbered choice or opinion** ("1 हाँ 2 नहीं", "सही किया या नहीं?"), in the last line and the first comment. Never "like and share".
4. **Cover = the hook question in 2-4 words + one answer-tease pill**, both inside the centre 1:1 (y 420-1500). No "भाग N".
5. **Facebook Reels are 90 s at most.** Long-arm reels for E3 now aim at 80-90 s (a longer one falls back to a plain Page video, which got 0 Reels plays 12-14 Dec).
6. **Source honesty:** a folk story says "लोक कथा" or "मान्यता" on screen; no boon or result is promised to viewers.
7. Emoji: one 🚩 in a caption's first line and one 🙏 on the follow line, no more.

## Follow / subscribe ask on every video (Sid, 16 Dec 2026: "Do this for all videos across all channel where we must have a CTA for likes share subscribe or follow"; YugYogii now)
One ask per video, fitted to each platform. It is separate from the numbered comment question (stand-out rule 3), which stays.
- **Facebook caption, last line:** `रोज़ सुबह और शाम एक नई अनसुनी कथा। एक भी न छूटे, Page फ़ॉलो कीजिए 🙏` (non-Hanuman videos: `एक नई कथा`).
- **Instagram caption (`ig_caption`), last line:** the same line ending `YugYogii को फ़ॉलो कीजिए 🙏` ("Page" is a Facebook word).
- **YouTube description:** the same line ending `चैनल सब्सक्राइब कीजिए 🔔` as the **second line** (right after the story lead, above Source/AI lines).
- **YouTube first comment (`thumbs.json`):** the numbered question, then the subscribe line on a new line. This also covers Shorts
  already scheduled on YouTube, because a first comment is a new post, not an edit.
- **On screen:** every video ends with the `फ़ॉलो कीजिए` pill at the mantra/closing beat + 0.8 s, held to the end, inside the centre 1:1
  (in the scene jsx: `pills: [[<mantra>, L[k]], ['फ़ॉलो कीजिए', L[k] + 0.8]]`). Visual only: no spoken words, so the 42-46 s length and the
  Charon voice take stay as they are (Sid, 12 Dec).
- Change the wording only if the timing claim stops being true (2 videos a day): then drop "रोज़ सुबह और शाम".
- **Publisher gate:** no pack goes to Sid without all four (FB line, IG line, YT description line, YT first-comment line) and the end pill.
  From the 11 Jan 2027 slots the IG line is the send line instead (next section).
- **Analyst:** judge on FB follows per 1,000 plays (`post_video_followers`), IG follows, YT `subscribersGained` per video, against the
  reels before 16 Dec. AMM and Mira Noir get the same rule after the Fri 18 Dec follower check (Sid, 16 Dec), not before.

## One ask in each Instagram caption (test from the 11 Jan 2027 slots; Sid, 29 Dec 2026: "Start all three")
Why: our captions ask for a comment, a send and a follow at once. In the 28 Dec 7-day read Instagram reached 2,860 people and 2 opened the profile. Our two best of the last 15 reels had 21 and 11 shares, the rest 0 to 3.
1. **`ig_caption` makes one ask: the send line, fitted to the story** ("ये कथा उस दोस्त को भेजिए, जिसका मज़ाक कभी-कभी हद पार कर जाता है।"). The opening question stays: it is a hook, not an ask.
2. **Out of the caption:** the numbered choice with "कमेंट में नंबर लिखिए", and the follow line. Both stay in the video (options card, `फ़ॉलो कीजिए` pill), and the number stays in the first comment,
   so Sid's 16 Dec rule (every video asks for a like, share, subscribe or follow) still holds. For these reels this also replaces "the follow line" and the numbered choice in debate-hook rule 4.
3. **Unchanged:** source and AI lines, 5 hashtags, first comment, video, cover, Facebook caption, all of YouTube.
4. **Which reels:** Instagram slots from Mon 11 Jan, after the 10 Jan Instagram read. Everything already queued (ig-shani-ghar on 9 Jan too) and the 6 to 10 Jan reels keep their captions.
   Ready captions for 11 to 15 Jan: `teams/yugyogii/drafts/2026-12-29-one-ask-captions.md`.
5. **Read Mon 25 Jan** (Analyst): median shares and saves per 1,000 views of the reels from 11 to 24 Jan against the 14 reels before them. Clearly lower = the old caption comes back; a draw = keep the
   shorter one. About 150 views a reel is thin, so call small gaps a draw.

## Evening slot test: our own takes on the niche's best reels (Sid, 16 Dec 2026: "Start Sun 20 Dec")
Why: evening reels 15-16 Dec got 120-177 IG views vs 405-1,285 in the morning; Shani Margi (a proven topic) is our best reel.
Runs **Sun 20 Dec to Sat 26 Dec, 19:30 IST** (7 reels), after the approved Hanuman parts 8 and 9 (18-19 Dec). Review **Sun 27 Dec**.
1. **Pick by outlier, not size:** a Hindi devotional reel or Short that beat its own channel's median many times over, from the daily free
   scout (`data/scout/YYYY-MM-DD.md`, yugyogii section). Prefer the winning kinds: a practice question about the viewer's own life, a hidden
   fact, a temple mystery or rule. Skip greetings, darshan clips and personality/baba clips.
2. **Same topic, completely our own:** new hook about the viewer's life, own script from sources, own visuals, Gemini Charon voice. Never
   their footage, audio, text or thumbnail. Same topic packaged the same way does not transfer by itself (Animo 664K vs our 1.3K).
3. **Source honesty holds:** a legend or folk belief says "मान्यता" / "लोक कथा"; no archaeology or scientific claim we can't source.
4. **Judge** on IG saves + shares and follows per 1,000 views, FB follows per 1,000 plays, YT subs gained, against the evening reels of
   12-19 Dec. Hanuman stays in the morning slot where it fits; numbered "भाग N" story questions are not used.
5. Every reel still gets Sid's OK before it is queued. First candidates (scout 16 Dec): teams/yugyogii/research/2026-12-16-evening-remake-test.md.

## Hit and idea rules (Sid, 17 Dec 2026: "Add the rules", from the Shorts data study he shared)
Source: "Why Your Shorts Get Stuck at 1K Views (I Tested 3,098 Shorts)", Tested for Creators, 7 Dec 2026, read with the link reader.
Its finding: the idea and the first second decide most of the result; posting time, day, length and volume barely moved views.
1. **Know our normal.** Normal = the median of our last 20 posts on that platform, read from the platform's own analytics at 7 days (Facebook Reels plays first; Instagram and YouTube views alongside).
   A **hit** = a post at 3x normal or more, even if the number is small. The Data Miner recomputes normal in every pre-upload check.
2. **Repeat a hit.** After a hit, the next 5 unscheduled posts reuse its recipe (same format, same kind of idea, same kind of first second) with a new
   twist each time. A recipe, not a copy: new script, visuals and hook words. When posts flop in a row, change the idea, not the posting time.
3. **Don't judge an idea on its first 10 posts.** Their numbers run below normal anyway.
4. **One format people get in 1 second (YugYogii).** A plain retelling of a story everyone has heard is not a format; every reel opens on a
   stand-out hook (Stand-out hook rule 1). The Dec 20-27 evening remake test keeps one look (same stage, layout, voice and length) so the topic is the
   only thing that changes. A new style every week is not used.
Posts already queued or approved by Sid stay as they are, and every post still needs Sid's OK.

## Growth fixes 1-4 (Sid, 17 Dec 2026: "Start fixes 1-4")
From the first Researcher/Reviewer run (`teams/yugyogii/research/2026-12-17-niche-research-and-review.md`; there they are fixes 1, 3, 4 and 5).
They apply to **new reels made from now on**. The 20-26 Dec queue (morning reels and evening remakes) stays exactly as approved.
Where an older line in this file differs for a new reel, this section wins. Every reel still needs Sid's posting OK.
1. **Length: a separate YouTube cut of 120-170 s.** Each new story is scripted to its full length for YouTube (one Gemini Charon request for the
   long take), and a cut under 90 s is made from the same take for Facebook and Instagram (the 90 s Facebook Reels limit, stand-out rule 5,
   binds only that cut). In `meta_queue.json` the long file goes in `yt_video` (read by tools/yugyogii/yt_upload.py; without it YouTube gets `video` as before) and the short file in `video` for IG/FB.
   E3 (80-120 s vs 42-46 s, decide 2 Jan) keeps running on Facebook and Instagram only; it no longer sets the YouTube length.
2. **Hook: the story starts in second 1.** The first spoken line and the frame-0 text name a known figure and the surprising fact
   ("क्या आप जानते हैं कि हनुमान जी का एक पुत्र भी था?"), with no greeting, channel intro or context first. Stand-out hook kinds (a)-(c) stay.
3. **One recipe for 20 YouTube uploads.** The recipe = fix 1 + fix 2 + fix 4, one look (the look the 27 Dec evening remake review keeps), one
   title pattern (Hindi question or claim + English keyword tail; no #shorts, see growth fix 9) and an 800-1,500 character description that retells the story.
   - It starts with the first new reels after the queue ends: **slots from Sun 27 Dec**, so the 27 Dec remake review picks the look first
     and that test is read on clean data. 20 uploads at 2 a day run to about 5 Jan; the Reviewer reads them 7 days after the 20th (about 12 Jan).
   - While the 20 run, **no new test changes the YouTube reels**: not the debate-hook test proposed for 28-29 Dec (it waits until after the 20,
     unless Sid makes it the recipe's opening for all 20), and not a new hook, cover or slot rule. The Reviewer holds any that would.
   - **Three additions from the dog story (21 Dec 2026; baseline in `reviews/baseline-2026-12-21-yt-dog-v2.md`).** That upload
     (long-kutta-dharma-v2) held 84% of its 2:29 but 25% swiped away, views flattened after half a day and it gained 1 subscriber.
     So every recipe upload from the 27 Dec slots also has:
     (a) **a share ask at the emotional high point** in the middle of the story (one short spoken line plus an on-screen pill,
     e.g. "ये कथा उसे भेजिए जो वफ़ादारी को सबसे ऊपर रखता है"), as well as the end-of-video ask, because the last ~20 s lose viewers;
     (b) **the strange fact itself in the first 2 seconds**, as a picture and on-screen words, not only spoken; target 80%+ stayed to watch;
     (c) **this video as the model**: its length (2-2.5 min), pace, voice and look.
     (d) **A one-line ending (Sid, 21 Dec: "Add it to the recipe").** In the dog video the "हमारी सीख" line starts at 2:09 and the
     retention curve falls from about 80% to about 40% from there to the end (lesson 8 s, then a 10 s pet question). So: end on the story's
     last strong picture (e.g. the dog turning into Dharma); one lesson line of under 5 seconds, said over that picture and joined to the
     share ask ("ये कथा उसे भेजिए जो..."); then the comment question and the follow pill. No "सोचिए..." explanation tail, no separate
     subscribe sentence; everything after the story's last beat fits in about 10 seconds.
     The 20-upload count starts with the first 27 Dec slot; the 18-20 Dec long cuts are the pilot and the baseline. Already scheduled
     uploads are not changed.
   - **Pass mark for the 12 Jan read (Sid, 26 Dec 2026: "Yes to both"), fixed before any number is in.** Count the 20 recipe videos over 600 views:
     **0 or 1 = the recipe stops.** The Reviewer's own reading of the rest, not a rule from Sid: 2 to 7 = no clear difference from before (our Shorts since
     26 Nov passed 600 views 7 times in 31, so 4 or 5 in 20 is our normal); 8 or more = it works. The 6 to 15 Jan videos don't count among the 20.
   - **Slot change inside the 20 (Sid, 31 Dec 2026, from YouTube's viewer graph).** The five morning uploads of 1 to 5 Jan moved from 7:30 AM to 1 PM (5 Jan: 2 PM), YouTube only.
     Read three groups apart: 7:30 AM (27 to 31 Dec, 5 videos), afternoon (1 to 5 Jan, 5), 7:30 PM (10). The stories differ too, so a gap between groups is a hint, not proof. The pass mark above is unchanged.
   - **Early warning check, Sat 2 Jan 2027 at 10 AM IST (Sid, 21 Dec: "Add the 2 Jan check").** A Claude Duet routine reads only the
     swipe-away share and average % viewed of the recipe uploads that are 48 h or older (about 10 by then) and compares them with the
     YouTube Shorts from before 27 Dec and the dog-story baseline. Only if most of the recipe uploads are clearly worse does the recipe stop for rework; otherwise
     nothing changes and the full read stays around 12 Jan. It is a check, not a test: it changes no reel.
   - Hit rule 2 still applies inside the recipe (a hit's kind of idea is reused for the next 5 topics); hit rule 3 is why nothing is judged before ~12 Jan.
4. **Topics: proven stories only.** Each topic has already reached 1M+ views on another channel in the niche (the Researcher's list), told with our own
   script, art and Charon voice, never their footage. Sources and "लोक कथा"/"मान्यता" labels as before.

## Growth fixes 5-10 (Sid, 21 Dec 2026: "Start fixes 5 to 10")
The rest of the first Researcher/Reviewer fix list (`teams/yugyogii/research/2026-12-17-niche-research-and-review.md`; there they are
fixes 2, 6, 7, 8, 9 and 10). Drafts and the role log: `teams/yugyogii/drafts/2026-12-21-fixes-5-10/` and
`teams/yugyogii/ROLE_LOG_fixes-5-10-2026-12-21.md`. Where an older line in this file differs, this section wins.
Live channel changes (names, bios, descriptions, a new test) still wait for Sid's own yes to each one.
5. **YouTube first (in force).** The money goal is the YouTube early tier (500 subscribers plus 3M Shorts views in 90 days
   or 3,000 watch hours), not Facebook Stars. New Hindi mythology channels break out on YouTube from one or two
   2-3 minute Shorts; most of our Facebook reels hold viewers 3-4 s. So for every new story the YouTube long cut is made, reviewed and
   voiced first, and the under-90 s Facebook/Instagram cut is taken from that take. Posting does not change: 2 a day on all
   three platforms, same routes, same slots. Stars stays a side goal that only a hit or a push to real people can move.
   The Analyst leads every report with YouTube views, subscribers gained and Shorts views over 90 days.
6. **Instagram-native test (waits for Sid's yes).** 5 reels, family argument on screen answered from scripture, 850-1,000
   character caption, 5 hashtags, 13:00 IST Sun 3 to Thu 7 Jan 2027, Instagram plus the usual Facebook cross-post, never
   YouTube (so the recipe freeze holds). Read Sun 10 Jan, 6 PM IST (moved from 14 Jan, Sid 25 Dec) on Instagram shares + saves and profile visits per 1,000 views.
   Plan and first draft: `drafts/2026-12-21-fixes-5-10/IG_NATIVE_TEST.md`.
7. **One name everywhere (waits for Sid's yes).** The YouTube title already reads `YugYogii`. Facebook Page name `YugYogi`
   becomes `YugYogii`; Instagram keeps `yug.yogii` and its name field `YugYogii | पौराणिक कथाएँ`. All three bios drop
   "60 सेकंड में" and the ended series. Exact copy: `drafts/2026-12-21-fixes-5-10/PROFILE_COPY.md`.
8. **Profile pull (live, read-only).** `tools/yugyogii/profile_pull.py` runs in the daily insights job and writes
   `data/analytics/yugyogii-profiles-latest.json`: our three profiles and the niche accounts' public fields, plus a
   name check. The Reviewer audits profiles from it. Highlights, pinned posts and YouTube links are not in any official
   API, so those stay unchecked unless Sid looks.
9. **YouTube text (in force for new packs).** Every YouTube pack written from 21 Dec: title = Hindi question or claim + 🚩 +
   English keyword tail; description 800-1,500 characters that retells the story, with the source and AI lines;
   **9-12 hashtags** (Hindi and English, the story's figures first). This finishes the recipe's own title and description line
   (growth fix 3), so it is not a new test: only 2 of the 20 recipe uploads are out. Already live or scheduled videos are
   not edited.
   - **#shorts (24 Dec 2026):** the shipped packs (Rudra, Ketaki, Ram naam, Udupi and batch 1) carry no #shorts, and YouTube files a vertical
     video under 3 min as a Short anyway, so the title pattern no longer asks for it. Batch 2 matches batch 1.
   - **Story's name in English (Sid, 24 Dec 2026: "Batch 2 only"):** from YouTube recipe batch 2 (30 Dec slots on), the English keyword tail
     names the story's main figure in Roman letters, the way people search ("Sampati Jatayu Story", "Shishupal Vadh, Mahabharata",
     "Shanta, Ram's Sister"), title 100 characters at most. Batch 1 (27-29 Dec) and anything already uploaded keep their titles (freeze to ~12 Jan).
10. **The Facebook bars are dropped as targets (in force).** 265 (19 Dec) was missed, and the Page was still at 139 on 21 Dec
    with 0-1 follows a day, so 390 and 500 are out of reach and Stars cannot open in January. At this pace it does not open in
    February either. The 26 Dec "tell Sid" rule is met: the 18 and 21 Dec huddle reports said so, and the 21 Dec fixes report says it again. Reports keep the Page follower count
    as a number to watch, not a bar.

## Debate hook: who was right (Sid, 17 Dec 2026: "Add it")
From the Kathayan Abhimanyu reel Sid shared (Instagram, 29 Nov 2026: 1,449,959 plays, 38,439 likes, 204 comments). Log: teams/yugyogii/ROLE_LOG_debate-hook-2026-12-17.md.
1. **Hook kind (d), added to stand-out rule 1:** frame 0 and the first spoken line ask who was right, or who is to blame, between two figures
   viewers know ("अभिमन्यु की मौत का दोषी कौन: जयद्रथ या द्रोण?", "राम सही थे या ग़लत?"). It also meets growth fix 2: the story starts in second 1.
2. **The same choice closes the reel and is the first comment**, numbered (stand-out rule 3): "1 जयद्रथ 2 द्रोण 3 दोनों".
3. **Story:** a moment of conflict in the Ramayana or Mahabharata, told through 3-4 little-known facts that each say who did what, with a
   consequence at the end that leads to the next story. Both sides get a fair line before the question. Sources as before; a folk story says
   "लोक कथा" on screen and in the caption (stand-out rule 6).
4. **Instagram caption tells the whole story:** line 1 = the question and the numbered choice; then 3 short paragraphs; then "📖 स्रोत: ..."
   with the AI line; then 5 hashtags (Hindi and English); then the follow line. Facebook and YouTube keep their current formats.
5. **When:** a test, not a channel-wide change. Growth fix 3 holds the 20-upload recipe (27 Dec to ~5 Jan) free of new tests, so the test
   runs in the first slots after the ~12 Jan read: 2 reels (drafts in episodes/debate-abhimanyu and episodes/debate-panch-baan), long YouTube
   cut plus a short FB/IG cut from the same take. Judge at 7 days against our normal: real viewer comments per 1,000 views, IG saves and
   shares, follows. Only Sid can move it earlier by making it the recipe's opening for all 20. Every reel still needs Sid's posting OK.
6. **Reality check:** the source reel got about 1 comment per 7,000 plays, so its reach came from the story, not the question.
   Topic choice (growth fix 4) still matters most.

## YouTube redo from 18 Dec (Sid, 17 Dec 2026: "redo the yt videos with the new rules ... start working from today")
- The Reviewer pulled 10 weak YouTube items from 18 Dec (`reviews/review-2026-12-17-yt-schedule.md`); they carry `yt_hold` (YouTube only, FB/IG unchanged). Deletion waits for Sid's yes.
- Long cuts (fix 1) of the 7 evening remake topics are made in slot order and each takes the earliest open YouTube evening slot; approved ones go in `yt_queue.json`, and that topic's YouTube short gets `yt_hold`.
- (Changed 21 Dec: the 20-upload count starts with the first 27 Dec slot; the 18-20 Dec long cuts are the pilot and baseline. See growth fix 3.) Kept shorts don't count; the read is 7 days after the 20th recipe upload. The 27 Dec review reads the evening remake test on FB/IG.

## 9/10 gate for every video and its kit (Sid, 18 Dec 2026: "Always ensure the script and video with it's kit reaches atleast a 9 before we finalize it")
Nothing is finalized, and nothing goes to Sid for his posting OK, until the script, the rendered video and its kit
(title, cover, description, first comment, CTA) each score **at least 9 out of 10**.
- **Who scores:** the Independent Reviewer (role 9 in `AGENTS.md`), never the role that wrote or made the piece.
  The reviewer scores the rendered video itself (first frame, contact sheet, the audio), not only the script.
- **Rubric (score each 0-10; the piece's score is its LOWEST item, so every part must reach 9):**
  1. Hook: the story's strangest fact in the first 3 s, with no intro and no filler line anywhere in the first 15 s (e.g. "पूरी कथा सुनिए").
     For YouTube recipe uploads (from 27 Dec): the fact is shown as a picture and on-screen words in the first 2 s.
  2. Pacing: every line moves the story; no sermon or explanation stretch in the middle.
     Question chain, for scripts written after the ~12 Jan read (Sid, 24 Dec 2026: "After the read"): every line answers the viewer's last
     question and opens a new one (e.g. "ब्रह्मचारी हनुमान जी का पुत्र कैसे?" > पसीने की बूँद > मकर > पाताल का द्वार). Scored inside this item.
     Not applied to the 20 recipe uploads, the ten 6 to 15 Jan videos or anything already queued.
  3. Shlokas: one at most, unless the story is the shloka; quoted only with its source.
  4. Visuals: the first frame grabs on its own, images match the line spoken, characters look the same in every shot, no repeats.
  5. Voice and sound: Gemini Charon, steady pace, clean pronunciation, and a **passed sound report** (section "Sound check" below).
     No passed report = this item can't score above 5, so the piece can't reach 9. The Reviewer adds what the report can't judge: acting, mood, effects.
  6. Cover: readable inside the centre 1:1 square at phone size; text, faces and key object inside it.
  7. Title and description: the hook in plain words, source cited, AI line present.
  8. First comment and CTA: a question that invites a reply; the CTA spoken in the voice and shown on screen.
     For YouTube recipe uploads (from 27 Dec): also a share ask at the story's emotional high point, mid-video; the ending is the story's
     last picture with one lesson line under 5 s joined to the share ask, and everything after the last story beat fits in about 10 s.
  9. Sounds like a person (Sid, 26 Dec 2026: "Yes, add it"): the Hindi script, read aloud by the Reviewer before it is voiced, sounds like
     someone telling the story. Marks go down for stock phrases, formal Hindi nobody speaks, line after line of the same length or shape,
     a moral explained twice, and empty build-up lines. Judged by reading, never by an AI-detector score (unreliable, more so in Hindi).
     Under 9: name the line and send it back to the writer. The AI label stays on every video whatever this score is.
     For new scripts from the 6 Jan slots on; queued videos are not re-scored.
- **Fact-check first (Sid, 26 Dec 2026: "Yes, do all three"):** the Fact-Checker (role 10 in `AGENTS.md`), who is neither the writer nor the
  Reviewer, passes the piece before the Reviewer scores it. It is pass or fail on top of the scored items, and a 9 never overrides a fail.
  1. **When:** the script and kit text before the voice is made; the on-screen words, captions, cover and first comment again on the final kit.
  2. **What:** every claim, one by one: who did it, where, how many, which book and chapter. Hindi and English lines are both read, and the
     hook line and title are held to the same standard as the story ("sabse pehle", "sirf", "kabhi nahin" need a source that says so).
  3. **Against what:** the text or a full translation, opened. A web article counts only as a second source and is named as one.
  4. **Folk tales and beliefs** pass when they are marked "लोक कथा" or "मान्यता" on screen or in the voice, and in the description.
  5. **Never** invent a shloka, verse number or source, or fill a gap from memory. If the source can't be opened, soften or cut the claim.
  6. **Fail = back to the writer** with the claim, what the source says and the smallest fix; then the changed lines are checked again.
  - Record in the piece's `ROLE_LOG.md`: claim, source opened, pass / fail / couldn't check.
- **Record:** the score for each item and one line of reasons go in the piece's `ROLE_LOG.md` (and the posting pack's top line).
- **Under 9:** the piece goes back to the role that owns the weak item for rework, then is scored again. It never goes to Sid below 9.
- **Already scheduled items:** this gate applies from 18 Dec to everything not yet sent to Sid. Items Sid has already approved
  or that are scheduled are not changed, pulled or re-uploaded unless Sid says so.
- This tightens the older "Quality bar" self-score below: a self-score no longer counts; only the reviewer's score does.

## Sound check on every video (Sid, 28 Dec 2026: "Sound hearing check sud be deeply implanted for all videos for channel")
Every new YouTube, Instagram and Facebook video needs a passed report in `teams/yugyogii/sound/<episode>.json` before it is scored, sent to Sid or queued.
- **How it gets there:** the puppet render writes it by itself. Otherwise start the **yugyogii-sound** workflow with the episode name
  (`gh workflow run yugyogii-sound.yml -f episodes="yt-x evening-x"`). A queue change on main also checks any new entry that has no passed report.
- **What decides:** measured faults in the finished file, against the voice take and its original recording: clicks, voice drops and cut words, music or effects over the voice, sudden loud
  bursts, clipping, silence at the start, end or middle, wrong loudness, one side missing, voice out of step. These can't be waved through: fix the sound.
- **Words:** a free AI that never sees the script writes down each line through the music. It catches a wrong, missing or swapped phrase; it does not notice a cut or
  drowned word (28 Dec test: it filled in all six), so never use its pass as proof that the sound is clean. A line that doesn't match goes back to the Editor, or the
  Independent Reviewer listens and clears it with a reason: `sound_check.py clear <episode> "Reviewer: <what is heard>"`.
  "NOT RUN" means the free daily limit is used up or the AI was busy: start the workflow again after 13:30 IST, when the limit resets. Check one or two videos at a time.
- **It can't be skipped:** queue_long.py and swap_recut.py refuse the video, and meta_post.py and yt_upload.py don't post it (they open an issue instead). A re-render
  needs a new check, because the report is tied to the exact file. Videos queued before 28 Dec are listed in `sound/exempt.json` and are not affected; add nothing to that list.
- **It proves itself:** every run first plants 15 faults in a good soundtrack and stops if it misses one (`tools/yugyogii/test_sound_check.py`).
- **It can't judge** whether the voice acts well, the music fits or an effect sounds cheap, and faint clicks or light clipping can slip by. The Reviewer's and Sid's ears still count.

## Posting times follow the viewers, day by day (Sid, 31 Dec 2026: "we always follow the time viewers are more day wise for all days if required different time each day we keep it a recurring activity")
YouTube only. Source: Studio, Audience, "When your viewers are on YouTube" (last 28 days, IST), graph of 31 Dec 2026. Whoever queues a video takes its YouTube time from this table:

| | Sun | Mon | Tue | Wed | Thu | Fri | Sat |
|---|---|---|---|---|---|---|---|
| Afternoon | 13:00 | 13:00 | 14:00 | 15:00 | 13:00 | 13:00 | 13:00 |
| Evening | 19:30 | 19:30 | 19:30 | **20:30** | 19:30 | **20:30** | 19:30 |
| Busiest hour on the graph | flat, 11:00 to 22:00 | flat, 19:00 to 22:00 | 20:00 | 21:00 | 20:00 to 21:00 | 21:00 | 20:00 to 21:00 |

- **How the times are set:** afternoon = the first hour from 1 PM on in the second-brightest shade. Evening = about half an hour before the busiest hour (our choice, not YouTube advice), 7:30 PM where the evening is flat. No YouTube upload before 9 AM.
- **Which videos:** those not queued yet. A queued video keeps its time unless Sid moves it. When Sid okays the ten January videos, YouTube on 6, 8, 13 and 15 Jan is 20:30 and the other six days 19:30; their reels stay at 19:30.
- **Once a month, on the 28th:** Sid gets a reminder and sends the graph (it covers 28 days, so weekly looks would mostly show noise). Move a day only when its busy hour has moved by an hour or more. Write the graph's date here each time, also when nothing moves. Only Studio shows this graph (no API gives it), so if it doesn't come that month, keep the table and say so.
- **Instagram and Facebook** keep their times and go by our own results: the graph is YouTube's, and Instagram gives follower hours only from 100 followers. **AMM** isn't covered (US viewers).
- **Reality check:** YouTube says on the same screen that publish time isn't known to affect a video's long-term performance. Compare videos at the same age, and don't credit the hour for what the story did.

## Niche Researcher and Independent Reviewer (Sid, 17 Dec 2026: "Add the roles")
Roles 8 and 9 in `AGENTS.md`, added after Sid asked for a researcher and an independent reviewer who study the whole
niche and check this team's strategy.
- **Niche Researcher:** every Monday, `teams/yugyogii/research/niche-YYYY-MM-DD.md`. Reports to Hanuman.
- **Independent Reviewer:** every Friday and before any new test, `teams/yugyogii/reviews/review-YYYY-MM-DD.md`.
  Reports to Hanuman and Sid, not to Mahadev. Mahadev answers each item on its fix list (do, test or reject, with the reason).
- **Fact-Checker (role 10, added 26 Dec 2026):** every piece before the 9/10 gate. First run, on everything queued that day:
  `teams/yugyogii/reviews/fact-check-2026-12-26.md` (report only; a queued video changes only on Sid's yes).
- **First run (17 Dec 2026):** `teams/yugyogii/research/2026-12-17-niche-research-and-review.md`. Its fix list is a proposal:
  nothing in it changes a live channel, the queue or the rules above until Sid says yes to that item.

## Sid's rules (change only with Sid's yes)
- Structure: hook question(s) → build → curiosity cut → final punch.
- Topics tied to Hindu calendar days and festivals, or current trends that fit the channel. Facts must be accurate and respectful; cite the scripture or source; never invent shlokas or stories.
- AI images + code animation, AI Hindi voice, auto-drafted Shorts that **Sid approves before publishing**.
- Voice: human-sounding storyteller, rising and falling pitch is wanted, accurate pronunciation. **Speed must stay steady for the whole Short; never speed up mid-video. Check per-line speed before every delivery.**
- Images never repeat and must match the line being spoken; professional images, editing and transitions.
- **No live run until a Short rates at least 9/10.**
- Zero tool budget: free Kaggle GPU for images; no card, no top-ups.
- One Short/Reel every day, posted to YouTube, Instagram and Facebook (after Sid's approval).
- **YouTube route (Sid, 15 Dec 2026: "Build direct upload")**: YouTube Shorts go straight to YouTube from `.github/workflows/yugyogii-youtube.yml` (tools/yugyogii/yt_upload.py), not Buffer, so 2 a day can go out. A meta_queue.json entry with `yt_description` is uploaded up to 48 h ahead as private with publishAt = its slot (AI label on, cover as thumbnail); set_thumbs.py posts the first comment once it is public (pinning is Sid's tap in Studio). Instagram and Facebook stay on meta_post.py. Buffer is no longer used for YugYogii YouTube.
- Publishing route (Sid, 4 Dec): **Buffer free plan** for YugYogii's YouTube (replaced 15 Dec, line above) and Instagram (2 of the 3 slots; the third is AMM YouTube). Facebook copies come from Instagram's own share-to-Facebook setting, not Buffer. Queue only after Sid approves. If Buffer isn't connected yet, deliver the file and posting pack to Sid.
- **Current series: Ravana (running, per Sid 3 Dec 2026).** 4 episodes posted by 3 Dec (real name, nine heads and Brahma's boon, taking Lanka from Kubera, and episode 4, Mandodari, posted 3 Dec; check its 48-hour numbers on 5 Dec). Hanuman decision 3 Dec: wrap Ravana in 2 more episodes (Fri 4 and Sat 5 Dec, 6 total) unless Sid sets another length. Its Shorts lifted views (+27% week on week) but likes fell and comments dropped to zero, so every episode must end on a question that invites comments and a hook into the next episode.
- **Next series (queued): Hanuman, "हनुमान: अनसुनी कथाएँ"**, picked 3 Dec as the best-converting character; episode 1 draft is in teams/yugyogii/drafts/2026-12-03/pack.md. Length (Sid, 10 Dec 2026): raised from 7 to 40+ episodes; the 7-episode plan and the 22 Dec finale no longer apply. Ep 1 aired 9 Dec 19:30 IST. Series plan drafted 10 Dec in teams/yugyogii/SERIES_hanuman.md (43 episodes, Tue/Thu/Sat 19:30 IST, proposed for Sid's approval); cadence and the episode list are Mahadev's to propose in the next huddle (stories need Valmiki sarga-level sources, lok katha labelled).

## First run tasks
1. Inventory: list the 18 existing videos (Windsor), find the top 3 by engaged views and like rate, and work out what they share.
2. Find out how the existing Shorts were made and whether that pipeline still runs; report gaps as setbacks only if they block daily output.
3. Choose the character series and draft the intro Short.

## Reach plan (owned by Mahadev, revise weekly)
- The channel with the most traction (best like rate and engaged-view share of the three): double down on whatever its top videos share.
- Post before major festival days (search spikes the day before and the morning of).
- Series format so viewers come back for the next episode; end each Short on a question for comments.
- Facebook Page: same Short plus a Hindi caption; Facebook audiences for devotional content can be large.
- Next scripts: start from templates 1 to 4 in the Hook library tab of the Claude Doc "Traction plan: YugYogii, AMM and Mira Noir" (13 Dec 2026). Verse-check every claim per teams/yugyogii/HANUMAN_SERIES_RULES.md, no astrology predictions; template 4's part-number A/B is superseded: from 14 Dec no part has "भाग N" up front (Traction plan in force, item 2).

## Quality bar
(Superseded 18 Dec by "9/10 gate" above: the Independent Reviewer scores, not the maker.) Self-score ≥ 9/10 against: hook in the first 2 s, steady voice speed, no repeated images, accurate facts with source, clean Hindi on-screen text.

## Current numbers (25 Nov 2026, last 30 days)
YouTube: 1,465 views, 647 engaged, 317 min watched, 59 likes, +2 subs (40 total, 18 videos). Facebook: 0 followers, 306 impressions, 80 video views.

## Open (5 Dec): Hanuman Ep 1 images
3 of 18 stills done (01a weak: redo; 01b ok; 02 good). The free Hugging Face GPU quota ran out on 03a. Resume the 15 pending images
(list in episodes/hanuman-01/images/PROVENANCE.md, with the stronger Bal Hanuman prompt) at the next huddle once the quota
refills, then the first render. Lasting fix: Kaggle free GPU (30 h/week) needs Sid's one-time Kaggle API key as a repo secret.


## Daily cadence and pre-upload check (Sid, 10 Dec 2026)
- Hanuman series posts DAILY at 19:30 IST (superseded 12 and 14 Dec: 2 reels a day, see Traction plan in force; gates in teams/yugyogii/PRE_UPLOAD_CHECK.md). Series plan: teams/yugyogii/SERIES_hanuman.md.
- Before every upload Mahadev runs teams/yugyogii/PRE_UPLOAD_CHECK.md: read all previous episodes' results, diagnose, change title/hook/description/tags/hashtags/caption/time for UPCOMING uploads on that basis, backed by official platform guidance (YouTube, Meta) linked in the ledger. Published or scheduled posts are never touched.

## YouTube agent skill (Sid, 24 Dec 2026: "Install this skill for all channels")
Skills in `.claude/skills/yt-*` (notes in `.claude/skills/README.md`).
- **Not on the 20 recipe uploads (27 Dec to ~5 Jan, batch 1 queued and batch 2 still to write):** the recipe freeze (growth fix 3)
  holds, so their scripts, titles and format stay as the recipe says. Starts with the first YouTube pack written after the ~12 Jan read (Sid, 24 Dec 2026: "Start after 12 Jan").
- **From then, as advice to the maker, never as a score:** `yt-package` rules (subject inside the first 40 characters for the mobile feed,
  cover words differ from title words), `yt-script` first-15-seconds shape, `yt-shorts` picking rules when a long cut is clipped.
  The 9/10 Reviewer gate still decides.
- **Never** `hookscore.py` or `title.py` on Hindi text: they read English only and give wrong scores.
- **Analyst and Reviewer, now (read-only):** `yt-retention` reading (hook leak, cliffs, slide) on YouTube retention data, and the
  `yt-audit` "one fix" format for the Friday review. These don't change any test video.
- Not used: `yt-plan` (2 a day stays), `yt-chapters` (Shorts don't show chapters), `yt-edit` (Charon voice, no dead air).
