# STATE — where we left off (read this first in every new chat)

Updated at the end of every Hanuman chat and every huddle. Current state only; history is in `reports/` and `ledgers/`.
Last updated: 2026-12-10 08:50 IST.

## Standing rules (from Sid)
- Sid talks only to Hanuman. Team work happens in team folders; the chat gets huddle minutes, decisions, escalations,
  and daytime event updates (one short message per event).
- Huddle 08:13 IST, report by 09:30 IST; minutes end with SID'S ACTIONABLES per channel (📌 pin, 🎨 create, ⬆️ upload,
  ✅ approve, manual minutes today).
- Least manual work for Sid; free tools only; no spend without Sid's yes; his OK before anything publishes.
- AMM repo has its own strict CLAUDE.md (merge OK needs a literal SHA; publishing via Buffer only).

## Channels and routes
- **AMM (Brahma)**: repo `sidryder510-spec/american-money-mechanics` (private). Buffer: AMM YouTube + AMM Instagram.
  Money Math #1-#5 posted (5-9 Dec); nothing scheduled after M5. FavStash comment-to-DM live on M5 IG Reel (keyword PLAN).
  M6 (health FSA deadline): Sid approved the script 9 Dec 12:17 IST; bundle hash and render go still to run in an AMM-repo session.
- **Mira Noir (Vishnu)**: prompts private (Claude page "Mira week prompts"), images by Sid, posting via Metricool. Nothing published
  since 23 Nov; 9 Dec tram carousel was planned for 20:15 IST (not confirmed posted). Windsor Instagram for Mira needs re-sign-in.
- **YugYogii (Mahadev)**: Hanuman series "हनुमान: अनसुनी कथाएँ".
  - Sid 10 Dec: **43 parts**, Shorts under 1 min, numbered "हनुमान · भाग N" thumbnails, cliffhanger each part. Plan, audit and
    format lock live in the claude.ai Project docs (yugyogii-hanuman-43-part-series-plan / -message-and-fact-audit / -series-format-lock).
  - **Format locked to the Shani Short** (Sid 10 Dec): puppet stage, Hindi pills on top, English caption box (Sid may switch to Hindi).
  - Part 1 live YouTube 9 Dec 19:32 IST (v3 cut, four tusks). Shani Margi live YouTube 10 Dec 07:31 IST (Sid moved it to morning).
    IG + FB for both: kit sent to Sid 9 Dec; he posts them by hand (no YugYogii IG/FB connector).
  - **Part 2 "शक्ति कैसे भूले?" rendered 10 Dec** (55.1 s): `media/yugyogi/hanuman-02-puppet.mp4` + thumb; scene `tools/yugyogii/puppet/h2p.jsx`;
    voice via new free workflow `yugyogii-voice.yml` (edge-tts hi-IN-MadhurNeural, one rate -8%, median 2.5 w/s). Waiting for
    Sid's approval and slot (plan: Sat 12 Dec 19:30 IST). Voice differs from Part 1 / Shani (those used "Charon", not reproducible free).
  - Render route now: write `h<N>p.jsx` on `kit.jsx` -> commit `episodes/<id>/voice.txt` -> pull audio/timing.json -> Remotion render
    (local chrome-headless-shell, 2 cores, ~6 min) -> `tools/media/host.sh add yugyogi`.

## Open items
- Sid: approve Part 2 + slot; caption language (English vs Hindi); IG/FB for Part 1 and Shani if not yet posted; AMM M6 render go.
- Hanuman: Part 3 script (boons, Uttara 36) after Part 2 approval; 48 h readout Part 1 (11 Dec 19:30) and Shani (12 Dec 07:30).
- media branch still holds posted files (Part 1 v1/v3, Shani, old hanuman-01): drop once Sid confirms IG/FB copies are posted.
- Buffer free plan full (3 channels). Two old stuck runs in hanuman-hq Actions (harmless).
