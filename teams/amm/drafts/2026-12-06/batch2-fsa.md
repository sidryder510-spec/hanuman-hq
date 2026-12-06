# AMM Money Math batch 2, Short 1: health FSA at year-end (DRAFT, prepared 6 Dec 2026)
Status: SCRIPT v2 APPROVED by Sid ("FSA v2 ok", live chat, 6 Dec 2026 ~10:00 IST). No render go yet; AMM repo untouched.
OLD STATUS: DRAFT. Sid replied "AMM script go" on 6 Dec (live chat). Script v2 below needs his OK on the changed wording. No render go; nothing run; AMM repo untouched.

## Verified facts (secondary sources; confirm on irs.gov before a render)
- 2026 health FSA salary-reduction limit $3,400; carryover limit $680 (IRS Rev. Proc. 2025-32, announced 9 Oct 2025). Sources: Proskauer https://www.proskauer.com/blog/irs-releases-annual-increases-to-health-fsa-and-transportation-fringe-benefit-limits-for-2026 (retrieved 5 Dec 2026).
- 2027: limit $3,500, carryover $700 (Rev. Proc. 2026-35). Source: NFP https://www.nfp.com/insights/irs-announces-2027-health-fsa-and-other-benefit-limits/ . The $680 applies to carryover from 2026 into 2027 (NFP does not say this outright; check Rev. Proc. 2025-32).
- NOT verified: that a plan may offer a carryover OR a grace period (not both), and that unused money past the carryover is forfeited. Check IRS Pub. 969 / Notice 2013-71 before scripting. Carryover is optional for employers.
- Claims-ledger entry needed: "$680 carryover limit, 2026 plan year" with the IRS primary link.

## Hook (approved by Sid's "AMM go" for topic and hook; same words on screen from frame 0)
"Can $680 of your FSA vanish on December 31st?" (8 words). Hook rule: spoken at most about 6 words in 2.5 s: "$680" goes on screen, spoken version e.g. "Can your FSA vanish December 31st?" (6 words). Wording for shorts.json still needs Sid's explicit text OK.

## Script v2 (about 55 words, labelled example, Maya and Jordan). Sid said "AMM script go" on v1 (6 Dec); v2 removes two claims I could not verify, so v2 needs his OK on the changed words.
Removed from v1: "not both carryover and grace period" and "unused money can be forfeited" (IRS Pub. 969 text read does not confirm either; still to check Notice 2013-71).
Jordan: I still have $500 left in my FSA. (example)
Maya: FSA money usually has a deadline. If your plan allows it, you can carry over up to $680 into 2027.
Jordan: Does every plan allow that?
Maya: No. Your employer decides. Check your plan's deadline today.
Maya: Do you know yours?
Verified for v2: carryover is allowed only if the plan permits it (IRS Pub. 969: "If the cafeteria plan permits the carryover..."); $680 is the 2026 figure (Rev. Proc. 2025-32, secondary sources).

## Reach and timing
Demand evidence (indirect): scout 5 Dec "9 Tax Moves to Make Before Dec 31st", 270,791 views, 100x channel median. Seasonal: frame as "every year-end". Must publish before 31 Dec: earliest slot after M5 is 10 Dec 05:00 IST (YouTube) and 06:00 IST (Instagram).
Judge at 7d: 40+ views, 25%+ held, 1+ comment (under 100 views is direction only).

## Still needed before any render (all Sid's)
1. Script approval. 2. Render go with the bundle hash, in the AMM repo under its CLAUDE.md (about 6 Actions min per Short, stated before dispatch). 3. The question-hook, 3-Shorts-stretch and US-metadata kit are built in the AMM repo, not here.

## Primary source confirmed 6 Dec 2026
IRS Rev. Proc. 2025-32, section 4.15 (Cafeteria Plans), https://www.irs.gov/pub/irs-drop/rp-25-32.pdf : "For taxable years beginning in 2026, the dollar limitation under section 125(i) ... for contributions to health flexible spending arrangements is $3,400." and "If the cafeteria plan permits the carryover of unused amounts, the maximum carryover amount is $680." (The carryover sentence does not restate the year; read as the 2026 figure, which applies to money carried into 2027.) Ledger entry can cite this primary link.

## Next (Brahma, in the AMM repo under its CLAUDE.md; one writer at a time)
Add as M6 on a claude/* draft PR: claims_ledger.json, script.txt (v2 above), bundle in build_bundles.py (own shot order vs M1-M5), kit (3 title options, description lead, hashtags, lessons_applied), cover, new props (FSA card, calendar), scorecard, tests; then the owner's render go names the bundle hash.
