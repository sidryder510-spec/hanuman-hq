# AMM daily pack — 2026-12-03 (IST)

Strategist: Brahma. Agents played by Brahma: Data Miner, Topic Scout, Hook & Script Writer, Visual Designer, Publisher.
Status: **draft only**. Nothing rendered, uploaded, scheduled or changed in the AMM repo or on YouTube.

Inputs read: CHARTER.md, AGENTS.md, playbooks/CREATOR_CRAFT.md, teams/BRAHMA_AMM.md, ledgers/amm.md,
data/analytics/latest.md, data/analytics/2026-12-03.json, data/scout/2026-12-03.md.
Note: the analytics pulls for 26 Nov to 2 Dec were all skipped (no YT token). 3 Dec is the first official-API pull, so there is no day-over-day history in `data/analytics/` yet.

---

## 1. Data Miner

### Numbers (YouTube @AMMExplains, official API, pulled 3 Dec)

| Window | Views | Engaged | Min watched | Avg view dur | Avg % viewed | Likes | Comments | Shares | Subs |
|---|---|---|---|---|---|---|---|---|---|
| Last 7d | 22 | 7 | 4 | 23 s | 54.6% | 0 | 0 | 0 | +0 |
| Prior 7d | 132 | 44 | 26 | 33 s | 32.4% | 2 | 0 | 0 | +1 |
| Last 28d | 831 | 172 | 187 | 60 s | 55.6% | 9 | 3 | 2 | +2 |

Channel: 2 subscribers, 20 videos, 866 lifetime views.

Two facts from the JSON that change how to read the drop:
- **The daily series ends on 30 Nov.** Daily views 26–30 Nov are 11 + 5 + 1 + 3 + 2 = **22**, exactly the 7-day total; daily views 19–25 Nov add to exactly **132**. So the "last 7d" window is 26 Nov–2 Dec, and 1–2 Dec are not reported yet (YouTube lag). We are comparing 5 reported days with 7. Per day it is still a real drop: **4.4/day vs 18.9/day (about -77%)**, not -83%.
- **Only one upload landed in the last window.** Video count went from 19 (25 Nov baseline in the team file) to 20. The new one is "Roth 401(k) Income Limit? The Roth IRA Stops at $173,000" (published 26 Nov 06:55 UTC), which has **4 views**. The prior window had 3 new Shorts (22, 23, 24 Nov) plus the tail of the 18 Nov Short.

### Good
- The 28-day average % viewed is 55.6%, and the one Short that broke out, "72-month car loan: who owes more after 3 years?", got 532 views at 104.7% average viewed (people rewatched). It shows the **"who pays more" comparison with a number** can travel.
- No subscriber losses.

### Bad
- 1 upload in the window against a plan of 1 Short a day until 1 Dec (team file).
- Zero likes, comments and shares in the last 7 days.
- Outside that one car loan Short, every Short got **4 to 48 views** in 28 days (median of the 12 Shorts listed: about 25). No video has a tail. Views arrive in the first 2–3 days after upload and then stop.
- The 26 Nov Short went out at 06:55 UTC. Every other recent Short went out around 19:00–21:00 UTC (afternoon US Eastern). n = 1, so this is a flag, not a finding.

### Improvement area
Cadence first, then the first 3 seconds. Each Short gets one small Shorts-feed test. More uploads with stronger frame-0 hooks means more tests.

### 5-why root cause (132 → 22)
1. **Why did views fall?** Fewer new Shorts were collecting first-days views (1 vs 3), and 2 of the 7 days are not reported yet.
2. **Why does one fewer upload hurt so much?** Each AMM Short earns almost all its views in its first 2–3 days (e.g. daily views 22–24 Nov: 39 / 30 / 26, then 9 / 11 / 5). The back catalogue earns almost nothing.
3. **Why is there no back-catalogue tail?** There are only 2 subscribers, no search traffic is visible in this pull, and none of the Shorts was pushed past its first small feed test except the car loan one.
4. **Why don't Shorts get past the feed test?** Topics jump around: car loans, student loans, groceries, savings, Roth, BNPL. No cluster brings a viewer from one video to the next, and the one proven format (car loan cost comparison) was not followed with the same format in a new topic. Shorts hold also ends around 45–69% viewed, so the feed has little reason to expand them.
5. **Why did cadence stop after 26 Nov?** **Not visible in the data.** It could be the render pipeline, Actions minutes, or waiting for Sid's approval. This is the question for Hanuman below.

**Root cause (working):** AMM has no distribution that runs without new uploads. Views exist only while a fresh Short is in its first-days feed test, so when uploads stopped after 26 Nov, views stopped with them. The content-quality part is a hypothesis.

**Sample size:** too small to conclude anything about hooks, topics, posting time or % viewed. Last 7 days is 22 views. Every Short except one is under 100 views. The jump in avg % viewed (32% → 55%) comes from 22 views and means nothing yet. The one firm conclusion is arithmetic: fewer uploads, fewer views.

**One testable change:** restart 1 Short a day using the comparison-with-a-number hook family. Judge it by: each Short at **100+ views in 48 h** and **70%+ avg viewed**. Today's piece is the first test.

---

## 2. Topic Scout

Topic rule (Sid's rule): evergreen money mechanics, US-first, not tied to a pending announcement, US-first score ≥ 8.0/10, plain words.
Scoring: evergreen /2, US-first /2, demand evidence /2, plain-language fit /2, fit with our cluster and own data /2.

| # | Candidate | Evergreen | US-first | Demand | Plain | Cluster / own data | Score |
|---|---|---|---|---|---|---|---|
| 1 | **Your card still gets paid when you pay in full (swipe fees and rewards)** | 2 | 2 | 2 | 1.5 | 1.5 | **9.0** |
| 2 | Poor vs rich car buying: cash vs a 72-month loan | 2 | 2 | 1.5 | 2 | 2 | 9.5 on paper, **8.5 after a risk deduction** |
| 3 | The minimum-payment trap on a credit card balance | 2 | 2 | 1 | 2 | 1.5 | 8.5 |

Evidence:
- **#1:** Scout breakout "How Credit Card Companies Make Money From You (Even If You Pay in Full)" has 384,654 views, 2,149x its channel median, and is still getting about 35K/day (data/scout/2026-12-03.md). US search for "how do credit card companies make money if you pay in full" returns explainers from Time, NerdWallet, Motley Fool and a Bankrate article syndicated across many US local TV sites (web search, 3 Dec), which shows a standing US question. We have hard facts from the CFPB's Dec 2025 credit card market report. It also links to AMM's two existing credit card long videos ("Credit Card Interest Explained with Official Fed Data", "How Balance Transfer Credit Cards Work"). Plain-language score is docked half a point because interchange is a jargon word, so the script never says it without explaining it.
- **#2:** Scout breakout "How Poor vs Rich People Buy a Car #shorts" has 9,269 views, 2,060x its median. It fits our own best Short (72-month car loan, 532 views). It loses a point because I have not verified today's car price and loan numbers (Experian, Cox/KBB), and the "poor vs rich" framing risks talking down to viewers. Strong candidate for tomorrow.
- **#3:** Evergreen and plain, but there is no breakout in today's scout for it, so the demand evidence is weaker.

**Pick: #1.** It has the largest live demand signal in the niche (385K and still climbing), every number comes from an official or named source, and it ties to two existing AMM videos, which gives a viewer somewhere to go next. #2 is queued for 4 Dec to test the car loan cluster with the same comparison-number hook.

---

## 3. Hook & Script Writer

### What changed vs the last piece and why
The last Short (26 Nov, Roth income limit) opened on a rule and got 4 views. Today's Short opens on a **dollar figure plus a surprise about who pays**, the same family as our only breakout (car loan: "who owes more"). It is one idea, and the close points to our existing credit card long videos.

### Hook variants (on screen at frame 0, spoken at the same time)
| | Hook | Family | Words |
|---|---|---|---|
| A | **Pay in full? The store still paid $2.35.** | surprising number | 8 |
| B | You never pay interest. Your bank still gets paid. | surprise / hidden | 9 |
| C | 43% pay in full. Banks still earn on them. | surprising number | 9 |

**Recommended: A.** It has a concrete dollar figure, a twist ("the store", not you) and an open loop (paid to whom?). The viewer cannot guess the answer and cares about it. B is the backup for an A/B test. C makes the viewer do maths in second one.
Label on screen under the hook, small: "per $100 on a Visa/Mastercard credit card, 2024 avg".

### Script (target about 38 s, about 105 spoken words, Maya and Jordan chat)
Never opens mid-dialogue: beat 1 is the hook card, spoken by Maya as a statement.

| # | Time | Speaker | Line | Source |
|---|---|---|---|---|
| 1 | 0.0–2.5 | MAYA (hook, text on screen at frame 0) | "Pay your card in full? The store still paid two thirty-five." | [S1] |
| 2 | 2.5–5.5 | JORDAN | "Wait. I never pay interest. Who's making money off me?" | — |
| 3 | 5.5–11.5 | MAYA | "Not off you. Off the store. Every hundred dollars you swipe on a Visa or Mastercard credit card, the store paid about two thirty-five in swipe fees last year." | [S1] |
| 4 | 11.5–13.5 | JORDAN | "Paid to who?" | — |
| 5 | 13.5–17.5 | MAYA | "It's called interchange. It exists to pay the bank that issued your card." | [S2] |
| 6 | 17.5–19.5 | JORDAN | "So my rewards…" | — |
| 7 | 19.5–25.0 | MAYA | "Are your cut. Cardholders earned about one point six percent back. Forty-seven and a half billion dollars in 2024." | [S3] |
| 8 | 25.0–27.0 | JORDAN | "And people who carry a balance?" | — |
| 9 | 27.0–33.5 | MAYA | "Only forty-three percent of cardholders paid in full every month. Card interest charged in 2024: one hundred sixty billion." | [S4], [S5] |
| 10 | 33.5–38.0 | MAYA (to camera) | "Pay in full, and the store pays your rewards. Carry a balance, and you pay. Which one are you?" | judgement line built on S1–S5 |

Loop: the last line ("you pay") cuts back to frame 0 ("The store still paid $2.35"), so a rewatch reads as a continuation.
Pinned comment: "Do you pay your card in full every month? Yes or no. 👇" (no emoji in the video itself).

### Sources (every number)
- [S1] **2.35%** average Visa/Mastercard credit card swipe-fee rate in 2024 (up from 2.26% in 2023). Source: **Merchants Payments Coalition** figures, reported by NACS, 20 Mar 2025: https://www.convenience.org/stay-current/news/2025/march/20/3-swipe-fees-hit-record-high-in-2024_research. Caveat: MPC is a **merchant-side advocacy group**. In the description, name it as "Merchants Payments Coalition data". $2.35 per $100 is just 2.35% of $100.
- [S2] Interchange definition: a fee "paid by a merchant or an acquirer for the purpose of compensating an issuer for its role" in the transaction. Source: **Federal Reserve, Regulation II Small Entity Compliance Guide**, https://www.federalreserve.gov/supervisionreg/regiicg.htm. Caveat: Reg II's definition is written for debit. The credit card mechanism is the same (merchant pays, issuer is compensated), but the Fed page itself covers debit. The script says "exists to pay the bank that issued your card" and makes no claim about how big the issuer's share is.
- [S3] Consumers earned **$47.5 billion** in credit card rewards in 2024 (p. 141). The rewards earn rate as a share of purchase volume rose to **1.6%** in the latest period (p. 144). Source: **CFPB, Consumer Credit Card Market Report, Dec 2025**, https://files.consumerfinance.gov/f/documents/cfpb_consumer-credit-card-market-report_2025-12.pdf.
- [S4] "In 2024, **43 percent** of cardholders repaid their account balances in full each month" (p. 69). Same CFPB report.
- [S5] "In 2024, consumers were assessed **$160 billion** in interest charges" (p. 5). Same CFPB report.

Not said, deliberately (could not source today): how the 2.35% splits between issuer and network, whether stores raise prices to cover fees, and issuer profit margins.

---

## 4. Visual Designer — shot list (clean paper, Open Peeps ink, Maya and Jordan)

Global: 1080x1920, off-white paper texture with a faint grain. Black ink line art (Open Peeps), one accent colour (AMM green for money to the bank, muted red for interest). Captions at word level, centred, inside the Shorts safe area (clear of the bottom ~20% and the right-side buttons). No stock footage, no logos of Visa, Mastercard or any bank (generic card drawing only).

| # | Time | Visual | On-screen text | Motion | Notes |
|---|---|---|---|---|---|
| 1 | 0.0–2.5 | **Frame 0:** a big hand-drawn credit card in the centre with a "PAID IN FULL ✓" stamp. A small shop counter on the right with a coin labelled $2.35 sliding off it | **PAY IN FULL? THE STORE STILL PAID $2.35.** Small subtext: "per $100, Visa/Mastercard credit, 2024 avg" | Stamp lands at frame 0 (no fade-in). Coin slides from 0.8 s | Frame-0 test: the hook text is fully readable on the first frame |
| 2 | 2.5–5.5 | Jordan (Open Peeps, hoodie) holding the card, puzzled, with a "?" ink mark | "I never pay interest." | Head tilt, "?" pops | New pose; no repeat of frame 0 |
| 3 | 5.5–11.5 | Split paper: left a shopper with a $100 cart, right the store's till. An ink arrow labelled "2.35%" runs from the till outward | "$100 swipe → store pays ~$2.35" | Arrow draws on; $2.35 counter ticks from $0 | Source tag bottom-left: "Merchants Payments Coalition, 2024" |
| 4 | 11.5–13.5 | Jordan close-up, eyebrows raised | "Paid to WHO?" | Quick zoom 105% | Pattern break at about 12 s |
| 5 | 13.5–17.5 | A flow diagram drawn as ink boxes: Store → Card network → **Your card's bank** (bank box in green) | "INTERCHANGE = fee that pays your card's bank" | Boxes draw left to right; bank box glows green | No real bank names or logos. Source tag: "Federal Reserve, Reg II" |
| 6 | 17.5–19.5 | Jordan looks at a small gift box labelled "Rewards" | "So my rewards…" | Box lid lifts | — |
| 7 | 19.5–25.0 | Maya beside a jar filling with coins; label "1.6% back"; big number above | "$47.5 BILLION in rewards (2024)" | Jar fills; number counts up | Source tag: "CFPB, Dec 2025" |
| 8 | 25.0–27.0 | Jordan points at a second card trailing an ink chain (the balance) | "Carry a balance?" | Chain rattles | Red accent introduced here only |
| 9 | 27.0–33.5 | Bar of 100 small Open Peeps heads: 43 green (paid in full), 57 grey. Then a red stamp: "$160B interest" | "43% pay in full" → "$160 BILLION in interest (2024)" | Heads fill in green; stamp hits at 31 s | Source tag: "CFPB, Dec 2025" |
| 10 | 33.5–38.0 | Maya to camera. Two cards side by side: green "STORE PAYS YOU", red "YOU PAY" | "Which one are you? 👇" (arrow drawing, not emoji, if the font lacks it) | Cards swap places, last frame matches frame-0 layout for the loop | Ends on a frame visually close to frame 0 |

Cover frame (for Instagram and the Shorts shelf): beat 1 art with the hook text, readable at thumbnail size.

---

## 5. Publisher — US-first kit (YouTube Short; Instagram Reel mirror)

### Title options
1. **Pay Your Card in Full? The Store Still Paid $2.35** (recommended; matches frame 0)
2. How Credit Cards Make Money When You Pay in Full
3. You Pay No Interest. So Who Pays Your Card's Bank?

### Description
> You pay your credit card in full and never pay interest. So how does the card make money? Swipe fees. On a $100 Visa or Mastercard credit card purchase, the store paid about $2.35 in 2024 (average rate 2.35%). Those fees, called interchange, pay the bank that issued your card, and part comes back to you as rewards: $47.5 billion in 2024. But only 43% of cardholders paid in full every month, and card interest charged hit $160 billion.
>
> Do you pay in full? Tell us below.
>
> Sources:
> - Swipe-fee rate 2.35% (2024): Merchants Payments Coalition data, via NACS (Mar 2025)
> - Interchange definition: Federal Reserve, Regulation II compliance guide
> - Rewards $47.5B, 1.6% earn rate, 43% pay in full, $160B interest: CFPB Consumer Credit Card Market Report (Dec 2025)
>
> Education only, not financial advice.
>
> #creditcards #personalfinance #moneytips #Shorts

### Hashtags (3 + #Shorts)
#creditcards #personalfinance #moneytips #Shorts

### Tags
credit card, how credit cards make money, pay credit card in full, interchange fee, swipe fee, credit card rewards, credit card interest, cash back, personal finance, money basics

### Other settings
- Related video: "Credit Card Interest Explained with Official Fed Data" (d8d1d1opvYg). This is a judgement call, chosen to give viewers somewhere to go next in the cluster.
- Posting time: around 19:30 UTC (2:30 pm ET), the slot most recent Shorts used. **Judgement**: there is no best-time data in this pull and the sample is too small.
- Altered/synthetic disclosure: the characters are cartoons with a synthetic (Chatterbox) voice and show no realistic people or events. That is probably not the "realistic altered content" YouTube's toggle targets. **Judgement**; follow the AMM repo's standing setting.
- Upload as **private**; Sid schedules and publishes (Sid's rule). No render requested today without Sid's go.

### Instagram Reel caption (mirror)
> Pay your card in full? The store still paid $2.35 on every $100. Here's who gets it. Sources in comments (CFPB, Federal Reserve, Merchants Payments Coalition). Do you pay in full: yes or no?
> #creditcards #personalfinance #moneytips

### Verified vs judgement
- **Verified (sourced today):** every number in the script and description (S1–S5); scout demand numbers (data/scout/2026-12-03.md); that US explainers for the search phrase exist (Time, NerdWallet, Bankrate, Motley Fool, web search 3 Dec).
- **Judgement:** title ranking, hashtag and tag choice, posting time, related-video pick, the disclosure call, and the close line "Pay in full, and the store pays your rewards. Carry a balance, and you pay." That line is an interpretation built on the sources, not a quoted fact.
- **Not done:** search volume for each keyword was not pulled (no vidIQ or keyword tool used, to avoid spending credits). The rule asks for live US keyword research; today this is web search evidence only.

---

## 6. Reach, self-score, hypothesis, question

### Reach action for today
Draft 2 comments for Sid to post by hand on the 385K breakout "How Credit Card Companies Make Money From You (Even If You Pay in Full)". They add value, contain no links and no self-promotion, and come from his own account if he chooses:
1. "The number that surprised me: CFPB says only 43% of cardholders paid in full every month in 2024. So the pay-in-full crowd is actually the minority."
2. "Worth adding: CFPB counted $47.5B in card rewards earned in 2024. The swipe fees stores pay are a big part of what funds that."

(Comment 2 says "a big part of what funds that". That is a judgement phrasing. Sid can drop the second sentence if he wants only the hard fact.)

### Self-score: 7.5/10
- (+) Every number is sourced. The hook passes the frame-0 rule (8 words, number plus surprise). The topic has the strongest live demand in the niche. The RCA caught the reporting lag and the cadence gap.
- (−) No live keyword volumes. The 2.35% comes from an advocacy group. The script is about 105 words, and timing is unverified until a voice pass is run. The cadence blocker is still unknown. This is below the team's 8/10 bar until a render and Hanuman QA have happened.

### Hypothesis (for the ledger)
A frame-0 dollar figure plus a "who actually pays" twist, on a topic with a live 385K breakout, will beat our Short median (about 25 views) and hold better than the 26 Nov Short.
**Judged at 48 h:** ≥ 100 views, ≥ 70% avg viewed, ≥ 1 comment. **At 7 d:** ≥ 1 click-through to the related credit card video (if Studio shows it).
Ready-to-append ledger entry (not written to ledgers/amm.md; this run writes only this pack):
```
## 2026-12-03 — Short: "Pay in full? The store still paid $2.35" (draft)
Hypothesis: number + who-pays twist on a topic with a 385K breakout beats our ~25-view Short median and lifts hold.
Result (48 h / 7 d): pending — not yet rendered or uploaded.
RCA (132 → 22): uploads stopped after 26 Nov (1 vs 3 in window) and 1–2 Dec not yet reported; AMM has no views without fresh uploads.
Lesson: restart daily cadence before judging hooks; samples under 100 views are not evidence.
```

### Question for Hanuman
The plan was 1 Short a day until 1 Dec, but only one Short went up after 25 Nov (26 Nov). **What stopped it: a render or pipeline failure, Actions minutes, or Shorts waiting on Sid's approval?** And what did the 1 Dec Shorts-first review decide for the next two weeks? My proposal: if the blocker is approval, batch today's render go-ahead plus the next 3 Shorts into one APPROVE line, so cadence resumes without a daily ask.
