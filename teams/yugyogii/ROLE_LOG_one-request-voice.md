# One Gemini request per part — Mahadev role log, 11 Dec 2026

Sid's go: "Build the one" (11 Dec 22:26 IST), answering whether to voice a whole part in one Gemini request.
Each role ran its own leg per AGENTS.md and teams/MAHADEV_YUGYOGII.md. Nothing voiced, posted or queued; no voice.txt committed.

**1. Scout.** No topic work in this change. Input taken from the ledger: the Gemini free tier allows about 10 TTS requests a day and the per-line path needs one per line (Part 4: 11), so a single failed take used up the day and Part 3 went out in Madhur. Score: n/a.

**2. Hook & Script Writer.** Part 4's approved lines.json is untouched (97 words, 11 lines). In one-request mode the lines are sent joined by blank lines; the approved style text is kept as is, with one added sentence asking for a pause of about a second between lines and the same pace throughout. No words are added to the spoken text. Score 9/10.

**3. Verse check.** No script text changes, so nothing to re-check. Part 4's verse check stays on the 08:13 IST huddle, Sat 12 Dec. Score: n/a.

**4. Visual Designer.** `timing.json` keeps the same shape (one entry per line, start/end/words/wps; one extra top-level key `mode`), so beat times for `h04p.jsx` and the puppet render workflow work unchanged. Score 9/10.

**5. Editor (voice owner).** Built `voice.py` whole mode (default for Gemini) and `split_take.py`: pauses found in 10 ms frames, each line's expected length from a Hindi syllable count, a dynamic programme picks the cut points by line length rather than pause length, then two refusal checks (whole take 0.13-0.32 s per syllable; each line 0.5-2x its expected length). The take is saved (`audio/take.wav`, `take.json`) and reused while script, voice, style and model match; the workflow commits it even when a later step fails. Per-line mode kept as a switch. Charon-only guard unchanged. Tests (`test_voice_split.py`, 12, all pass, also run before every voice job):
   - Real Part 2 Charon narration: cut back at its exact 11 line boundaries (within 0.05 s), although pauses inside some lines (up to 0.69 s) are longer than the 0.35 s gaps between lines.
   - 5 re-stitched versions of the same audio with uneven 0.3-1.1 s gaps; 6 synthetic Part 4 takes with ±20% pace swings between lines: all exact.
   - Full dry run with a fake Gemini: one request, 11 lines out, total under 46 s, even_pace.py runs on the result; a re-run makes no request; manual `cuts_s` override; refusal keeps the take and stops before voice.wav; per-line switch makes 11 requests.
   - Refused: a take cut short after line 5, and a take with no pauses.
   - Known limit: a single skipped or added short phrase can pass the length checks. The ear check of every line before Sid's approval stays.
   Score 8.5/10 until the first live take; then judge.

**6. Publisher.** No change to Buffer, thumbs.json, meta_queue.json or any slot. Score: n/a.

**7. Analyst.** Requests per part: 11 -> 1 (re-runs 0 while the take is kept). At about 10 a day that leaves room for retakes and the next part the same day. To judge on Part 4's live run (after the ~13:30 IST reset): requests used, `split_ok` and line ratios in take.json, every line heard intact, total 42-46 s, per-line pace band after even_pace.

**Overall QA: 8.5/10.** Only the live run can show whether Gemini leaves clear pauses between lines in one take, its pace over a whole part and whether it reads every line; the code refuses a split it does not trust and keeps the take for a free retry.
