# Audience baseline: Mahadev role log (28 Dec 2026)

Sid (28 Dec): analyse the audience by age (reaches 24-45, should also reach 50+) and every parameter inside and outside the platforms, all three platforms.
Output: `reviews/2026-12-28-audience-baseline.md`, read by the 2 Jan review. Nothing posted, queued, retitled or changed on any channel. No spend.

**1. Scout.** 715 public videos through the YouTube Data API (fast-day stories, Chalisa, Sundarkand, bhajans, story searches): length, views, posting hour, top channels. Outside reports read at their own pages; links in the file.
YouTube never shows other channels' viewer ages, so this is demand and not age.
**2. Hook & Script Writer.** Titles, captions text and hooks read as they stand; no new script. English caption box found in 76 of 77 puppet videos.
**3. Source check.** Every inside number comes from an official API pull. Weak outside source (YouTube ages in India) marked weak. Festival dates come from one site only: check on Drik Panchang before use.
**4. Voice.** Speed (mostly 153-160 words a minute) and loudness read from existing files. No voice made.
**5. Visual Designer.** Frames checked: caption 46 px, about 4% of the width, strong contrast; figures small under empty sky.
**6. Editor.** Retention and length against 45+ share compared; samples under 500 views treated as too thin.
**7. Publisher.** Nothing queued.
**8. Analyst.** `tools/analytics/pull.py` and `tools/yugyogii/meta_insights.py` now record the audience daily. Each query fails alone, with a 2-minute limit, so the main numbers can't be lost. Test: `python3 -B tools/analytics/test_audience.py`.
Instagram and Facebook ages asked for in every form Meta documents: empty or retired. YouTube cover impressions wait for one free switch (Sid only).
**9. Independent Reviewer.** Not run on this file: it holds no video or script. The Reviewer should test section 2 (the reasons) in the 2 Jan review.
