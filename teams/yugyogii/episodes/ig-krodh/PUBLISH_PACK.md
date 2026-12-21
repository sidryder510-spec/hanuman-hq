# Posting pack: ig-krodh (Instagram-native test, audit fix 6)

Top line: Reviewer score pending render (script 9/10, kit text 9/10; video and cover scored after render). Status: **not queued; waits for Sid's posting OK.**

- **Slot:** 2027-01-04T13:00:00+05:30 (13:00 IST), Instagram Reel + the usual Facebook cross-post. **Never YouTube** (no yt_description in the queue entry), so the YouTube recipe freeze holds.
- **Title (internal):** गुस्से में बोल दिया, तो क्या हुआ?
- **Cover:** `ig-krodh-puppet-thumb.png` (puppet cover, question inside the centre 1:1): गुस्से में बोला? / गीता की 8 सीढ़ियाँ
- **Video:** media branch `yugyogi/ig-krodh-puppet.mp4` once rendered.

## Instagram caption (876 characters)
```
पापा: "गुस्से में बोल दिया, तो क्या हुआ?" बेटी: "पर बोले शब्द वापस नहीं आते!" 🚩 सही कौन?

गीता के दूसरे अध्याय में कृष्ण गुस्से की पूरी सीढ़ी बताते हैं (गीता 2.62-63)। किसी बात को बार-बार सोचने से लगाव होता है, लगाव से चाह, और चाह पूरी न हो तो गुस्सा।

फिर गुस्से से मन में धुंध, धुंध से याद का जाना, याद गई तो समझ गई, और समझ गई तो इंसान गिर जाता है। गुस्सा इस सीढ़ी का बीच का डंडा है। इसलिए बेटी सही है: गुस्से के शब्द उस धुंध में निकलते हैं।

पर पापा भी ग़लत नहीं। गुस्सा आना इंसानी है। गीता सीढ़ी की पहली पायदान पर रुकने को कहती है। अगली बार बोलने से पहले एक लंबी साँस लीजिए।

आपके घर में गुस्सा सबसे जल्दी किसे आता है? कमेंट में एक शब्द लिखिए।

📖 स्रोत: श्रीमद्भगवद्गीता 2.62-63। साँस वाली सलाह चैनल की अपनी है। दृश्य और आवाज़ AI से बने हैं।

#भगवदगीता #क्रोध #श्रीकृष्ण #BhagavadGita #GitaWisdom

रोज़ सुबह और शाम एक नई अनसुनी कथा। एक भी न छूटे, YugYogii को फ़ॉलो कीजिए 🙏
```

## Facebook caption (480 characters)
```
पापा: "गुस्से में बोल दिया, तो क्या हुआ?" बेटी: "पर बोले शब्द वापस नहीं आते!" 🚩 सही कौन?

गीता के दूसरे अध्याय में कृष्ण गुस्से की पूरी सीढ़ी बताते हैं (गीता 2.62-63)। किसी बात को बार-बार सोचने से लगाव होता है, लगाव से चाह, और चाह पूरी न हो तो गुस्सा।

आपके घर में गुस्सा सबसे जल्दी किसे आता है? कमेंट में एक शब्द लिखिए।

📖 स्रोत: श्रीमद्भगवद्गीता 2.62-63। साँस वाली सलाह चैनल की अपनी है। दृश्य और आवाज़ AI से बने हैं।

रोज़ सुबह और शाम एक नई कथा। एक भी न छूटे, Page फ़ॉलो कीजिए 🙏
```

## First comment (posted by default, Instagram and Facebook)
```
एक शब्द में बताइए: आपके घर में गुस्सा सबसे जल्दी किसे आता है? 🙏
```

## After Sid's OK
Append to `teams/yugyogii/meta_queue.json`: {"id": "ig-krodh", "at": "2027-01-04T13:00:00+05:30", "video": <media URL>, "cover": <thumb URL>, "title": <title>,
"caption": <Facebook caption>, "ig_caption": <Instagram caption>, "first_comment": <first comment>, "note": "Instagram-native test (fix 6); Sid's OK <date>; no YouTube"}.
