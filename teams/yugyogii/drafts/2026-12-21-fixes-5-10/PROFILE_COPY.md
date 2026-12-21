# Fix 7: one name and profile copy (draft, 21 Dec 2026)

Status: **ready, waits for Sid's yes.** Nothing below is live. Read from `data/analytics/yugyogii-profiles-latest.json`
(21 Dec pull, official APIs). Publisher drafted; Independent Reviewer scored (see ROLE_LOG_fixes-5-10-2026-12-21.md).

## What the pull shows today
| Field | Now | Verdict |
|---|---|---|
| YouTube channel title | `YugYogii` | Already right (the trailing space in the 17 Dec audit is gone). No change. |
| YouTube handle | `@yugyogii` | Keep. |
| Facebook Page name | `YugYogi` (one i) | **Change to `YugYogii`.** Meta reviews Page name changes; the Page keeps its followers and link. |
| Instagram username | `yug.yogii` | Keep. A handle change breaks every link and tag already out there. |
| Instagram name field | `YugYogii \| पौराणिक कथाएँ` | **Keep.** It starts with the brand and adds a search phrase, which is what the name field is for. |
| Bios on all three | "हर दिन एक पौराणिक कथा, 60 सेकंड में" + Dashavatar/villain series | **Out of date:** we post 2 a day, YouTube cuts run 2-3 minutes, and the Dashavatar/villain series ended. |
| YouTube description, Facebook about | spell the brand "YugYogi" | Fix to "YugYogii". |
| YouTube keywords | `yugyogi` only | Add `yugyogii`. |

Not readable from any official API (so still unchecked): Instagram highlights and pinned reels, the Facebook pinned post,
YouTube channel links and banner.

## Drafts
**Instagram bio** (103 of 150 characters; Sid edits in the Instagram app, Edit profile > Bio):
```
हर दिन दो पौराणिक कथाएँ 🚩
रामायण • महाभारत • पुराण • मंदिरों के रहस्य
हर कथा स्रोत के साथ • चित्र AI से
```
Website stays the YouTube channel link.

**Facebook Page** (Sid in Meta: Page settings > Name, then Edit intro):
- Name: `YugYogii`
- Intro (82 of 101 characters):
```
हर दिन दो पौराणिक कथाएँ, स्रोत के साथ। रामायण, महाभारत, पुराण और मंदिरों के रहस्य।
```
- Website field (empty today): the YouTube channel link, so the link that sat in the old intro text stays on the Page.

**YouTube channel description** (can be set through the YouTube API with the channel's existing write sign-in, on Sid's yes):
```
हर दिन दो पौराणिक कथाएँ।

YugYogii पर रामायण, महाभारत और पुराणों की वो कथाएँ जो कम सुनी गई हैं: हनुमान जी का पुत्र, युधिष्ठिर और कुत्ता, कुरुक्षेत्र में अर्जुन का सवाल, मंदिरों के नियम और रहस्य। हर कथा एक सवाल से शुरू होती है और स्रोत से उसका जवाब देती है।

हर वीडियो के विवरण में कथा का स्रोत दिया गया है। लोक कथा या मान्यता हो तो वैसा ही लिखा जाता है। चित्र AI की मदद से बनाए गए हैं।

अगली कथा न छूटे, चैनल सब्सक्राइब कीजिए 🔔

Instagram: (link kept as it is now)
Facebook: (link kept as it is now)
Business: (email line kept as it is now)
```
- Keywords: the current list plus `yugyogii` and `"हनुमान कथा"`, `"महाभारत कथा"`, `"गीता"`.

## How each one gets applied, once Sid says yes
1. YouTube description and keywords: one guarded run through the existing YouTube write sign-in (no new keys or scopes).
   The run reads the channel's current settings first and changes only these two fields.
2. Facebook name and intro, Instagram bio: Sid's taps in the Meta apps (about 3 minutes). No official API changes an
   Instagram bio, and Page name changes go through Meta's review.
