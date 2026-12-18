# कुरुक्षेत्र में अर्जुन ने धनुष क्यों रख दिया? गीता का जवाब — posting pack (YouTube long cut, redo). NOT QUEUED: waits for Sid's posting OK.
Why: Sid, 17 Dec 2026: "if the already scheduled videos on yt are not likely to bring more views we cancel the scheduled upload ... redo the yt videos with the new rules". Review: teams/yugyogii/reviews/review-2026-12-17-yt-schedule.md.
Slot: Fri 18 Dec 2026, 19:30 IST (2026-12-18T19:30:00+05:30), YouTube only (the 18 Dec evening YT slot emptied when hanuman-08 was pulled). FB and IG stay as queued.
Length: 149.7 s, Gemini Charon, one request (take.json requests 1, split_ok). Per-line pace 2.32-2.96 words/s, median 2.64, no speed-up.
Comp: tools/yugyogii/puppet/lgita.jsx (24 scenes, one per line; long version of rgita.jsx). Topic from: Krishna Vani 'When no one supports you in life, remember these 7 things' (4,050x its channel median, 1.35M views; scout 13 Dec). Own script, art and voice.
Video: https://raw.githubusercontent.com/sidryder510-spec/hanuman-hq/media/yugyogi/long-gita-akela-puppet.mp4
Cover: https://raw.githubusercontent.com/sidryder510-spec/hanuman-hq/media/yugyogi/long-gita-akela-puppet-thumb.png (अर्जुन ने धनुष क्यों रखा? / गीता का जवाब; text, faces and bow inside the centre 1:1)

Title (YouTube): कुरुक्षेत्र में अर्जुन ने धनुष क्यों रख दिया? गीता का जवाब 🚩 Bhagavad Gita Arjuna Krishna #shorts
Description:
युद्ध शुरू होने से ठीक पहले, कुरुक्षेत्र में, पांडवों के सबसे बड़े धनुर्धर अर्जुन ने अपना गांडीव नीचे रख दिया और कहा, "मैं नहीं लड़ूँगा।" सामने भीष्म पितामह थे, गुरु द्रोण थे, अपने ही भाई, बेटे और मित्र थे। मुँह सूख गया, शरीर काँपने लगा, और वे शोक में रथ पर बैठ गए। तब श्रीकृष्ण ने, जैसे मुस्कुराते हुए, दोनों सेनाओं के बीच वह कहा जिसे हम गीता कहते हैं।
रोज़ सुबह और शाम एक नई कथा। एक भी न छूटे, चैनल सब्सक्राइब कीजिए 🔔
जब कोई साथ न दे, तब गीता की दो बातें: पहली, अपना उद्धार ख़ुद करो, आप ही अपने मित्र हैं और आप ही अपने शत्रु (गीता 6.5-6.6)। दूसरी, जो मुझे पूरे मन से याद करते हैं, उनकी कमी मैं पूरी करता हूँ और जो उनके पास है उसकी रक्षा करता हूँ (गीता 9.22)। अंत में कृष्ण ने कहा, "मा शुचः", शोक मत करो (18.66), और अर्जुन ने कहा, "करिष्ये वचनं तव", आप जो कहें, वही करूँगा (18.73)। फिर वही अर्जुन गांडीव उठाकर खड़े हुए।
गीता जयंती 20 दिसंबर पर कमेंट में बताइए: 1 मैं ख़ुद उठूँगा, 2 कृष्ण पर भरोसा, या 3 दोनों?
Source: भगवद गीता 1.21-32, 1.47, 2.3, 2.7, 2.9, 2.10, 6.5, 6.6, 9.22, 18.66, 18.73; अर्जुन का फिर धनुष उठाना: महाभारत, भीष्म पर्व।
"हमारी सीख" वाली पंक्ति चैनल की अपनी राय है, ग्रंथ का कथन नहीं। दृश्य और आवाज़ AI से बने हैं।
Why did Arjuna put down his bow at Kurukshetra? The Bhagavad Gita story in Hindi: Arjuna's despair, Krishna's answer, Gita 6.5, 9.22, 18.66. Gita Jayanti 2026.
#गीताजयंती #GitaJayanti #BhagavadGita #श्रीकृष्ण #Arjuna #shorts

First comment (YouTube; pinning is your tap in Studio):
गीता जयंती पर बताइए, आप क्या चुनेंगे? 1 मैं ख़ुद उठूँगा 2 कृष्ण पर भरोसा 3 दोनों। नंबर लिखिए 🚩
रोज़ सुबह और शाम एक नई कथा। एक भी न छूटे, चैनल सब्सक्राइब कीजिए 🔔

CTA: spoken in the last line (comment 1, 2 or 3) and on screen ("कमेंट कीजिए", then "सब्सक्राइब कीजिए" pill held to the end, inside the centre 1:1).
AI disclosure: YouTube altered/synthetic = Yes (yt_upload.py sets containsSyntheticMedia; description says AI).
thumbs.json match: "अर्जुन ने धनुष क्यों".

After Sid's OK only:
1. teams/yugyogii/yt_queue.json entry (id long-gita-akela, at 2026-12-18T19:30:00+05:30, video and cover above, title, yt_description, first_comment).
2. teams/yugyogii/thumbs.json item (match, cover, first comment).
3. yt_hold on remake-gita-akela in meta_queue.json (its 20 Dec YouTube short only; FB/IG keep it), which opens the 20 Dec 19:30 YouTube slot for the next long cut.
Upload needs at least 15 min before the slot; a push of yt_queue.json starts it at once.
Measure: part of the 20-upload recipe (fix 3); read 7 days after the 20th recipe upload. Kept shorts are not counted.
