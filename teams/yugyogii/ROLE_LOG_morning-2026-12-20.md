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

## 5. Voice — 8/10
17 Dec, on Sid's "Voice all 7": Gemini Charon, one request per part (run 49981765423, commit 0bd45b5), even_pace applied.
Lengths: ambarisha 56.2 s, neelkanth 48.6, atri-tridev 52.8, 24-guru 66.2, anna 51.6, lakshmi 58.6, sankashti 48.9.
24-guru runs past the 62 s target (the list lines slow to ~1.7 words/s); kept rather than spend another Gemini request.
Watch its retention at 48 h; if it drops off in the list lines, cut that line for future list scripts.

## 6. Visual Designer — 8/10
Puppet comps m{amba,neel,atri,guru,anna,laksh,sank}.jsx: one scene per line, question on frame 0, CTA options and
follow pill on the last two lines. Shared morning props (Shiva, Vishnu, Lakshmi, Ganesha, Diya, Thali, Durva, Bust...)
live in each comp file because the render stages only kit.jsx. Every scene was drawn to SVG and checked by eye before
the render; fixes made: king off the river, bigger pot and neck close-up, real head-and-shoulder busts, temple/cow
scale, calm (not sad) face for "शांत", lota in the hand. Covers: free Z-Image CPU run (covers-morning-2026-12-20,
2 takes per reel), composed with cover_compose.py, title and faces inside the centre 1:1.

Cover picks (17 Dec): ambarisha-a, neelkanth-a, atri-b, guru-a, anna-b, lakshmi-a, sankashti-a. Each checked at 9:16, 3:4 and
1:1: title, pill and the main face inside the centre square. Short titles set on one line (COVER_LINES=1) where two lines
would cover a face (Atri, Shiva's throat). The stills run first committed nothing (no images/ folder); fixed in
yugyogii-stills-cpu.yml (mkdir + from_run input) and the same images committed from the run's artifacts, no remake.

## 7. Editor — 9/10 (all 7 rendered and checked, 17 Dec ~11:50 IST)
Renders go one at a time (the puppet workflow keeps only one waiting run). Each output checked from frames at
0.05 s, 1.6 s and every 1/8 of the length plus the thumb; any faint pill re-checked a second later (all were mid-fade).
Lengths: ambarisha 57.4 s, neelkanth 49.8 s, atri-tridev 54.1 s, 24-guru 67.5 s (over the 62 s target, kept for the list
of gurus), anna 52.8 s, lakshmi 59.8 s, sankashti 50.2 s. All: question at frame 0, teaser pill by 1.6 s, captions inside
the frame, comment options + follow ask at the end. One fix: sankashti salt label rendered as a dark blob (dark fill on a
dark stroke), redrawn without the stroke and re-rendered (msank.jsx). Media: media/yugyogi/morning-<ep>-puppet.mp4.

## 8. Publisher — 9/10 (all 7 queued, 17 Dec ~12:55 IST)
PUBLISH_PACK.md in each morning-* folder: YT title/description (subscribe line on line 2), first comment (question +
subscribe line, pin in Studio), FB caption ending with the Page follow line, IG caption with one 🚩 in line 1 and the
YugYogii follow line, AI label on. Nothing enters meta_queue.json or thumbs.json until Sid's posting OK.
Sid said "Yes" to queuing all 7 (17 Dec 12:50 IST, main chat). Added to meta_queue.json (IG + FB, first comments) at
07:30 IST Sun 20 - Sat 26 Dec, and to thumbs.json (YouTube direct upload, AI label, first comment for Sid to pin).
