# Link reader: study any video link Sid shares

Sid pastes a YouTube, Instagram or Facebook link and expects Claude to know the whole video. Cloud Claude
sessions can't reach instagram.com or facebook.com, so the work runs on a GitHub runner (free: public repo).
Approved by Sid on 13 Dec 2026 ("Free route only", "Build it"). No vidIQ, no paid tools, no new secrets.

## Run it (any session)

```bash
TAG=ig-$(date +%s)            # letters, digits, dashes; used to find the run and the artifact
gh api -X POST repos/sidryder510-spec/hanuman-hq/actions/workflows/link-reader.yml/dispatches \
  -f ref=main -f "inputs[url]=<the link>" -f "inputs[tag]=$TAG"     # optional: -f "inputs[model]=base"
```

Find the run (4 to 12 minutes; Gemini's free models are often busy and the reader waits its turn), then fetch and decrypt the result:

```bash
gh api "repos/sidryder510-spec/hanuman-hq/actions/runs?event=workflow_dispatch&per_page=10" \
  --jq ".workflow_runs[] | select(.display_title==\"read-link $TAG\") | [.id,.status,.conclusion] | @tsv"
tools/linkreader/fetch.sh $TAG /mnt/project-files/.linkreader/reader_key.pem /mnt/project-files/.linkreader/$TAG
```

`fetch.sh` reads branch `linkreader/<tag>` (an encrypted tarball), decrypts it with the project's private key and
deletes the branch. The private key exists only in the Claude project folder, never in this public repo; without it,
download the 3-day artifact `link-<tag>` from the run page instead (cloud sessions can't reach the artifact host).

Read `report.md` first, then look at the pictures yourself: `opening.jpg` (first 3 s), every `motion_NN.jpg`, `sound.png`, then
`contact_sheet.jpg` and any single frame in `frames/` (file names carry the timestamp; `f00_000.00s.jpg` is the hook frame).

## Every study covers all of this (Sid, 31 Dec 2026)

"Always look the entire video motion looks content music comments like share everything." So each study says something about each part,
and names any part the report lists under **NOT read** (its "What was read" section). Never fill a gap with a guess.

1. **Motion:** camera, subject, cuts, pace. Check Gemini's words against the motion sheets and the measured cuts.
2. **Look:** medium, light, colour, type, framing.
3. **Content:** hook, story, on-screen words, what it promises and whether it shows proof.
4. **Sound:** voice, music, effects. Check Gemini's words against `sound.png` and the silent gaps.
5. **Comments:** what people really write (asking for the giveaway, praise, doubt). Only about a dozen are shown.
6. **Numbers:** views, likes, comments, reposts, and views against the account's usual views. Shares are never public.
7. **Verdict:** one line each for YouTube, Instagram and Facebook, for our channels as they stand today.

**What Gemini gets wrong** (both 31 Dec reels): it named a trap beat at 120 BPM where the bass picture shows a steady rumble with no
beat, called a flying camera "still", and listed hard cuts where the camera moves without a break. Treat its music, effects and
"synced to the beat" lines as unproven unless the pictures agree. It can't tell whether something feels good, and neither can the pictures.

## What you get

- Status line: `OK`, `OK (watched by Gemini; no frames)`, `DOWNLOAD FAILED: <reason>` or `REFUSED`, plus route notes.
- "What was read": the parts it got and the parts it didn't.
- Account, title, post date, duration, views, likes, comments, reposts, followers, and the account's usual views and best posts nearby, where
  the platform exposes them. Hidden likes say n/a.
- The text of the comments the platform shows without a login (about 12 on Instagram; up to 40 on YouTube), without names.
- What Gemini saw and heard: words, on-screen text, shots, camera, pacing, look, music, effects, voice, hook, structure.
- Measured from the file: hard cuts, silent gaps, `opening.jpg`, `motion_NN.jpg` (2 frames a second, first 3 minutes), `sound.png`.
- Full caption or description, tags.
- Timestamped transcript (faster-whisper `small` on CPU; `base` is faster but weak on Hindi). Language is detected.
- 7 to 17 evenly spaced frames, always including frame 0, plus a contact sheet.

## Routes it tries (all free, existing repo secrets only)

1. yt-dlp download from the runner. The file then also goes to Gemini (`GEMINI_API_KEY`, free tier, one answer per video). It leaves the
   newest model for last, because YugYogii's sound check starts there; the Charon voice has its own quota and isn't touched.
2. Instagram, if refused: yt-dlp metadata only (gives the account name; else Meta's official oEmbed endpoint) ->
   official Graph API business discovery to get the post's `media_url` (business/creator accounts only) -> the public
   embed page. Token: YugYogii's `META_PUBLISH_TOKEN_YUGYOGI` first (Sid's yes, 13 Dec 2026), then
   `META_PAGE_TOKEN_YUGYOGI`, then `META_PAGE_TOKEN_MIRA`. Read-only lookups; nothing is posted with it.
   Carousel and photo posts come back as their slides (frames/slideNN.jpg); a video slide gives its cover only.
3. YouTube, if refused (YouTube asks data-centre IPs to sign in): official Data API metadata (`YT_API_KEY`) and Gemini
   (`GEMINI_API_KEY`, free tier) watching the public video by URL for transcript, shots and on-screen text. No frames
   on this route except the thumbnail.

## Limits

- Public posts only. Instagram /share/ links sometimes bounce runners to the login page; paste the /p/ or /reel/
  link instead when that happens.
- Public videos only. Private accounts, stories and login-only posts fail.
- **Shares, saves and watch time** of other people's posts: no platform gives them. Comments beyond the first dozen on Instagram need a
  login, so they stay unread. Views and reposts come from Meta's official API, for business and creator accounts only.
- YouTube links get no motion sheets or sound picture (YouTube refuses the file), so nothing checks Gemini's words there.
- Test: `python tools/linkreader/test_read_link.py` (offline).
- Since 31 Dec 2026 Instagram usually lets the runner download reels; the note below is how it was on 13 Dec.
- Tested 13 Dec 2026: YouTube works through Gemini (full transcript, on-screen text, shots). Instagram refuses every
  logged-out download from runners, so reels go through the Graph API route, which only covers business/creator
  accounts. Facebook is untested.
- Instagram and Facebook sometimes refuse data-centre machines; the report then says DOWNLOAD FAILED with the reason.
  Logging in with Sid's own cookies would fix most of these, but that is a credential: ask Sid first, never on our own.
- Output is never committed readable (this repo and its logs are public): a 3-day artifact plus an encrypted branch
  that `fetch.sh` deletes after reading. The video file is deleted on the runner. Do not repost anything from another
  account; this is for study only. Gemini free tier may use what it is sent to improve Google products: public videos only.
- Cost: free (public repo). Keep it to links Sid shares or that a team genuinely needs.
