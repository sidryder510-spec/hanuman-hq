# Posting pack: ig-mandir (Instagram-native test, audit fix 6)

Top line: Reviewer score pending render (script 9/10, kit text 9/10; video and cover scored after render). Status: **not queued; waits for Sid's posting OK.**

- **Slot:** 2027-01-03T13:00:00+05:30 (13:00 IST), Instagram Reel + the usual Facebook cross-post. **Never YouTube** (no yt_description in the queue entry), so the YouTube recipe freeze holds.
- **Title (internal):** भगवान हर जगह हैं, तो मंदिर क्यों?
- **Cover:** `ig-mandir-puppet-thumb.png` (puppet cover, question inside the centre 1:1): मंदिर क्यों जाएँ? / गीता: दोनों सही
- **Video:** media branch `yugyogi/ig-mandir-puppet.mp4` once rendered.

## Instagram caption (897 characters)
```
बेटा: "भगवान तो हर जगह हैं, फिर मंदिर क्यों?" माँ: "बहस मत करो!" 🚩 सही कौन?

गीता में दोनों की बात है। श्रीकृष्ण कहते हैं कि ईश्वर हर प्राणी के हृदय में रहते हैं (गीता 18.61)। यानी भगवान को ढूँढने के लिए कहीं जाना नहीं पड़ता। इस बात में बेटा सही है।

पर इसी गीता में कृष्ण कहते हैं कि प्रेम से दिया एक पत्ता, एक फूल, एक फल या थोड़ा जल भी वो स्वीकार करते हैं (गीता 9.26)। मंदिर वो जगह है जहाँ हम रुककर ये प्रेम देते हैं। भगवान को मंदिर की ज़रूरत नहीं, हमें उस रुकने की ज़रूरत है। इस बात में माँ सही हैं।

और जिस दिन मंदिर न जा सकें? उस दिन घर में एक दिया जलाइए। हृदय वाले भगवान वहीं हैं।

आपके घर में कौन सही होता, बेटा या माँ? कमेंट में एक शब्द लिखिए।

📖 स्रोत: श्रीमद्भगवद्गीता 18.61 और 9.26। "रुकने" वाली बात चैनल की अपनी समझ है। दृश्य और आवाज़ AI से बने हैं।

#भगवदगीता #सनातनधर्म #श्रीकृष्ण #BhagavadGita #HinduDharma

रोज़ सुबह और शाम एक नई अनसुनी कथा। एक भी न छूटे, YugYogii को फ़ॉलो कीजिए 🙏
```

## Facebook caption (486 characters)
```
बेटा: "भगवान तो हर जगह हैं, फिर मंदिर क्यों?" माँ: "बहस मत करो!" 🚩 सही कौन?

गीता में दोनों की बात है। श्रीकृष्ण कहते हैं कि ईश्वर हर प्राणी के हृदय में रहते हैं (गीता 18.61)। यानी भगवान को ढूँढने के लिए कहीं जाना नहीं पड़ता। इस बात में बेटा सही है।

आपके घर में कौन सही होता, बेटा या माँ? कमेंट में एक शब्द लिखिए।

📖 स्रोत: श्रीमद्भगवद्गीता 18.61 और 9.26। "रुकने" वाली बात चैनल की अपनी समझ है। दृश्य और आवाज़ AI से बने हैं।

रोज़ सुबह और शाम एक नई कथा। एक भी न छूटे, Page फ़ॉलो कीजिए 🙏
```

## First comment (posted by default, Instagram and Facebook)
```
एक शब्द में बताइए: आपके घर में कौन सही होता, बेटा या माँ? 🙏
```

## After Sid's OK
Append to `teams/yugyogii/meta_queue.json`: {"id": "ig-mandir", "at": "2027-01-03T13:00:00+05:30", "video": <media URL>, "cover": <thumb URL>, "title": <title>,
"caption": <Facebook caption>, "ig_caption": <Instagram caption>, "first_comment": <first comment>, "note": "Instagram-native test (fix 6); Sid's OK <date>; no YouTube"}.
