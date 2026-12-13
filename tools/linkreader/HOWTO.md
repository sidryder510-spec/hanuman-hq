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

Find the run (about 2 minutes for a reel), then download the artifact:

```bash
gh api "repos/sidryder510-spec/hanuman-hq/actions/runs?event=workflow_dispatch&per_page=10" \
  --jq ".workflow_runs[] | select(.display_title==\"read-link $TAG\") | [.id,.status,.conclusion] | @tsv"
gh api "repos/sidryder510-spec/hanuman-hq/actions/runs/<run_id>/artifacts" --jq '.artifacts[0].id'
gh api repos/sidryder510-spec/hanuman-hq/actions/artifacts/<artifact_id>/zip > link.zip && unzip -o link.zip -d link
```

Read `report.md` first, then look at `contact_sheet.jpg` (all frames, 4 per row) and any single frame in `frames/`
(file names carry the timestamp; `f00_000.00s.jpg` is frame 0, the hook frame).

## What you get

- Status line: `OK`, `DOWNLOAD FAILED: <reason>` or `REFUSED`.
- Account, title, post date, duration, views, likes, comments, follower count where the platform exposes them.
- Full caption or description, tags.
- Timestamped transcript (faster-whisper `small` on CPU; `base` is faster but weak on Hindi). Language is detected.
- 7 to 17 evenly spaced frames, always including frame 0, plus a contact sheet.

## Limits

- Public videos only. Private accounts, stories and login-only posts fail.
- Instagram and Facebook sometimes refuse data-centre machines; the report then says DOWNLOAD FAILED with the reason.
  Logging in with Sid's own cookies would fix most of these, but that is a credential: ask Sid first, never on our own.
- Output is an Actions artifact kept 3 days, never committed (this repo and its logs are public). The video file is
  deleted on the runner. Don't repost anything from another account; this is for study only.
- Cost: free (public repo). Keep it to links Sid shares or that a team genuinely needs.
