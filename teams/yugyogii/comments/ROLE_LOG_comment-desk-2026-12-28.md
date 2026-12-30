# Role log: comment desk, 28 Dec 2026
Sid, 28 Dec 2026: "Comment revert for all platform to be automated and appropriate reply to be posted by you. Only for Collab or business
related which has monetary impact to be sent for my ok."

| Role | Did |
|---|---|
| Strategist (Mahadev) | Brief: everyday comments answered from a set Sid approves once; every other comment to his daily list; business and money always to him first. |
| Data Miner | Read every viewer comment our keys can see: 16 YouTube, 3 Instagram, 8 Facebook. Most are chants (Ram, Shani, Parshuram) or emoji; one name ("Billi"). All three platforms can be read and answered with the keys already there. |
| Community | Wrote the reply set and word lists in `desk.json`: 39 short replies in 15 kinds, Hindi only. A comment in another language or script goes to Sid's list. |
| Independent Reviewer (not the writer) | Ran about 690 test comments. Found that an everyday reply could hide a question or a business comment in the same thread, "maa ki", "har video best" and "acha ji" counted as everyday, and 7 weak replies across both channels. All fixed and added to the tests. |
| Fact-Checker | Not needed: no reply states a fact. An answer to a question does need it, before Sid sees it. |
| Publisher | Switched on 28 Dec on Sid's "Switch them on" to the full reply set. Switch: `"posting"` in `desk.json`, and it only works with the exact set Sid approved. |

## How it runs
1. `yugyogii-comments.yml` runs after each posting slot and writes `waiting.json`: `business` (to Sid on its own) and `waiting` (the daily list).
2. The daily list: open each comment, write the reply (Fact-Checker opens the source for any claim), show Sid the comment and reply together.
3. On his OK, add to `approved.json`: `{"comment_id", "comment" (as in waiting.json), "reply", "ok": "<his words, date>"}`. The next run posts it once.
   He says leave it: `"reply": null`. A `sensitive` comment is never copied here and is answered by hand.
