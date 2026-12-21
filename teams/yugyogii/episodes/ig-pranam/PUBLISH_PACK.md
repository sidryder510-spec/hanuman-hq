# Posting pack: ig-pranam (Instagram-native test, audit fix 6)

Top line: Reviewer score pending render (script 9/10, kit text 9/10; video and cover scored after render). Status: **not queued; waits for Sid's posting OK.**

- **Slot:** 2027-01-05T13:00:00+05:30 (13:00 IST), Instagram Reel + the usual Facebook cross-post. **Never YouTube** (no yt_description in the queue entry), so the YouTube recipe freeze holds.
- **Title (internal):** पैर छूना ज़रूरी है, या नमस्ते काफ़ी?
- **Cover:** `ig-pranam-puppet-thumb.png` (puppet cover, question inside the centre 1:1): पैर छूना ज़रूरी? / मनुस्मृति 2.121
- **Video:** media branch `yugyogi/ig-pranam-puppet.mp4` once rendered.

## Instagram caption (859 characters)
```
बेटा: "पैर छूना ज़रूरी है? नमस्ते काफ़ी है!" दादी: "आशीर्वाद ऐसे नहीं मिलता!" 🚩 सही कौन?

मनुस्मृति (2.121) कहती है कि जो रोज़ बड़ों को आदर से प्रणाम करे और उनकी सेवा करे, उसकी आयु, विद्या, यश और बल बढ़ते हैं। बड़ों के आगे झुकना बहुत पुरानी सीख है। इस बात में दादी सही हैं।

पर श्लोक का शब्द है "अभिवादन", यानी आदर से प्रणाम। उसमें पैर छूने का नियम नहीं लिखा। और दूसरा शब्द है "सेवा"। पैर छू लिए, पर बात नहीं सुनी, तो आधा ही हुआ। इसलिए बेटा भी ग़लत नहीं: दिल से किया नमस्ते भी अभिवादन है।

असली बात मन का झुकना है। हाथ कहाँ जाते हैं, ये उसके बाद की बात है।

आपके घर में बड़ों को कैसे प्रणाम करते हैं? कमेंट में एक शब्द लिखिए।

📖 स्रोत: मनुस्मृति 2.121। "अभिवादन" और "सेवा" का अर्थ चैनल की अपनी समझ है। दृश्य और आवाज़ AI से बने हैं।

#संस्कार #सनातनधर्म #प्रणाम #HinduCulture #Sanskar

रोज़ सुबह और शाम एक नई अनसुनी कथा। एक भी न छूटे, YugYogii को फ़ॉलो कीजिए 🙏
```

## Facebook caption (510 characters)
```
बेटा: "पैर छूना ज़रूरी है? नमस्ते काफ़ी है!" दादी: "आशीर्वाद ऐसे नहीं मिलता!" 🚩 सही कौन?

मनुस्मृति (2.121) कहती है कि जो रोज़ बड़ों को आदर से प्रणाम करे और उनकी सेवा करे, उसकी आयु, विद्या, यश और बल बढ़ते हैं। बड़ों के आगे झुकना बहुत पुरानी सीख है। इस बात में दादी सही हैं।

आपके घर में बड़ों को कैसे प्रणाम करते हैं? कमेंट में एक शब्द लिखिए।

📖 स्रोत: मनुस्मृति 2.121। "अभिवादन" और "सेवा" का अर्थ चैनल की अपनी समझ है। दृश्य और आवाज़ AI से बने हैं।

रोज़ सुबह और शाम एक नई कथा। एक भी न छूटे, Page फ़ॉलो कीजिए 🙏
```

## First comment (posted by default, Instagram and Facebook)
```
एक शब्द में बताइए: आपके घर में बड़ों को कैसे प्रणाम करते हैं? 🙏
```

## After Sid's OK
Append to `teams/yugyogii/meta_queue.json`: {"id": "ig-pranam", "at": "2027-01-05T13:00:00+05:30", "video": <media URL>, "cover": <thumb URL>, "title": <title>,
"caption": <Facebook caption>, "ig_caption": <Instagram caption>, "first_comment": <first comment>, "note": "Instagram-native test (fix 6); Sid's OK <date>; no YouTube"}.
