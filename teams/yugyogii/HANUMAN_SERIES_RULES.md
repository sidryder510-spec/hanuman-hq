# Hanuman series "हनुमान: अनसुनी कथाएँ": plan, fact rules, format (copied from the claude.ai project, 11 Dec 2026)

**From 14 Dec 2026 (Sid: "Follow all the recommendation", traction plan 13 Dec), these override the lines below:**
- **No "भाग N" up front.** Titles (YouTube, IG, FB), the thumbnail, the first spoken line and the first caption line carry the part's own surprising
  hook, never the part number. Each part is a complete story that works for someone who never saw the others. The number appears only on the
  end card (follow pill) and in the caption's last line. The thumbnail's red pill reads "हनुमान: अनसुनी कथाएँ" with no number.
- **Length test E3:** alternate 80-120 s parts (about 180-260 words, `max_total_s` 120) with 42-46 s parts until 4 of each have run; log each part's
  length arm in its PUBLISH_PACK. Decide 2 Jan 2027 on average seconds watched and Page follows per 1,000 FB plays.
- **Facebook first:** the FB caption's first line is a Hindi hook about what the story means for the viewer's own life.

Read this before writing any part. Sid decided (10 Dec): 43 Shorts, under 1 minute, numbered "हनुमान · भाग N", a cliffhanger
each part, format locked to the Shani Margi Short. Live: Part 1 (9 Dec), Part 2 (10 Dec), Part 3 (11 Dec, ends on the gods sending Surasa to test Hanuman).
Next: **Part 4 = Surasa's test** (Sundara 1), because Part 3 promised it. After that, the order below resumes from the
first part not yet made, and each part's last line must set up the part that actually comes next.

## Script rules
- **42 to 46 s, about 95 spoken words** for the control arm of the 14 Dec length test (Sid, 11 Dec: tested against the 50-58 s parts, judged at 48 h on average watch %), Charon voice only
  (Gemini, kathavachak style; copy `engine`, `voice`, `style` from episodes/hanuman-02/lines.json), one steady pace (even_pace.py enforces it).
  **Never fall back to edge-tts Madhur** (Part 3 did and Sid found it slow with pronunciation errors): if Gemini is out of quota, the part waits
  for the reset (about 13:30 IST) and Hanuman tells Sid. Set `max_total_s` to 46 in lines.json (120 for the long arm).
- Hook in 2 s, a new turn every 4-6 s, curiosity cut, punch, **cliffhanger the next part answers exactly as asked**,
  "कमेंट में लिखिए, जय बजरंगबली", mantra "ॐ हं हनुमते नमः".
- **Follow line (Sid, 12 Dec 09:13 IST), from Part 4 on, visual only (no spoken words, length unchanged):** the mantra beat gets a second pill
  "फ़ॉलो कीजिए · भाग N+1" at mantra start + 0.8 s, held to the end (in the scene jsx: `pills: [['ॐ हं हनुमते नमः', L[k]], ['फ़ॉलो कीजिए · भाग N+1', L[k] + 0.8]]`).
  FB/IG caption ends with "अगला भाग कल: Page फ़ॉलो कीजिए 🙏". Judge on follows per 1,000 FB plays vs Parts 2-3.
  **Superseded 16 Dec 2026 (Sid: CTA on every video):** the pill reads just "फ़ॉलो कीजिए" (no part number), and the caption,
  ig_caption, YouTube description and YouTube first-comment lines are the ones in teams/MAHADEV_YUGYOGII.md, "Follow / subscribe ask on every video".
- **Instagram-only caption (Sid, 12 Dec 20:30 IST, test from Part 5):** the PUBLISH_PACK adds an "IG caption:" line that opens on the viewer's
  own life or a reason to save (not the story summary) and still ends with the follow line; put it in meta_queue.json as "ig_caption".
  Facebook keeps the standard caption. Video, cover and time stay the same on all three. Judge after ~10 parts vs Parts 1-4 (IG views, shares, saves).
- **First comment on every post, every platform (Sid, 12 Dec 22:03 IST, all channels):** every PUBLISH_PACK has a "First comment:" line and it
  goes into both meta_queue.json (IG + FB) and thumbs.json (YouTube) as "first_comment". No official API can pin a comment on YouTube,
  Instagram or Facebook, so pinning stays a by-hand step in each app; the bot posts it as the channel's own first comment.
- **Each part must stand alone**: own hook, no recap needed.
- Tag every line in lines.json `src`: V (Valmiki, kanda + sarga), M (Mahabharata), T (Tulsidas), F (folk). Untagged = cut.
- Verse-level check of every V line on valmikiramayan.net or wisdomlib.org; put the links in the episode pack.
- One **takeaway line** before the cliffhanger (what the story teaches, or a practice labelled "परंपरा"); no promised results.
- Dates, slots and event-eve Shorts: teams/yugyogii/PLAN_DEC_2026.md decides what is made each day.
- `lesson_applied` in lines.json: the lesson from the latest video report this part uses, in one line.

## The 43 parts (title | story | source | ends on)
Arc 1 बचपन और शिक्षा: 1 वज्र क्यों? Indra's vajra, the name [V Kishk 66; Uttara 35-36] · 2 शक्ति कैसे भूले? sages' curse
[V Uttara 36] · 3 कौन से वरदान? the gods' boons [V Uttara 36] · 4 सूर्य को गुरु क्यों? learning from Surya [V Uttara 36] ·
5 सूर्य से क्या सीखा? grammar and scriptures facing the moving sun [V Uttara 36] (NOT gurudakshina/Sugriva: that is [F]) ·
6 सुग्रीव का वनवास Vali exiles Sugriva [V Kishk 9-11]
Arc 2 राम से मिलन: 7 भिक्षु कौन था? [V Kishk 3] · 8 राम ने क्या कहा? speech praised, shoulder ride [V Kishk 3-4] · 9 अग्नि की
साक्षी [V Kishk 5] · 10 वचन क्यों भूला? [V Kishk 29-30] · 11 अँगूठी किसे दी? [V Kishk 44] · 12 दक्षिण का दल [V Kishk 41-48]
(22 Dec flex slot: Hanumad Vratam special, "कर्नाटक-आंध्र में हनुमद् व्रत")
Arc 3 सागर तक: 13 गुफा में क्या था? Swayamprabha [V Kishk 50-53] · 14 संपाति का रहस्य [V Kishk 57-63] · 15 सौ योजन कौन?
[V Kishk 65] · 16 जाम्बवान का स्मरण [V Kishk 66] · 17 महेंद्र की छलाँग [V Sundara 1] · 18 तीन परीक्षाएँ? Mainaka, Surasa, Simhika [V Sundara 1-2]
Arc 4 लंका: 19 द्वार पर कौन? "लंका नगरी की रक्षिका" (Lankini is the Manas name; left fist, holding back) [V Sundara 3] ·
20 रावण के महल में [V Sundara 4-9] · 21 क्या ये सीता थीं? Mandodari [V Sundara 10] · 22 अशोक वाटिका [V Sundara 13-15] ·
23 त्रिजटा का स्वप्न [V Sundara 27] · 24 रावण का अल्टीमेटम two months [V Sundara 20-22] · 25 अँगूठी और चूड़ामणि [V Sundara 34-38] ·
26 ब्रह्मास्त्र में बंधे? chooses to be bound [V Sundara 41-48] · 27 रावण की सभा envoy not killed [V Sundara 49-52] ·
28 जलती पूँछ Sita's prayer to Agni [V Sundara 53-54]
Arc 5 युद्ध: 29 क्या सीता सुरक्षित? [V Sundara 55-56] · 30 राम को क्या बताया? [V Sundara 57-66] · 31 पत्थर क्यों तैरे? Nala
builds [V Yuddha 22]; "राम" on stones [F] · 32 हनुमान बनाम धूम्राक्ष [V Yuddha 52] · 33 रावण का वार [V Yuddha 59] ·
34 सेना क्यों गिरी? [V Yuddha 73] · 35 पूरा पर्वत क्यों? herbs hid themselves; their fragrance revives Rama, Lakshmana and the
army (NOT Sushena, NOT "before sunrise") [V Yuddha 74] · 36 लक्ष्मण की शक्ति Sushena, second trip [V Yuddha 100-102]
Arc 6 विजय के बाद: 37 हनुमान ने क्या माँगा? Sita says no [V Yuddha 113] · 38 भरत को खबर [V Yuddha 125] · 39 वरदान: अमरता
[V Uttara 40] · 40 मोतियों की माला: Sita's gift [V Yuddha 128], breaking pearls [F] · 41 भीम का घमंड [M Vana 146-150] ·
42 अर्जुन के रथ पर: promise to Bhima [M Vana 150]; Arjuna's ego, chariot burning [F] · 43 आज भी जीवित? "मान्यता है", never stated as fact
Dated festival Shorts interleave and push parts back. Gate after Part 5: if engaged share is under 40% or comments stay near
zero, stop and rework the format.

## Message rules (every part)
- Name the source whenever it switches: "वाल्मीकि रामायण के अनुसार", "रामचरितमानस में", "लोक कथा", "मान्यता है".
- Boons (Uttara 36), exactly: Indra vajra-proof; Surya 1/100 of his radiance + eloquence; Varuna noose and waters; Yama health,
  no death in battle; Kubera his mace; Shiva his arrows; Vishwakarma his weapons + long life; Brahma his weapons, invincibility,
  change of form. Curse: unnamed sages of the Bhrigu and Angiras lines.
- No comic sound effects or undignified poses for any deity; no injury or blood; fire on buildings, never people burning.
- Rakshasas are story villains only: no real-world or political parallels. Sita is strong, never a prop. No agni-pariksha.
- No promised results (health, money, exams, remedies); traditions labelled "परंपरा". Say वानर, never बंदर.
- Own music only (music.py); no TV serial clips, no label recordings of the Chalisa or bhajans. AI line in every description.
- Description once per part: "सर्ग संख्या संस्करण के अनुसार भिन्न हो सकती है".

## Format (locked to the Shani Short; change one thing at a time, only on data)
Dusk gradient with hills and bunting; diya strip at the bottom; flat puppets standing full-figure, calm and dignified; a Hindi
title pill per beat (2-4 words) at top-centre; simple explainer props; English caption box above the diyas with yellow key
words (Sid may switch to Hindi); soft fades; mantra card at the end. Thumbnail: question title, red "हनुमान: अनसुनी कथाएँ" pill (no part number, 14 Dec),
diya strip, whole design inside the centre 1:1 so YouTube, the Instagram grid and the Facebook Page show all of it (Sid's rule).
Hanuman's puppet is one design for all parts; other characters are designed once in the kit and reused.
