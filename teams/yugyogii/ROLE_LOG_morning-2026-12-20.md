# Role log: YugYogii morning reels, Sun 20 - Sat 26 Dec 2026 (07:30 IST)

Task from the main chat, Sid 17 Dec 08:13 IST: "What about morning schrit" / "Schedule". Morning rule (Sid 16 Dec):
dated events on the day or a day early, otherwise a weekday practice. No evening topic repeated (Gita, Gotra, Narak,
Kutta, Dwarka, Manav, Sabarimala). Status: scripts written and source-checked, **waiting for Sid's script OK**.
Nothing voiced, rendered or queued.

## 1. Scout (calendar + topic pick) — 9/10
Calendar checked 17 Dec on hindutone, hindu-blog, thedailyjagran, prokerala (drikpanchang fetch failed).

| Day | Slot | Event (sources agree) | Topic | Hook kind |
|---|---|---|---|---|
| Sun 20 | 07:30 | Mokshada Ekadashi + Gita Jayanti (Gita done Sat 19 in gita-surya) | morning-ambarisha: Ambarish, Durvasa and the Sudarshan chakra | temple-style mystery |
| Mon 21 | 07:30 | Soma Pradosh | morning-neelkanth: why the blue mark is called an ornament | hidden fact |
| Tue 22 | 07:30 | eve of Datta Jayanti | morning-atri-tridev: Atri called one God, three came | paradox |
| Wed 23 | 07:30 | Datta Jayanti | morning-24-guru: Dattatreya's 24 gurus, Pingala's lesson | hidden fact |
| Thu 24 | 07:30 | Margashirsha Purnima snan-daan | morning-anna: Upanishad's 4 food rules | own practice |
| Fri 25 | 07:30 | Friday (Lakshmi's day) | morning-lakshmi: where Lakshmi does not live (MBh) | own practice |
| Sat 26 | 07:30 | Sankashti Chaturthi (moonrise ~8:40 PM) | morning-sankashti: why the fast ends at moonrise | own practice |

Skipped: Tulsi Pujan Diwas (25, not scriptural), Annapurna Jayanti as "today" (sources split 23/24), Arudra Darshan (24, south only).

## 2. Hook & Script Writer — 9/10
- 7 × `teams/yugyogii/episodes/morning-*/lines.json`, Charon, Gemini, same style string as gita-surya, gap 0.45 s, cap 62 s.
- Frame 0 = the question; line 2 = second open loop (~3 s in); date line 3; numbered comment ask; mantra close.
- Follow ask: visual `फ़ॉलो कीजिए` pill only (not spoken), caption + first comment carry the spoken ask (team rule).
- Length (calibrated on gita-surya: 156 words = 58.7 s): ambarisha ~60 s, neelkanth ~54, atri ~53, 24-guru ~58,
  anna ~47, lakshmi ~55, sankashti ~48. All under 62 s and FB 90 s.
- No boon promised in any script. Folk/practice parts said as "परंपरा".

## 3. Source check — 9/10
Every line has `src`; full notes in each `sources` field. Checked 17 Dec:
- BhP 9.4 (Ambarish), 8.7 (Neelkanth), 11.7.33-35, 11.8.10, 11.8.25-26, 11.8.44 on vedabase.io; 4.1 on krishnakosh.
- Taittiriya Up. 3.7-3.10 on shlokam.org. MBh Anushasana XI (Ganguli) on sacred-texts. Shiva Purana Rudra Samhita
  Kumara Khanda 18 on vedapath.
- Guards: Avadhuta = Dattatreya said as परंपरा (BhP names him only via 2.7.4 / Shridhara). Moon-arghya said as परंपरा
  (SP 18.46 only says arghya). Lakshmi script claims nothing the MBh text doesn't say (no "dawn sleep"). Pingala's trade
  left out on purpose for a morning family audience; story otherwise as SB 11.8.
- Not done: SB 9.5 (how Ambarish calms the chakra) is not used, so not claimed.

## 4. Analyst (why these) — 8/10
yugyogii-meta-latest.json (16 Dec): the dated-event morning reel (Shani Margi, 10 Dec 07:30) is our breakout: FB 16,696
plays, 127 follows; IG 1,285 views, 15 saves, 18 shares. Other morning reels on IG 409-464 views vs evenings 120-177. So
5 of 7 are dated-event hooks; Fri and the Purnima day lean on a daily practice. Review with the evening test on Dec 27.

## 5-8. Voice, Visual Designer, Editor, Publisher
Not started: they wait for Sid's script OK. Then: Charon voice, puppet .jsx, render, covers (Z-Image + cover_compose,
text in centre 1:1), QA, PUBLISH_PACKs, then Sid's posting OK before anything enters meta_queue.json (07:30 IST slots)
and thumbs.json.
