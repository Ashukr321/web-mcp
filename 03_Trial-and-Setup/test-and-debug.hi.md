# Test और Debug

Chrome DevTools किसी page के tools दिखाता है और आपको उन्हें खुद चलाने देता है, इसलिए आप AI agent के बिना भी test कर सकते हैं।

## DevTools में

1. अपना page खोलिए और `F12` दबाइए।
2. **Application** tab खोलिए और sidebar में **WebMCP** चुनिए।
3. **Available Tools** में हर tool अपने description के साथ दिखता है।
4. कोई tool चुनिए, input भरिए और **Run tool** दबाइए।
5. **Invoked Tools** में हर call अपने status, input और output के साथ दिखता है।

## Extension के साथ

- **Model Context Tool Inspector** किसी page के tools की list दिखाता है और उन्हें call करता है।
- Chrome team का **Example Agentic Chrome Extension** tools को एक असली model से जोड़ता है, ताकि आप देख सकें कि model सही tool चुनता है या नहीं। इसके लिए आपकी अपनी API key चाहिए।

## Automated test में

Chrome start करते समय experimental features चालू कीजिए, फिर page में `getTools()` और `executeTool()` इस्तेमाल कीजिए। हमने Chrome 159 के साथ यह switch इस्तेमाल किया (`google-chrome` Linux का command है, इसलिए Windows या macOS पर Chrome का अपना path दीजिए):

```bash
google-chrome --enable-experimental-web-platform-features
```

## क्या test करें

- सही tools सही page पर दिखते हैं, और जब हटने चाहिए तब हट जाते हैं।
- गलत input पर मददगार message आता है और कुछ नहीं बदलता।
- Screen पर दिख रहा page, tool के नतीजे से मेल खाता है।
- WebMCP बंद होने पर भी site काम करती है।
- Model किसी आम वाक्य पर सही tool चुनता है, जैसे "दो green tea जोड़ दो"।

## आम समस्याएँ ठीक करना

| समस्या | क्या जाँचें |
|---|---|
| `document.modelContext` नहीं मिल रहा | क्या flag चालू है, और क्या आपने relaunch किया? Public site पर, क्या token valid है और ठीक इसी address के लिए है? |
| आपके computer पर चलता है, पर live site पर नहीं | Flag सिर्फ़ आपका browser बदलता है। Live site को token चाहिए। |
| `navigator.modelContext` नहीं मिल रहा | यह पुराना नाम है। `document.modelContext` इस्तेमाल कीजिए। |
| Page secure नहीं है | WebMCP को `https://` चाहिए। Local काम के लिए `http://localhost` ठीक है। |
| `<iframe>` में tools नहीं दिख रहे | दूसरी site के page के लिए iframe पर `allow="tools"` चाहिए |
| Agent गलत tool चुनता है | नामों और descriptions को एक-दूसरे से ज़्यादा अलग बनाइए |
