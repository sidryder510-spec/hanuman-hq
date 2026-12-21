# Posting pack: ig-vrat (Instagram-native test, audit fix 6)

Top line: Reviewer score pending render (script 9/10, kit text 9/10; video and cover scored after render). Status: **not queued; waits for Sid's posting OK.**

- **Slot:** 2027-01-06T13:00:00+05:30 (13:00 IST), Instagram Reel + the usual Facebook cross-post. **Never YouTube** (no yt_description in the queue entry), so the YouTube recipe freeze holds.
- **Title (internal):** कड़ा उपवास, बड़ा पुण्य?
- **Cover:** `ig-vrat-puppet-thumb.png` (puppet cover, question inside the centre 1:1): कड़ा व्रत = बड़ा पुण्य? / गीता 6.16
- **Video:** media branch `yugyogi/ig-vrat-puppet.mp4` once rendered.

## Instagram caption (829 characters)
```
माँ: "आज निर्जल व्रत रखूँगी, पानी भी नहीं!" बेटी: "माँ, आपकी तबीयत?" 🚩 सही कौन?

गीता में कृष्ण कहते हैं कि साधना उसकी नहीं होती जो बहुत खाता है, और उसकी भी नहीं जो बिल्कुल नहीं खाता (गीता 6.16)। अगले श्लोक में: जिसका खाना, सोना और जागना संतुलित है, उसका योग दुख मिटाता है (गीता 6.17)। तो बेटी की चिंता गीता के साथ है।

पर माँ भी सही हैं। व्रत मन को साधने का अभ्यास है, और उसका संकल्प बड़ी बात है। गीता व्रत को मना नहीं करती, अति को मना करती है।

परंपरा में फलाहार वाला व्रत भी पूरा व्रत माना जाता है। तबीयत ठीक न हो, तो व्रत से पहले डॉक्टर से पूछिए।

आपके घर में सबसे कड़ा व्रत कौन रखता है? कमेंट में एक शब्द लिखिए।

📖 स्रोत: श्रीमद्भगवद्गीता 6.16-17। फलाहार वाली बात परंपरा है। दृश्य और आवाज़ AI से बने हैं।

#व्रत #उपवास #भगवदगीता #Vrat #BhagavadGita

रोज़ सुबह और शाम एक नई अनसुनी कथा। एक भी न छूटे, YugYogii को फ़ॉलो कीजिए 🙏
```

## Facebook caption (539 characters)
```
माँ: "आज निर्जल व्रत रखूँगी, पानी भी नहीं!" बेटी: "माँ, आपकी तबीयत?" 🚩 सही कौन?

गीता में कृष्ण कहते हैं कि साधना उसकी नहीं होती जो बहुत खाता है, और उसकी भी नहीं जो बिल्कुल नहीं खाता (गीता 6.16)। अगले श्लोक में: जिसका खाना, सोना और जागना संतुलित है, उसका योग दुख मिटाता है (गीता 6.17)। तो बेटी की चिंता गीता के साथ है।

आपके घर में सबसे कड़ा व्रत कौन रखता है? कमेंट में एक शब्द लिखिए।

📖 स्रोत: श्रीमद्भगवद्गीता 6.16-17। फलाहार वाली बात परंपरा है। दृश्य और आवाज़ AI से बने हैं।

रोज़ सुबह और शाम एक नई कथा। एक भी न छूटे, Page फ़ॉलो कीजिए 🙏
```

## First comment (posted by default, Instagram and Facebook)
```
एक शब्द में बताइए: आपके घर में सबसे कड़ा व्रत कौन रखता है? 🙏
```

## After Sid's OK
Append to `teams/yugyogii/meta_queue.json`: {"id": "ig-vrat", "at": "2027-01-06T13:00:00+05:30", "video": <media URL>, "cover": <thumb URL>, "title": <title>,
"caption": <Facebook caption>, "ig_caption": <Instagram caption>, "first_comment": <first comment>, "note": "Instagram-native test (fix 6); Sid's OK <date>; no YouTube"}.
