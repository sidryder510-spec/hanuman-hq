# Learning ledger — yugyogii

Newest first. One entry per piece or per analysis. Format:
```
## YYYY-MM-DD — <piece or analysis>
Hypothesis: what we changed and why it should beat the last piece
Result (48 h / 7 d): numbers, sample size
RCA: root cause
Lesson: what we keep, drop or test next (with source link if learned from research)
```

## 2026-12-04 — Ravana ep 5: Vali carries Ravana round the four oceans (Valmiki, Uttara Kanda 34)
Hypothesis: ending on a direct choice question ('दोस्ती या बदला?') plus a finale tease lifts comments, which fell to zero on eps 1-4.
Hanuman decision: Ravana ep 5 takes today's slot; the Utpanna Ekadashi Short is dropped (one Short a day). Ep 4 was Mandodari (Sid, 4 Dec), so ep 5 (Vali) does not repeat it.
Result: pending (Sid's approval, render).

## 2026-12-03 — Series pick: Hanuman, 'हनुमान: अनसुनी कथाएँ'
Hypothesis: Hanuman is our best converter (72.9% viewed, 12.8 likes per 100 views) and leads niche breakouts; a 9-episode series ending on Hanumad Vratam (22 Dec) builds return viewers. Episode 1 hook: 'देवराज इंद्र ने एक नन्हे बालक पर वज्र क्यों चलाया?' (Valmiki Ramayana, Kishkindha 66, Uttara 35-36).
RCA: topics chosen for curiosity not devotion, and endings give no reason to comment or return; the Ravana Shorts brought views (+27%) but likes fell 54% and comments went to zero.
Correction (Sid, 3 Dec 21:49): the Ravana series is still running, so Hanuman is queued as the NEXT series, not started now. Hanuman decision: Hanuman confirmed as next. 90-second test (Ep 7) goes to Sid, since the under-1-minute rule is his.
Result: pending (Sid's approval; voice and visuals not yet rendered).

## 2026-11-25 — Baseline (Windsor, last 30 days)
Set up by Hanuman. See teams/ file for the baseline numbers. No pieces logged yet under the Tridev system.

## 2026-12-05 — Ravana ep 6 (finale): three curses (Valmiki, Uttara Kanda 16, 17, 26)
Hypothesis: a one-number comment question (1, 2 or 3) with a pinned comment finally produces comments; a Hanuman tease at the end moves viewers to the next series.
Judged at 48 h: 3+ comments, 30+ likes per 1,000 views, 50%+ viewed (sample under about 100 views is not evidence).
Hanuman decision: held as draft (self-score 8.5 is below the 9/10 rule); Vedavati-as-Sita clause cut as unverified; Nalakubara beat needs verse check.
Result: pending.

## 2026-12-06 — Ravana ep 6 held again; Hanuman Ep 1 no-go for 8 Dec as it stands
Hypothesis: numbered answer (1/2/3) plus pinned legend and Hanuman tease finally earns comments; hook "रावण का अंत किसने लिखा?".
Result (48 h / 7 d): pending (not rendered; nothing posted 5 or 6 Dec).
RCA: single-point image pipeline (free HF GPU quota out, no Kaggle key), zero banked episodes. YouTube flat (2,658 vs 2,684), Facebook down.
Lesson: bank finished episodes before the series starts; Ep 1 needs trim to about 130 words and a 5-word hook, and Sid's OK on length. Verify Nalakubara (Uttara 26) and Vedavati setting before any render.

## 2026-12-07 — Hanuman Ep 1 slips to Thu 10 Dec; ep 6 correction
Correction to 6 Dec entry: Ravana ep 6 (finale) went out 6 Dec 19:29 IST (via network, Buffer list); only 5 Dec was skipped.
Hypothesis: 5-word "why" hook ("इंद्र ने वज्र क्यों चलाया?") paid off by about 20 s + Ep 2 question beats Ravana eps (47-55% viewed, near-zero comments). Judge at 48 h / 7 d: 60%+ viewed, 3+ comments, 40+ likes per 1,000 views, +2 subs (under 100 views = no conclusion).
Result: pending. Images 2 of 17 exist; Kaggle kernel sat QUEUED (6 Dec) until timeout; cause unverified (possibly GPU queue or account verification).
RCA: views are spike-driven (3 days = about 69% of 28-day views); the 960 vs 4,404 headline is partly a data-window artefact (daily rows stop 3 Dec). Zero banked episodes is the root cause of skipped days.
Lesson: ep 6 audio says "मंगलवार से हनुमान" and cannot be edited, so pin a corrected date; bank 3 episodes of stills in one Kaggle run once it works. Verify Valmiki verses (Kishkindha 66, Uttara 35-36) before render; Airavata is four-tusked, not six.

## 2026-12-08 — Kaggle failure read; Hanuman Ep 1 still NO-GO
Hypothesis: same as 7 Dec (5-word "why" hook, Ep 2 question, numbered pinned comment). Judge at 48 h / 7 d: 60%+ viewed, 3+ comments, 40+ likes per 1,000 views, +2 subs (under 100 views = no conclusion).
Result: pending; nothing posted 7 Dec. YouTube 974 vs 3,118 views, Facebook 855 vs 840 impressions, 239 vs 320 video views.
RCA: kaggle-probe.txt shows both kernels ERROR with CUDA out of memory on a 14.56 GiB GPU (correcting the "stuck QUEUED" note). Only 3 stills exist; no banked episodes.
Lesson: read the log before blaming the queue; stills need smaller resolution or lower memory use (Sid's go, touches tools/). No public date for Ep 1; Wed 9 Dec noon stills checkpoint, fallback Sat 12 Dec.

## 2026-12-09 — Hanuman Ep 1 airs 19:30 IST; Shani Margi queued 10 Dec; Ep 2 planned
Hypothesis: 5-word-style "why" hook ("इंद्र ने वज्र क्यों चलाया?" family) paid off by about 20 s, numbered pinned comment and Ep 2 tease beat Ravana (47-55% viewed, near-zero comments). Judge at 48 h (11 Dec 19:30 IST) / 7 d (16 Dec): 60%+ viewed, 3+ comments, 40+ likes per 1,000 views, +2 subs (under 100 views = no conclusion).
Result: pending. YouTube 7d 369 vs 3,191 views; Facebook 853 vs 784 impressions, 239 vs 296 video views.
RCA: no banked episodes; Kaggle OOM route replaced by the code-drawn puppet engine, which rendered Ep 1 and the Shani Short.
Lesson: Airavata drawn with six tusks (should be four) in the scheduled Ep 1; fix in the puppet kit for later episodes (Sid's go, tools/). Verse-level numbers (Kishkindha 66, Uttara 35-36) unverified. Shani Short queued without a recorded approval; Sid asked. Shani direct 11 Dec about 05:00 IST (Drik Panchang, New Delhi) verified.

## 2026-12-10 — Ep 2 (शक्ति क्यों भूल गए) drafted; Shani Short live 07:31 IST
Hypothesis: 6-word "why" hook matching the Ep 1 tease, paid off by about 35 s, plus numbered pinned comment beats Ravana (47-55% viewed, near-zero comments). Judge at 48 h / 7 d: 60%+ viewed, 3+ comments, 40+ likes per 1,000 views, +2 subs (under 100 views = no conclusion).
Result: Ep 1 about 11 h of data, no conclusion. YouTube 7d 569 vs 3,105 views; Facebook 1,089 impressions, 262 video views.
RCA: Ravana spike rolled off; zero banked episodes; single image pipeline.
Lesson: Shani Short went out with no recorded approval and at 07:31 not 19:30 IST; ask Sid. Ep 2 not queued before Sid approves script and hook; verse check before render; no "verse pending" note in public captions.

## 2026-12-10 (update from Sid, live)
Sid confirmed the Shani Margi Short had his OK. Sid raised the Hanuman series from 7 to 40+ episodes. Consequence: a 40+ list of story topics is needed (each with a source), and the single-night puppet kit must be reusable per episode.

## 2026-12-10 (update 2 from Sid)
Daily cadence decided (19:30 IST); pre-upload performance check made standing (teams/yugyogii/PRE_UPLOAD_CHECK.md). Daily pace needs a bank: Ep 2 not yet scripted or approved, so Sat 12 Dec still depends on Sid's approval by Fri 18:00.

## 2026-12-11 — Part 3 (देवताओं के वरदान) drafted
Hypothesis: opening with Part 2's own closing question and a 1/2/3 comment ask gets more comments than earlier parts. Judge at 48 h (13 Dec 19:30 IST) and 7 d: 3+ comments, 60%+ viewed, 40+ likes per 1,000 views, +2 subs (n<100 = no conclusion).
Result (48 h / 7 d): YouTube 7d 571 vs 3,053 views, 44 subs; per-video rows for Parts 1-2 and Shani missing.
RCA: Ravana spike rolled off; no new-series evidence; no banked episodes.
Lesson: SERIES_hanuman lists Surasa as Ep 3 but Part 2 promised the boons, so boons = Part 3, Surasa = Part 4. Verse check before approval ask; no date promise in pinned comments; approval deadline 17:30 IST.

## 2026-12-11 — Part 3 rendered, waiting for Sid's OK
Script verse-checked (Uttara Kanda 36, Shastri translation); 117 words; video 52.8 s, -15 LUFS; role log in teams/yugyogii/episodes/hanuman-03/ROLE_LOG.md, posting pack in PUBLISH_PACK.md.
Learned: the Gemini TTS free tier allows about 10 requests a day, so one failed 12-line take uses up the day. Next time: count words against the cap before the first take (about 2.1 words/s for Charon here), and voice the next part a day early. This cut uses the free edge-tts Madhur voice; QA 8.5/10 because the narrator differs from parts 1-2.
Puppet Shorts now render on GitHub (yugyogii-puppet.yml, free): commit episodes/<id>/puppet.txt with the comp id.

### 2026-12-11 — Part 3 scheduled
- Sid picked option 1 (Madhur voice, post tonight). Buffer YouTube Short scheduled 19:30 IST (post 6b1bd375dbdd42ce3add06a9), category 24, AI-generated flag on.
- thumbs.json and meta_queue.json entries added. The Meta Page token expired 10 Dec 16:00 UTC, so IG/FB reels post only once Sid renews META_PUBLISH_TOKEN_YUGYOGI (the script skips an entry more than 6 h past its slot).
- 11 Dec 16:54 IST: Meta wants a computer to renew the token, so Sid posts Part 3 to Instagram by hand at 19:30 with Share to Facebook on. On his word, hanuman-03 taken off meta_queue.json so a later token renewal can't post it twice.

## 2026-12-11 — Voice lock and 42-46 s test (Sid, 20:15-20:56 IST)
Hypothesis: shorter parts (42-46 s) hold a larger share of the video watched than the 50-58 s parts; one narrator (Charon) keeps the series consistent.
Result (own data, IG/FB insights, 11 Dec): IG avg watch as share of length: Ravana 2 and 3 (42-45 s, Madhur) 42% and 41%; Ravana 4-6 18-29%; Part 1, Part 2, Shani (50-58 s, Charon) 15%, 18%, 20%. IG likes per view: Charon parts 4-6%, Ravana 1-3%. n is 6 vs 3 at 130-1,500 views: direction only.
RCA: voice, length, format (AI stills vs puppet stage), topic and timing all changed together, so voice cannot be isolated. Part 3 (Madhur) was published 11 Dec 19:30 after the Gemini quota ran out; Sid: very slow, pronunciation errors.
Lesson: Charon only, no Madhur fallback (voice.py guard); cap length at 42-46 s from Part 4; judge at 48 h on average watch %; own data only (no vidIQ). Gemini free tier is about 10 requests a day, one per line: voice a part early or in one request.

## 2026-12-11 — One Gemini request per part (Sid: "Build the one", 22:26 IST)
Hypothesis: voicing a whole part in one request (then cutting it into lines) keeps every part in Charon within the free tier (about 10 requests a day), where 11 per-line requests could not; one take may also keep the pace steadier than 11 separate takes.
Built: voice.py "whole" mode + split_take.py (pauses + Hindi syllable counts + dynamic programme; refuses truncated or implausible takes). The take is saved and reused, so a failed split or render costs no new request; per-line mode kept as a switch.
Tested offline: real Part 2 Charon audio split back to its exact line boundaries (even where a pause inside a line was longer than the gaps between lines), 5 re-stitched variants and 6 synthetic Part 4 takes; full pipeline dry run incl. even_pace.py. Role log: teams/yugyogii/ROLE_LOG_one-request-voice.md.
Judge on the first live run (Part 4, Sat 12 Dec after ~13:30 IST): 1 request used, split_ok in take.json, every line heard intact, total within 42-46 s.

LESSON 2026-12-12 (Ravana Mando, 7 d): 40 YT views, IG 143 (9.8 s avg), FB 53, lowest of the Ravana run. Root cause: the title listed two vague nouns ("रानी और भाला"), no single question or action; winners asked one question. Change: from Part 4, every title and spoken hook carries one question or action, never "X और Y". (Confounders: spike rolling off; n small = direction only.)
LESSON 2026-12-12 (Hanuman Part 2, 1 d): YouTube 6 views vs IG 880. Buffer get_post shows public, short, madeForKids false, sent on time, but isAiGenerated=false (the label was missed). Not proven to cause low reach; Studio restriction/Shorts-feed check by Sid pending; Windsor reads paused (plan limit). Change: after every Buffer schedule run get_post and confirm public, short, madeForKids false, isAiGenerated true, and record it in the pack.
LESSON 2026-12-12 (Part 4 verse check): a line that puts the devas' words in Surasa's mouth fails the verse check; check every speaker attribution, not just facts.

## 2026-12-12 — Mahadev
Hypothesis: an event-eve Short (Vivah Panchami, Sun 13 Dec 07:30) with a number-led question hook gets more YT/FB views than the Hanuman-part average; judge at 48 h (n<100 = no conclusion). Readout of the slot test stays 18 Dec.

## 2026-12-12 — Instagram-only caption test (Sid: "Yes", 20:30 IST)
Why: Shani (12 Dec morning) reached 16,607 FB plays but 1,284 IG views. IG has 4 followers vs ~138 on the FB Page, so IG reach depends on non-followers deciding from the caption's first line and the cover.
Hypothesis: from Part 5, an IG caption that opens on the viewer's own life or a reason to save lifts IG views, shares and saves vs Parts 1-4. Only the IG caption changes; FB caption, video, cover and time stay the same.
Judge after about 10 parts (Part 5 onward) on IG views, shares and saves per part vs the Parts 1-4 average; fewer than 100 views a part = direction only.
LESSON 2026-12-13 (AI label): Buffer's YouTube isAiGenerated reads back false after sending, and the YouTube API never returns containsSyntheticMedia on a read (only in write replies), so the label cannot be checked from here. Fix: tools/yugyogii/ai_label.py sets it via the API once per video (listed ids + every upload from 13 Dec 08:12 IST), checks the write reply, and records it in ai_label_done.json.

LESSON 2026-12-14 (Hanuman Part 3, 48 h): 1,098 YT, 160 IG, 241 FB. Root cause (direction only): the YT pull came from the "who has the biggest boon?" comparison question (same as Ravana Brahma Boon, 1,487), not from the Madhur voice (IG was the series' lowest). Change: write the next two hooks and titles as "who/what is the biggest X?" questions naming one recognisable figure; read any voice effect only once YT % viewed is available.
LESSON 2026-12-14 (Ravana Vedavati, 7 d): 344 YT, 335 IG at 10.1 s, 229 FB at 7.6 s, 1 IG share. Root cause (direction only): "अंतिम भाग" in the title says nothing follows and "किसके बाल" names no stake. Change: a series-closing part gets a stake-naming hook and a pointer to the next series in the caption, with no "last part" wording.
LESSON 2026-12-14 (Part 2 fix-first): YT 8 views vs 887 IG, while Part 3, Part 4 and Vivah (same route and format) reached 1,098, 106 and 80, so it is not a channel-wide block. Unknown: Studio traffic sources, restrictions, % viewed. Change: Sid reads Part 2 in Studio (Analytics > Reach, Content tab) once; no other cause is claimed.
LESSON 2026-12-14 (Vivah Panchami, 1 d): FB 0 plays, 0 follows; the post went out late via a hand-started job. Change: check FB plays above 0 two hours after every slot and start the Meta job by hand if the cron lags.

## 2026-12-14 — Mahadev
Hypothesis: YT reach follows comparison-question titles naming one figure (Bhima today 19:30 tests it: a question about a famous strongman); FB follows dated, own-life hooks. Judge Bhima at 48 h on YT views, FB plays and follows per 1,000 plays (long arm of the E3 test; n<100 = direction only).

LESSON 2026-12-15 (Hanuman Part 4, 48 h): YT 109 views, IG 177 at 8.5 s avg (about 21% of 40.4 s), 0 saves/shares, FB 0 plays (Page-video route, fixed 14 Dec 23:15 IST by PR #9). Root cause (direction only, n<200): hook asks "why did X enter Surasa's mouth" about a figure casual viewers do not know, with no personal stake or paradox; Part 3's comparison question (YT 1,105) and Bhima's strongman question name figures people know. Change: from Part 7 the hook names a known figure or a viewer-life practice plus a paradox; a lesser-known figure gets a one-line "who is she" tease by 3 s. Check FB Reels plays above 0 two hours after each slot. YT % viewed still missing, so voice/length effects are unread.

## 2026-12-15 — Mahadev
Finding: the four reels of 12-14 Dec (Part 4, Vivah, Part 5, Bhima) got 0 FB Reels plays: they posted as Page videos until PR #9. Today's 07:30 (hanuman-06) is the first on the Reels route; judge FB plays above 0 by about 09:30 and 48 h later.
Hypothesis: a viewer-life practice question with the date on screen (Ekadashi rice, Sun 20 Dec 07:30) reaches IG 456+ (Part 5) and FB Reels 214+ (pre-Shani baseline); judge 22 Dec at 48 h; under 100 views = direction only. Not scripted yet (made at the 19 Dec huddle; Drik Panchang date check first; rice reason labelled मान्यता).
Part 2 fix-first: repo cannot show impressions, traffic, restrictions or AI label (Part 2 id not in ai_label_done/thumbs). Sid reads Studio once.

LESSON 2026-12-16 (Hanuman Part 5, 48 h): YT 87, IG 464 (4 shares, 1 save) at 8.0 s watched (~19%), FB 3 plays. Root cause (direction only): "सूर्य को गुरु क्यों बनाया?" names a known figure but gives no side to take; Part 3's contest question pulled YT 1,108. Change: from Part 10, the hook carries a judgment or contest the viewer can answer, and the CTA mirrors it.
LESSON 2026-12-16 (Bhima length): 94.8 s exceeded FB's 90 s Reel limit, so it dropped off the Reels route and is not a valid E3 long-arm point; keep long-arm parts under 90 s.

## 2026-12-16 — Mahadev
Hypothesis: FB reach is slot-driven; Makardhwaj (16 Dec 19:30) reaches >=150 FB plays at 48 h and hanuman-07 (17 Dec 07:30) stays under 10. If both hold, 07:30 is dead for FB and the Ekadashi Short (Sun 20 Dec 07:30, event-dated) is the exception test. n=2-3: direction only.

## 2026-12-17 — Mahadev
LESSON 2026-12-17 (Hanuman Part 5, 48 h): IG 464 and hanuman-06 (same Sun-teacher topic, different hook) IG 409 are the week's two best IG reels (others 120-191) and both carry a study-life caption; FB 3 plays was the pre-fix Page-video route, YT 87. Root cause (direction only, n=2 vs 6): the viewer-life stake in the IG caption, not the on-screen hook form, drove IG reach, while hold stayed about 8 s because the spoken hook names no stake. Change: the next unscripted part puts the viewer-life stake in the first spoken line and the caption's first line (no promised result); judge IG avg watch 10 s or more and 300+ views.
HYPOTHESIS 2026-12-17: the Ekadashi Short (Sun 20 Dec 07:30), a viewer-practice question with the date on screen and the stake in spoken line 1 and caption line 1, reaches IG 300+ and FB 150+ at 48 h and gets at least 1 save; judge 22 Dec, under 100 views = direction only. Also read hanuman-07 (17 Dec 07:30) FB plays at 48 h against Makardhwaj (16 Dec 19:30). FB follower bars (265/390/500) are expected to be missed: pace about 0.25 a day vs 42 needed.

LESSON 2026-12-18 (hanuman-06 सूर्य रुकते नहीं, 48 h): IG 410, YT 47, FB 1 (pre-fix route). Root cause (direction only, n=2 vs 6): the topic (study/teacher) lifted IG, not caption stake: four stake-caption reels sit at 120-174. This corrects the 17 Dec lesson. Change: do not credit caption stake for IG reach until a study-topic-free reel with a stake caption is compared; next student-life topic is tested as a topic, not a caption.
LESSON 2026-12-18 (Bhima, 48 h): YT 20, IG 120 (34.6 s avg watch, longest hold), FB 2 (94.8 s, off the Reels route). Root cause: length over FB's 90 s limit, so no FB Reels reach; the long hold on IG says length did not hurt retention there. Change: long-arm test parts stay under 90 s so FB is a valid arm.
READOUT 2026-12-18 (slot test, morning vs evening): no slot effect shown (IG morning 464/410/131/134 vs evening 177/120/174/129; YT morning 86/47/23/37 vs evening 109/20/429(Shani)/28; FB Reels morning 1/81/111 vs evening 212/207). Missing: YT % viewed, FB 48 h for morning posts. Reviewer: morning FB reels are not dead (81, 111).
## 2026-12-18 — Mahadev
Hypothesis: Soma Pradosh/Neelkanth Short (21 Dec 07:30) reaches FB 200+ and IG 300+ at 48 h; if Ekadashi (20 Dec) does too, dated events beat weekday mornings. Judge 23 Dec; n<100 = direction only. Reviewer holds reading the 20 Dec Ekadashi as a test result (overlaps E3 length, IG caption and evening remake tests); it posts as a normal reel.

## 2026-12-21 — Mahadev
LESSON 2026-12-21 (Hanuman Chiranjeevi, 48 h): YT 313, IG 108 (hold 16.5 s, about 34%, best of the week), FB 211 (hold 4.5 s, 0 follows). Root cause (direction only): an evergreen "is he alive" question people search on YouTube, but line 1 is abstract with no viewer stake or concrete fact, so FB viewers leave in 4 s. Change: the next evergreen Hanuman Short opens with the paradox plus one concrete fact in spoken line 1 and the answer tease by 3 s.
LESSON 2026-12-21 (Panchmukhi, 48 h): YT 1,028 (best of the week), FB 283, IG 123 (hold 7.4 s), 1 share. Root cause (direction only): a kind-(c) "image you see on posters and temples" question draws clicks, but no payoff by 5 s, so hold is short. Change: reuse kind (c) for the next two topics and name the first of the five faces within 5 s.
LESSON 2026-12-21 (ambarisha, 24 h, 20 Dec): FB 49 plays at 6.1 s, IG 128 at 6.4 s, 0 saves/shares/follows. Root cause: line 1 asks about two figures casual viewers do not know; the Ekadashi stake arrives only in line 3; topic chosen for calendar fit with no demand number. Change: stake in spoken line 1; a dated event needs a demand number from the scout first.
NOTE 2026-12-21: dated events have not replicated Shani (ambarisha FB 49, gita-surya FB 17, Vivah IG 191): 1 hit vs 3 misses; Shani worked on topic pull, not on being dated. Data flags: the 20 Dec video report mislabels the 19 Dec 19:30 row (it is hanuman-09, Gotra airs 21 Dec 19:30), and its IG/FB "comments" are our own first comments. The 20 Dec role log says Shani 16,696 plays / 127 follows vs 14.3k / 125 elsewhere: unreconciled.
HYPOTHESIS 2026-12-21: remake-gotra (21 Dec 19:30, scout outlier 1,823x) reaches IG 393+ (3x median 131) or FB 303+ (3x median 101) at 48 h; judge 23 Dec, under 100 = direction only. Reach action: Sid forwards it once to a family/marriage WhatsApp group.
LESSON 2026-12-22 (remake-gita-akela, 48 h): IG 123 views at 10.1 s of 69.7 s (14%), FB 62 and 34 plays at 7.7 and 3.7 s, YT long cut 156 views. Root cause (direction only): a "friend who feels alone" feeling hook has no named figure or fact in line 1. Change: a remake opens with the figure plus its strangest fact in line 1.
LESSON 2026-12-22 (ambarisha, 48 h): IG 128 at 24 h and 128 at 48 h, FB 49 then 50. Root cause: reach ends within 24 h. Change: read IG and FB at 24 h as final; do not wait for 48 h.
LESSON 2026-12-22 (hanuman-06, 7 d): IG 410 at 48 h, 412 at 6 d. Root cause: a topic spike ends in 2 days. Change: judge IG and FB at 48 h; read 7 d on YouTube only.
LESSON 2026-12-22 (gita-surya, 48 h, catch-up): IG 185 (best of its day), FB 17 at 10 s. Root cause (direction only): the Gita-Arjuna angle lifted IG, FB did not follow. Change: none alone; keep as a data point for the 27 Dec E1 read.
NOTE 2026-12-22: FB "352 vs 7,408" 7 d is a lost outlier, not decay: 7,385 of the prior 7,408 were the Shani/10-12 Dec spike. DATA FLAG (verified in yugyogii-meta-latest.json): Facebook shows two same-length reels 15 min apart for the 20 Dec 19:30 slot (69.7 s, 14:01 and 14:16 UTC, 62 and 34 plays) and for 18 Dec 19:30 (44.3 s, 14:02 and 14:16 UTC, 0 and 247 plays): likely a double post by the poster/retry. Nothing deleted; Sid decides.
HYPOTHESIS 2026-12-22: the 3 Jan 07:30 slot (first unfilled) carries "माँ लक्ष्मी की बड़ी बहन कौन हैं?" (Jyeshtha, figure plus fact in line 1, no calendar hook; 9/10 script exists); reaches FB 150+ plays and hold 8 s+ at 24 h. Judge 24 h; under 100 = direction only. Compare 25 Dec morning-lakshmi at 24 h first. Needs Sid's OK before queuing.

## 2026-12-23 — Mahadev
LESSON 2026-12-23 (remake-gotra, ~19 h): IG 408 (3.1x median, 4 saves, 10 shares), FB 220 at 5.6 s, 0 follows. Root cause (direction only, n=1): scout outlier plus a 6-word viewer-life question ending at 2.3 s; shares may include a forward by Sid. Change: every topic needs a scout demand number before scripting.
LESSON 2026-12-23 (morning-atri-tridev, ~26 h): IG 110, FB 65, 0 shares. Root cause: calendar-picked topic, line 1 names no known figure, ends at 3.4 s. Change: no calendar-only topics; line 1 under 2.5 s.
DATA FLAG 2026-12-23: the video report joins IG/FB columns to YouTube rows by upload time, so its 'Rudra' row shows Gotra's IG/FB numbers and the 'Gotra' row shows Dattatreya's.
HYPOTHESIS 2026-12-23: remake-kutta-dharma (23 Dec 19:30) reaches IG 262+ or FB 202+ by the 25 Dec pull; morning-24-guru (line 1 ends 4.7 s) stays under 2x median. Judge 25 Dec; under 100 = direction only.

## 2026-12-24 — Mahadev
LESSON 2026-12-24 (Arjuna/Gandiva long cut UgcrGmPDTUY, 48 h): 157 views (analytics JSON; video report says 177) at 71.0% viewed of 2:47, 97 engaged, 7 likes, 1 comment, 0 subs. Dog long cut: 930 views at 83.8% at 2.6 d. Root cause (n=1, direction only): the Gita bow-down scene is the best-known in the niche, so the hook leaves no gap the viewer cannot already fill; hold is fine, reach is about one sixth. Per-video traffic and stayed-to-watch missing, so not proven. Change: before scripting any YouTube recipe upload, ask "would a viewer already know the answer?"; avoid Gita-core scenes on YouTube.
LESSON 2026-12-24 (Hanuman sindoor GfBxgrxrtLk, 7 d): YT 32 views, 63.7% of 44 s, 3 likes, 0 subs; IG 131 at 7.4 s; FB 82 at 3.6 s; 0 shares/saves/follows. Root cause (n=1): a ritual "why" many viewers think they know, with the answer teased in the title. Change: reframe or drop SERIES_hanuman row 25 (4 Jan sindoor) unless line 1 carries a fact viewers cannot guess.
DATA NOTE 2026-12-24: first attributed FB follow on a reel: 22 Dec 19:30 reel, post_video_followers 1 (earlier "0 on all reels" is out of date). IG median of last 15 posts about 123 (strategist count).
HYPOTHESIS 2026-12-24: remake-dwarka (24 Dec 19:30, scout 3,670x) reaches IG 369+ (3x 123) or FB 202+ by the 26 Dec pull; judge at 24 h; under 100 = direction only. Reach action: Sid forwards it once to one real family or Krishna-devotee group; judge on IG shares in 24 h.
FLAG 2026-12-24: yt_queue.json has two uploads at 24 Dec 19:30 (remake-dwarka-v2 and long-ketaki-shiv-v2). yt_queue ends 29 Dec 19:30; YouTube packs for 30 Dec 07:30 to 2 Jan 19:30 not written (uploads go 48 h ahead: needed by about 28 Dec).

## 2026-12-25 — Mahadev
LESSON 2026-12-25 (morning-anna / Annapurna, 24 Dec 07:32, ~24 h): IG 1,192 views (9.7x the 123 median; 11 saves, 21 shares, 10.4 s hold), FB 9 plays at 4.2 s, 0 follows. Root cause (n=1, direction only): the hook is the viewer's own dinner table ("खाने में नुक्स निकालना, उपनिषद में मना क्यों?") with a scripture answer, the recipe from the 12 Dec study; the calendar date was secondary (the Anna re-cut dropped the wrong-date opener). FB did not follow: FB reel push at that hour was still 0.1 d old. Change: next 2 reels per week open on a home-life situation + a named text, not a date; re-read FB at 48 h before calling the split.
LESSON 2026-12-25 (remake-kutta-dharma, 23 Dec 19:30, ~0.8 d): IG 196 views at 17.9 s hold (best hold of the week), FB 15 plays at 4.3 s. Hypothesis (IG 262+ or FB 202+) missed. Root cause (n=1): the remake carried the scout outlier's topic but FB's low reach on this slot, not the script, capped plays; IG hold was strong. Change: keep the dog/Yudhishthira line for the IG-native test; no new remake until the 27 Dec readout.
LESSON 2026-12-25 (morning-24-guru, 23 Dec 07:31, ~1.3 d): IG 123 (= median), FB 111, 0 follows. Root cause: line 1 ends at 4.5-4.7 s; both numbers sit at the median, no push. Change: line 1 under 2.5 s (already in recipe), no extra action.
DATA NOTE 2026-12-25: the 25 Dec 07:40 insights job had not landed by 08:25 IST; scoreboard uses 24 Dec data. Facebook Page 140 followers (bar for 26 Dec 390): Stars missed; no viewer comments in the last 26 h, so no reply drafts today.
HYPOTHESIS 2026-12-25: morning-lakshmi (25 Dec 07:30, posted) reaches IG 250+ (2x median) by 26 Dec; remake-manav (25 Dec 19:30) reaches FB 150+ or IG 250+ at 24 h. Under 100 = direction only. Reach action: Sid forwards the Annapurna reel once to one real family WhatsApp group (food/home hook, no ask beyond sharing).

## 2026-12-26 — Mahadev
LESSON 2026-12-26 (Dattatreya 24 gurus, 48 h): no new information; IG 123 and FB 111 at 1.3 d and 2.3 d. Reach ends within 24 h (25 Dec lesson stands).
LESSON 2026-12-26 (Gita 3 doors qy4kvt8Un38, 48 h): YT 13 views (direction only), stay 38.5%; IG 122 at 11.5 s; FB 107 at 7.0 s with 1 follow, best FB hold of the last 10 reels. Root cause (n=1): the YT title gives the answer ("काम, क्रोध, लोभ") while the IG/FB title kept the question. Change: a YT title never contains the answer; batch 3 titles are already questions.
LESSON 2026-12-26 (Gita 5 shlokas carousel, 7 d): IG 3 views, reach 2. Root cause (n=1, direction only): a carousel on a 6-follower account has no non-follower push and no viewer stake. Change: no more carousels; Gita items go out as question-hook reels.
LESSON 2026-12-26 (Hanuman Chiranjeevi xWCit29kzQs, 7 d): YT about 291-315, flat since 313 at 48 h; stay 44.7%, 52.8% viewed, 0 subs. No new cause; the 21 Dec change stands.
LESSON 2026-12-26 (Panchmukhi X2tP7hYu2ag, 7 d): YT 1,039 (969 Shorts feed, 61 search), stay 51.7%, 37.3% viewed (lowest Hanuman part), 0 subs. Root cause (n=1): the poster question is answered by the face list within seconds, so no open loop. Change (needs Sid's OK as kit wording): IG/FB follow line names the next story.
NOTE 2026-12-26: IG +33% in 7 d is one reel (Annapurna = 39% of 3,117 views); without it 7 d is about 1,910 vs about 2,340 prior, so the underlying trend is down. Own-life questions are IG's top 3 of 15 (1,207 / 487 / 208) vs median 123; scout multiples do not predict it (Dwarka 3,670x got 131). Change: line 1 is an own-life situation; share line names one household person. Morning-lakshmi IG 12 views at 7 h: generic "अपने परिवार को भेजिए" caption.
DATA GAPS 2026-12-26: no 26 Dec insights pull yet, no numbers for remake-manav (25 Dec 19:30), no FB data for carousels. E1 rule (Hanuman): count duplicate posts once, report with and without pre-fix Page videos; clear miss either way (about 72 vs 1,000 bar).
HYPOTHESIS 2026-12-26: morning-sankashti (26 Dec 07:30) reaches IG 246+ (2x median 123) at 24 h; remake-sabarimala (26 Dec 19:30) stays under 150. Judge 27 Dec (Sabarimala read 28 Dec); under 100 = direction only. If Sankashti is under 150, a practice alone is not the driver.
FLAG 2026-12-26: 5 of 6 batch 3 topics overlap queued/posted items (Anusuya, Makardhwaj, Jatayu, Jagannath heart, Manu-Varaha); Sid decides order or swaps. Mahadev used one paid Firecrawl search (2 credits) to check a date; logged against the free-tools rule, no more.

## 2026-12-27 — Mahadev
LESSON 2026-12-27 (24 Dec 11:52 FB reel 1056414764158580, 48 h): insights null, 15 s, not in meta_queue. Direction only, cause unknown. Change: count it once for E1; Publisher identifies what it is.
LESSON 2026-12-27 (Annapurna morning-anna, 48 h): IG 1,209 views, 10 saves, 21 shares, 10.4 s hold; FB 10 plays at 3.8 s, 0 follows. Root cause (n=1): home-life hook plus a named text spread by shares; FB still flat at 2.3 d so not push lag. Change: Publisher checks FB reel status of the three low-play reels (23-24 Dec); next 2 reels per week keep the home-life hook.
LESSON 2026-12-27 (remake-kutta-dharma, 48 h): IG 209 at 17.4 s hold (best hold), 0 shares/saves, FB 15. Root cause (n=1): strong hold, nothing forwarded; built before the share-at-high-point recipe. Change: judge by shares per 1,000 views; put the share ask mid-story.
LESSON 2026-12-27 (Rudra YT cnp6D4tPgSI, 48 h): 39 views (direction only), stay 59.0%, 58.5% viewed, 1 sub. Root cause (n=1): reach-limited, not hold-limited (Ketaki, same slot and deity, 161 at 1.8 d). Change: Researcher flags name-origin topics with no wrongdoer or conflict; title frozen until 12 Jan.
LESSON 2026-12-27 (Gita first-told fg8A-rgx4Y0, 7 d): 73 views (report; Reviewer counts 111), stay 46.6%, 53.7% viewed, 0 subs. Direction only. Root cause: third Gita-core YouTube video in 17-177 range. Change: proposal, no Gita-core questions on YouTube; held for Sid.
LESSON 2026-12-27 (Yudhishthira dog px5nr9FdlNs, 7 d): 944 views, stay 66.6%, 83.0% viewed, 26 likes, 1 sub. Root cause (n=1): reach ended after about 2 days (930 at 2.6 d), no conversion (1 sub per 944). Change: baseline for the 2 Jan check (act only if median stay under 45%) and the 12 Jan read.
HYPOTHESIS 2026-12-27: morning-sampati reaches IG 185+ (1.5x median 123) at 24 h and yt-sampati 150+ views at 48 h. Judge 28 and 29 Dec; under 100 = direction only.
DECISIONS 2026-12-27 (Hanuman): YouTube Analytics figures in the video report are canonical (Reviewer's 111 vs 73 for Gita first-told: noted as a counting difference). yugyogii-meta-latest.json is real (publisher token); latest.md's skipped Page-token line concerns a different pull.

## 2026-12-28 — Mahadev
LESSON 2026-12-28 (Lakshmi, 48 h): root cause (n=1): IG 40 views, 6.1 s hold, 1 save, 0 shares vs FB 136 plays at 5.7 s on the same video, so the IG opening did not hold. Change: no Lakshmi-family sequel on IG until line 1 is an own-life situation.
LESSON 2026-12-28 (Dwarka, 48 h): root cause (n=1): IG 132 at 12.9 s hold, 0 saves/shares; FB 20 plays. The 369+ hypothesis missed; hold fine, nothing forwarded; scout 3,670x did not transfer. Change: no remake chosen by scout multiple; Publisher checks FB status of the 10-20 play reels.
LESSON 2026-12-28 (Ketaki YT g_kOUdgxi70, 48 h): root cause (n=1, ~155 views, direction only): stay 62.6%, 59 s avg, 50.9% viewed, 1 sub; hold like Gandiva, reach limited like Rudra. Change: none; recipe frozen to 12 Jan, re-read at 7 d.
LESSON 2026-12-28 (Mokshada chakra, 7 d): root cause (n=1): IG 128 at 6.6 s hold, 0 saves/shares; median reach, weak hold, an event detail with no viewer stake. FB number missing. Change: none, own-life-question rule stands.
READ 2026-12-28 (Sabarimala, 0.8 d): IG 133, FB 125; "stays under 150" holds so far (direction only). Sampati 0.3 d: IG 138, FB 183, YT 22; not judgeable yet.
HYPOTHESIS 2026-12-28: yt-shishupal (28 Dec 19:30) reaches 150+ YT views at 48 h (judge 30 Dec; under 100 = direction only); Sampati IG 185+ on the 28 Dec pull. Reach action (Sid): after 19:30 forward the Shishupal link once to one real family/satsang group; judge on YT views and shares at 48 h.
DATA GAP 2026-12-28: 28 Dec insights/video report had not landed at 08:25 IST; all numbers are 27 Dec.
LESSON 2026-12-29 (Sankashti, 48 h): IG 131 at 8.7 s, 1 save, 0 shares; FB 120 at 5.2 s; the 26 Dec hypothesis (IG 246+) missed. Root cause (n=1): the viewer's stake is a practice, not a situation they are in. Change: a practice reel opens on the household moment.
LESSON 2026-12-29 (Manav, 48 h): IG 168 at 10.6 s, 2 saves, 2 shares; FB 126. Above median, not a hit. Root cause (n=1): a word-origin question, fun but not tied to the viewer's life. Change: name one household person in the share line.
LESSON 2026-12-29 (Rama-naam arrow YT 1jTTCT9L62U, 48 h): 225 views, stay 70.7%, 112 s avg, 92.6% viewed, 0 subs. Root cause (n=1): strong hold, limited reach, 0 subs because nothing named a next story. Change: the YT subscribe line names the next story.
LESSON 2026-12-29 (Neelkanth, 7 d): IG 139 at 7.5 s, 0 saves, 0 shares. Root cause (n=1): opens on the answer's frame (jewel), not a fact viewers cannot guess. Change: line 1 states the surprising fact.
LESSON 2026-12-29 (Gandiva YT UgcrGmPDTUY, 7 d): 177 views, stay 62.7%, 68.0% viewed, 0 subs. Root cause (n=1): reach ended within about 2 days (same as the 24 Dec lesson). Change: none; the 12 Jan read stands.
HYPOTHESIS 2026-12-29: Shishupal YT (28 Dec 19:30) 150+ views at 48 h, judged 30 Dec (under 100 = direction only). Reach action (Sid): forward the Shanta link (29 Dec 19:30) once to one real family group, no other ask; judge on IG shares and YT views at 24 h.

## 2026-12-30 — Mahadev
LESSON 2026-12-30 (Sampati / Jatayu's brother, 48 h): IG 157 at 12.5 s, FB 184, YT 103, 0 saves/shares. The 185+ IG / 150+ YT hypothesis missed. Root cause (n=1): a myth fact with no household stake, so reach without forwards. Change: open a myth story on the viewer's own situation, not on the character.
LESSON 2026-12-30 (Sabarimala, 48 h): IG 142 at 13.4 s, 2 saves, 3 shares (most shares of the week's reels); FB 125. "Stays under 150" held. Root cause (n=1, direction only): the caption names one person to send it to; reach stayed median. Change: every caption names one household person.
LESSON 2026-12-30 (Mahabharata army food Ph72FnMDIs0, 48 h): YT 249, stay 71.1%, 75 s avg, 59.8% viewed, 0 subs. Root cause (n=1): hold good, reach limited, nothing names a next story. Change: the YT subscribe line names the next story.
LESSON 2026-12-30 (Datta Jayanti "ek rishi, ek bhagwan", 7 d): IG 116 at 12.0 s, 0 saves/shares, below the 123 median. Root cause (n=1): a festival post with no viewer stake; reach ended in 24 h. Change: festival posts open on a household moment.
LESSON 2026-12-30 (Gotra yKbHis2HaN8, 7 d): YT 88, stay 47.7%, 29 s avg, 49.1% viewed (IG version of the topic got 487). Root cause (direction only): the YT cut opens on the topic, not the answer. Change: state the surprising answer within 2 s on YT cuts of own-life questions.
LESSON 2026-12-30 (Shishupal YT, 48 h hypothesis): YT 808 at 0.9 d vs 150+, met early (confirm on the 30 Dec pull); IG 154 at 13.5 s, FB 226 at 2.2 s. Root cause (n=1): a number (100) plus an own-life situation; Sid's family-group forward is part of it, so the effect cannot be separated. Change: reuse number plus own-life situation in YT titles.
HYPOTHESIS 2026-12-30: yt-lakshman-rekha (30 Dec 19:30) reaches 150+ YT views at 48 h, judged 1 Jan; under 100 = direction only. Reach action (Sid): forward its link once to one real family group after 19:30.
DECISION 2026-12-30 (Hanuman): 3 Jan 07:30 stays the first open IG/FB slot (the ig-* items sit at 13:00, a different time). Topic order for 3-6 Jan is Sid's call: (1) first roti for household animals, (2) why same-gotra marriage is avoided, (3) wasting food on the thali. Every claim needs a verse- or text-level source before any script; none checked yet.

## 2026-12-31 — Mahadev
LESSON 2026-12-31 (Kala Bhairav IG, 48 h): IG 586 at 9.9 s, 2 saves, 2 shares, FB 217 at 3.4 s, YT 28 (about 4.7x the 123 IG median). Root cause (n=1): the vivid physical image (skull stuck to a hand) carried reach; other weekday-deity reels got 137-157. Change: line 1 of the next Bhairav/Shiva-family reel states the physical image, not the day.
LESSON 2026-12-31 (Kala Bhairav YT 6F9qv4OkDzU, 48 h): 28 views. Root cause (n=1, direction only): the title that worked on IG got no YT reach. Change: none; the recipe stays frozen to 12 Jan.
LESSON 2026-12-31 (Ravana-Lakshman, 48 h): YT 1,107, stay 63.8%, 2 subs; IG 119 at 19.6 s (longest hold) with 0 saves/shares; FB 224 at 3.4 s. Root cause (n=1): "3 बातें" plus a dying figure's teaching drives YT reach; the story held people but nothing was sent on. Change: reuse "N things + last words" in YT titles and put the share line before the third lesson on IG.
LESSON 2026-12-31 (Datta Jayanti 24 gurus, IG 7 d): IG 123 at 11.3 s, 1 share, unchanged from 1.3 d. Root cause (n=1): reach ended within a day. Change: none new; the 26 Dec lesson stands.
LESSON 2026-12-31 (Gita 3 doors qy4kvt8Un38, 7 d): 31 views, stay 32.3% (38.5% at 48 h). Root cause (n=1, direction only): the title gives the answer. Change: none new (Gita-core proposal held for Sid). The 381 s avg / 495.8% viewed contradict the stay figure: treat as a data artefact.
HYPOTHESIS 2026-12-31: yt-govardhan (31 Dec 19:30) stays under 150 YT views at 48 h (no number, no own-life stake); judge 2 Jan, under 100 = direction only. yt-lakshman-rekha hypothesis (150+ at 48 h) is judged on the 1 Jan pull (no data yet).
DECISION 2026-12-31 (Hanuman): topic order for 3-6 Jan: first roti for household animals, wasting food on the thali, same-gotra last. No script before verse-level checks (Manusmriti 3.92, Gita 3.13 unverified).

## 2027-01-01 — Mahadev
LESSON 2027-01-01 (Shanta, 48 h): IG 219 at 12.4 s, YT 235 at 1.8 d, FB 36 (neighbours 150-230). Root cause (n=1): a hidden-fact question about a known figure reached IG at 1.8x the median; the FB dip looks like distribution, not content (IG hold was fine; FB reel status unread). Change: Publisher checks the FB reel status of Shanta before the next FB reel; hidden-fact reels state the fact within 2 s.
LESSON 2027-01-01 (Ganesha-Shani, 48 h): IG 148 at 12.5 s, YT 152, FB 153 at 2.9 s. Root cause (n=1): deity-and-deity claim with no stake in the viewer's own life, median reach. Change: open a Ganesha or Shani story on a household moment, not on the figure.
LESSON 2027-01-01 (Ketaki YT, 7 d): 177 views, stay 61.6%, 51.1% viewed, 1 sub. Root cause (n=1): reach ended in about 2 days with good hold. Change: none; recipe frozen to 12 Jan.
LESSON 2027-01-01 (Dwarka IG, 7 d): IG 132 at 12.9 s, 0 saves/shares. Root cause (n=1): a scout-outlier topic with no household stake. Change: no remake picked by scout multiple alone.
E3 READOUT 2027-01-01 (80-120 s vs 42-46 s; data to 31 Dec): valid long arm makardhwaj, hanuman-07, hanuman-09 (Bhima excluded); short arm shani-tel, sindoor, hanuman-08 (hanuman-06 off the Reels route on FB). IG seconds watched: long 16.1 s vs short 9.1 s, but share watched is about equal (long 12/21/27%, short 26/18/17/24%). FB avg watch about 3.8 s vs 3.2 s; FB follows 0 in both arms. Underpowered, direction only: a draw, no rule. DECISION (Hanuman): keep 42-46 s for IG/FB, YouTube stays 2-2.5 min on its own recipe. Re-read once on the 2 Jan pull.
HYPOTHESIS 2027-01-01: the 3 Jan 07:30 roti reel reaches IG 185+ at 24 h (1.5x the 123 median); judge 4 Jan, under 100 = direction only. Reach action (Sid, optional): forward it once to one real family group after it goes live.
DECISION 2027-01-01 (Hanuman): Gita 3.13 and Manusmriti 3.92 still unopened (fetch blocked for the strategist). The roti reel is a लोक मान्यता reel and needs no scripture line; no Manusmriti in it. No script until the fact check is done.
