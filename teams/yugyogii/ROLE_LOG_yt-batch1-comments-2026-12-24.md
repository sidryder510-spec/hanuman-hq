# Mahadev role log: new first comments for YouTube batch 1 (27-29 Dec), 24 Dec 2026
Ask: Sid's main chat 24 Dec 08:27 IST (relayed): check another tool's audit of batch 1, rewrite the six first comments; titles, descriptions,
videos and slots stay frozen until the ~12 Jan read. The audit file was not in the repo, so its drafts were not used.

**6. Data Miner (claim check).** Source: comment digests in `video-reports/2026-12-11.md` to `2026-12-23.md` (13 days, all three platforms,
official APIs). 89 of the listed comments were our own first comments. Viewers left 10 in total: 9 chants or emoji ("Jai shree Ram",
"Jay shani dev", "🔱") and 1 answer, written as a word ("Billi" on the pet question), not a number. Every YouTube first comment shows 0 replies.
Our non-numbered asks (one word, first letter, हाँ या ना) also got nothing, so the template is not the only cause: reach is a few hundred views
a video. Claim confirmed. What viewers do write: chants and single words.

**2. Writer.** Same spoken question and options as each video's close (no contradiction), "नंबर लिखिए" dropped, and each gets a one-word reply
path: a person's name (Sampati), a keyword (Ravan), a city or "जय काल भैरव" (Bhairav), "जय श्री कृष्ण" (Shishupal), a nearby temple's name
(Tulsi), where they heard it or "जय सिया राम" (Shanta). Subscribe line unchanged on line 2. Hypothesis: replies rise because the reply
viewers already write (a word or a chant) now counts as an answer.

**9. Independent Reviewer.** Checklist: C1 same question + options as the spoken close; C2 one question, numbered (rule 3); C3 a one-word reply
path; C4 facts match lines.json and the source; C5 no "like/share" bait, no "नंबर लिखिए", not copied from another post; C6 subscribe line on its
own line; C7 the question sits in the first ~80 characters (before YouTube's read-more cut); C8 clean Hindi.
- Round 1: Bhairav 8 (C8: "जो जा चुके" reads clipped; and options didn't mirror the spoken "1 हाँ, या 2 जाना है?"). Ravan 8 (C2: asked both
  "सबसे बड़ी" and "कौन सी सच निकली"). Sent back.
- Round 2: Sampati 9 (Kishkindha 58-61: he spread his wings over Jatayu, his own burned) · Ravan 9 (lessons worded as lines 19-24) ·
  Bhairav 9 · Shishupal 9 (101st insult, Sudarshan: script lines) · Tulsi 9 · Shanta 9 (longest at 251 chars; question at char 72, C7 ok).
**Score: 9/10 each.**

**5. Publisher.** first_comment swapped in `yt_queue.json`, `thumbs.json` (the file `set_thumbs.py` actually posts from) and each `episodes/<id>/yt.json`.
Nothing else changed. None had been posted yet (all `done: false`, no `commented`).
Also: issue #11 (remake-gotra-v2, yKbHis2HaN8) closed: the 24 Dec 02:01 UTC upload run reads it public + processed via YouTube's API,
and its first comment posted 22 Dec. A direct page check was not possible (fetch limit).
