# फ़ायदे और सीमाएँ

WebMCP से आपकी site पर agents ज़्यादा तेज़ और भरोसेमंद हो जाते हैं, लेकिन यह सिर्फ़ खुले हुए page में काम करता है और अभी trial में है।

## फ़ायदे

- **ज़्यादा भरोसेमंद।** Agent नाम वाला function, typed input के साथ call करता है। उसे अंदाज़ा नहीं लगाना पड़ता कि "Buy" button कौन सा है।
- **कम steps।** एक call कई clicks और screenshots की जगह ले सकता है, इसलिए समय और tokens दोनों कम लगते हैं।
- **आपका code दोबारा काम आता है।** Tool वही function call कर सकता है जो आपका button पहले से call करता है। हो सकता है आपको नया backend न बनाना पड़े।
- **Login भी वही रहता है।** User पहले से signed in है, इसलिए अलग से API key बनाने की ज़रूरत नहीं।
- **Control user के पास रहता है।** वह page को बदलते हुए देखता है और कभी भी काम अपने हाथ में ले सकता है।
- **धीरे-धीरे जोड़ना आसान है।** एक form से शुरू कीजिए। जिनके पास WebMCP नहीं है, उन्हें कोई फ़र्क नहीं दिखता।

## यह सबसे ज़्यादा कहाँ काम आता है

| Site | काम के tools |
|---|---|
| Shop | `search_products`, `add_to_cart` |
| Travel | `search_flights`, `set_filters` |
| Support | `create_ticket`, जिसमें सही जानकारी पहले से भरी हो |
| Dashboard | `set_date_range`, `export_report` |

## सीमाएँ

- **इसे खुला हुआ page चाहिए।** यह इसलिए बना है कि user और agent साथ मिलकर काम करें, background jobs के लिए नहीं। उनके लिए MCP इस्तेमाल कीजिए।
- **Agents इसे बाहर से नहीं ढूँढ सकते।** Page पर कौन से tools हैं, यह जानने के लिए agent को उस page पर जाना ही पड़ता है।
- **यह trial में है।** इसके नाम बदल चुके हैं और फिर बदलेंगे।
- **कुछ ही browsers इसे support करते हैं।** Chrome team के दिसंबर 2026 के plan में Firefox का रुख positive और Safari का रुख opposed (विरोध में) बताया गया है।
- **जटिल pages में मेहनत लगती है।** हो सकता है आपको अपना code थोड़ा सँवारना पड़े, ताकि tools और buttons एक ही functions इस्तेमाल करें।

## इसे कब इस्तेमाल न करें

- ऐसा page जो सिर्फ़ text दिखाता है। Agent उसे वैसे भी पढ़ सकता है।
- ऐसा action जो आप किसी script को नहीं करने देंगे, जैसे एक ही step में account delete करना।
