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

Find the run (2 to 4 minutes), then fetch and decrypt the result:

```bash
gh api "repos/sidryder510-spec/hanuman-hq/actions/runs?event=workflow_dispatch&per_page=10" \
  --jq ".workflow_runs[] | select(.display_title==\"read-link $TAG\") | [.id,.status,.conclusion] | @tsv"
tools/linkreader/fetch.sh $TAG /mnt/project-files/.linkreader/reader_key.pem /mnt/project-files/.linkreader/$TAG
```

`fetch.sh` reads branch `linkreader/<tag>` (an encrypted tarball), decrypts it with the project's private key and
deletes the branch. The private key exists only in the Claude project folder, never in this public repo; without it,
download the 3-day artifact `link-<tag>` from the run page instead (cloud sessions can't reach the artifact host).

Read `report.md` first, then look at `contact_sheet.jpg` (all frames, 4 per row) and any single frame in `frames/`
(file names carry the timestamp; `f00_000.00s.jpg` is frame 0, the hook frame).

## What you get

- Status line: `OK`, `OK (watched by Gemini; no frames)`, `DOWNLOAD FAILED: <reason>` or `REFUSED`, plus route notes.
- Account, title, post date, duration, views, likes, comments, follower count where the platform exposes them.
- Full caption or description, tags.
- Timestamped transcript (faster-whisper `small` on CPU; `base` is faster but weak on Hindi). Language is detected.
- 7 to 17 evenly spaced frames, always including frame 0, plus a contact sheet.

## Routes it tries (all free, existing repo secrets only)

1. yt-dlp download from the runner.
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
- Tested 13 Dec 2026: YouTube works through Gemini (full transcript, on-screen text, shots). Instagram refuses every
  logged-out download from runners, so reels go through the Graph API route, which only covers business/creator
  accounts. Facebook is untested.
- Instagram and Facebook sometimes refuse data-centre machines; the report then says DOWNLOAD FAILED with the reason.
  Logging in with Sid's own cookies would fix most of these, but that is a credential: ask Sid first, never on our own.
- Output is never committed readable (this repo and its logs are public): a 3-day artifact plus an encrypted branch
  that `fetch.sh` deletes after reading. The video file is deleted on the runner. Do not repost anything from another
  account; this is for study only. Gemini free tier may use what it is sent to improve Google products: public videos only.
- Cost: free (public repo). Keep it to links Sid shares or that a team genuinely needs.
