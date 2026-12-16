# Follow / subscribe ask on every video — Mahadev role log, 16 Dec 2026

Sid (16 Dec, 16:38 IST): "Do this for all videos across all channel where we must have a CTA for likes share subscribe or follow";
(16:40 IST) "For amm and mira after Friday's follower check and yugyoggi now". Agreed shape (Read the shared Instagram link thread):
one ask per video, fitted to the platform: follow on Instagram and Facebook, subscribe on YouTube. Only YugYogii is touched today.
Each role ran its own leg per AGENTS.md and teams/MAHADEV_YUGYOGII.md. No video re-rendered, re-voiced, re-uploaded or rescheduled.

**1. Scout.** No topic change. Input: Shani Margi reel got 7.6 follows per 1,000 FB plays, every other reel 0-1 follow (MONETIZATION_R1);
the old ask "ऐसी और अनसुनी कथाएँ: Page फ़ॉलो कीजिए 🙏" gave no reason to follow and said "Page" on Instagram too. Score: n/a.

**2. Hook & Script Writer.** New ask gives a reason (a new story every morning and evening, true while 2 a day runs) and a loss
("एक भी न छूटे"): `रोज़ सुबह और शाम एक नई अनसुनी कथा। एक भी न छूटे, Page फ़ॉलो कीजिए 🙏`. IG ends `YugYogii को फ़ॉलो कीजिए 🙏`,
YouTube `चैनल सब्सक्राइब कीजिए 🔔`; Gita reel says `एक नई कथा`. No spoken words added (Sid's 12 Dec rule: follow line is visual only),
so the 42-46 s length and the Gemini Charon take are untouched. Hypothesis: a reason plus a cadence beats a bare "follow". Score 8.5/10.

**3. Visual Designer / Editor.** Rendered queue checked in tools/yugyogii/puppet: 07, Panchmukhi, Chiranjeevi, 08, Gita-Surya and 09 already
end on the "फ़ॉलो कीजिए" pill. Makardhwaj (hmak.jsx, tonight 19:30) has none; re-rendering would need Sid's OK again and its YouTube copy
is already scheduled, so it goes out with caption/comment asks only. Rule for new scenes: end pill on every video. Score 8/10.

**4. Publisher.** meta_queue.json: last line of `caption` (FB) and `ig_caption` (IG) replaced on the 7 unposted entries (Makardhwaj 16 Dec
19:30 to Part 9 19 Dec 19:30). YouTube descriptions got the subscribe line as line 2 on the 3 not yet uploaded (08, Gita-Surya, 09).
Makardhwaj, 07, Panchmukhi and Chiranjeevi are already scheduled on YouTube (yt_done.json): their descriptions are left alone (hard
limit), and the subscribe line goes on their YouTube first comment instead (thumbs.json, posted once public), as for all 7.
`gita-jayanti-carousel` untouched: its ig_caption change waits on another thread's branch, and its YouTube copy is skipped by the
uploader (no AI line), a known open item. Titles, AI labels, covers, times, numbered comment questions: unchanged. Score 9/10.

**5. Analyst.** Judge per video at 48 h: FB follows per 1,000 plays (`post_video_followers`), IG follows, YT `subscribersGained`
(video_report.py already pulls all three) against the reels before 16 Dec. Sample is small; read at the Fri 18 Dec check and again
26 Dec. Score: n/a.

**QA.** tests: test_yt_upload.py + test_meta_post_carousel.py pass (5); every queued YouTube body passes yt_upload's own checks;
JSON format kept (indent 1, no trailing newline). Overall 8.5/10.
