# Trial और Setup

WebMCP सबके लिए चालू नहीं है। आप इसे अपने computer पर एक Chrome flag से आज़मा सकते हैं, या किसी public site पर एक मुफ़्त trial token से।

## Trial अभी कहाँ है

यह जानकारी 30 दिसंबर 2026 को जाँची गई थी। Trials जल्दी बदलते हैं, इसलिए शुरू करने से पहले [Chrome docs](https://developer.chrome.com/docs/ai/webmcp) देख लीजिए।

| सवाल | जवाब |
|---|---|
| यह किस तरह का trial है? | Chrome का **origin trial**: feature सिर्फ़ उन sites पर चालू होता है जो register करती हैं |
| कौन से versions में? | Chrome 149 से 166। इसे सितंबर में और फिर दिसंबर 2026 में बढ़ाया गया। |
| कितना खर्च है? | कुछ नहीं |
| क्या यह release होगा? | Chrome team ने इसे Chrome 162 में सबके लिए चालू करने का प्रस्ताव रखा है। इसे मंज़ूरी मिलने की कोई जानकारी हमें अभी तक नहीं मिली। |
| क्या बदलेगा? | Trial में मौजूदा API है, और draft में पहले से नए नाम आ चुके हैं। अपना code update करने की तैयारी रखिए। |

## Demo आज़माइए

नीचे का demo एक छोटी सी shop है, जिसमें दो tools हैं। इसे इस्तेमाल करने के लिए:

1. [Trial में शामिल हों](join-the-trial.md) में बताया गया flag चालू कीजिए।
2. Demo के नीचे "पूरी स्क्रीन पर खोलें" चुनिए।
3. Buttons दबाइए। वे tools को उसी तरह call करते हैं जैसे कोई agent करता है।

## इस section में

| विषय | आप क्या सीखेंगे |
|---|---|
| [Trial में शामिल हों](join-the-trial.md) | Local flag, token और उसे कहाँ रखना है |
| [JavaScript Tools](javascript-tools.md) | Tool को register करना, जाँचना और हटाना |
| [Form Tools](form-tools.md) | HTML form को tool में बदलना |
| [Test और Debug](test-and-debug.md) | DevTools में अपने tools देखना और आम समस्याएँ ठीक करना |
