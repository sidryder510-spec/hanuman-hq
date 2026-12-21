# Posting pack: ig-muhurt (Instagram-native test, audit fix 6)

Top line: Reviewer score pending render (script 9/10, kit text 9/10; video and cover scored after render). Status: **not queued; waits for Sid's posting OK.**

- **Slot:** 2027-01-07T13:00:00+05:30 (13:00 IST), Instagram Reel + the usual Facebook cross-post. **Never YouTube** (no yt_description in the queue entry), so the YouTube recipe freeze holds.
- **Title (internal):** रात 2 बजे सोए, फिर भी ब्रह्म मुहूर्त?
- **Cover:** `ig-muhurt-puppet-thumb.png` (puppet cover, question inside the centre 1:1): ब्रह्म मुहूर्त ज़रूरी? / शास्त्र की एक शर्त
- **Video:** media branch `yugyogi/ig-muhurt-puppet.mp4` once rendered.

## Instagram caption (840 characters)
```
पापा: "ब्रह्म मुहूर्त में उठो, सुबह 5 बजे!" बेटा: "पापा, रात 2 बजे सोया था!" 🚩 सही कौन?

मनुस्मृति (4.92) कहती है: ब्रह्म मुहूर्त में जागो, और दिन के धर्म और काम के बारे में सोचो। परंपरा में ब्रह्म मुहूर्त सूरज उगने से करीब डेढ़ घंटा पहले का समय है। जल्दी उठना पुरानी सीख है, इसमें पापा सही हैं।

पर गीता के छठे अध्याय (6.16) में कृष्ण कहते हैं कि बहुत जागने वाले का योग भी नहीं सधता। रात दो बजे तक जागना और पाँच बजे उठना, ये दोनों अतियाँ एक साथ हैं।

इसलिए बेटा भी ग़लत नहीं। जल्दी उठने की शुरुआत, जल्दी सोने से होती है।

आपके घर में सुबह सबसे पहले कौन उठता है? कमेंट में एक शब्द लिखिए।

📖 स्रोत: मनुस्मृति 4.92, श्रीमद्भगवद्गीता 6.16। ब्रह्म मुहूर्त का समय परंपरा से। दृश्य और आवाज़ AI से बने हैं।

#ब्रह्ममुहूर्त #सनातनधर्म #दिनचर्या #BrahmaMuhurta #HinduDharma

रोज़ सुबह और शाम एक नई अनसुनी कथा। एक भी न छूटे, YugYogii को फ़ॉलो कीजिए 🙏
```

## Facebook caption (535 characters)
```
पापा: "ब्रह्म मुहूर्त में उठो, सुबह 5 बजे!" बेटा: "पापा, रात 2 बजे सोया था!" 🚩 सही कौन?

मनुस्मृति (4.92) कहती है: ब्रह्म मुहूर्त में जागो, और दिन के धर्म और काम के बारे में सोचो। परंपरा में ब्रह्म मुहूर्त सूरज उगने से करीब डेढ़ घंटा पहले का समय है। जल्दी उठना पुरानी सीख है, इसमें पापा सही हैं।

आपके घर में सुबह सबसे पहले कौन उठता है? कमेंट में एक शब्द लिखिए।

📖 स्रोत: मनुस्मृति 4.92, श्रीमद्भगवद्गीता 6.16। ब्रह्म मुहूर्त का समय परंपरा से। दृश्य और आवाज़ AI से बने हैं।

रोज़ सुबह और शाम एक नई कथा। एक भी न छूटे, Page फ़ॉलो कीजिए 🙏
```

## First comment (posted by default, Instagram and Facebook)
```
एक शब्द में बताइए: आपके घर में सुबह सबसे पहले कौन उठता है? 🙏
```

## After Sid's OK
Append to `teams/yugyogii/meta_queue.json`: {"id": "ig-muhurt", "at": "2027-01-07T13:00:00+05:30", "video": <media URL>, "cover": <thumb URL>, "title": <title>,
"caption": <Facebook caption>, "ig_caption": <Instagram caption>, "first_comment": <first comment>, "note": "Instagram-native test (fix 6); Sid's OK <date>; no YouTube"}.
