# WebMCP के सवाल

WebMCP पर पंद्रह सवाल, beginner से लेकर design के सवालों तक।

## Beginner

### 1. WebMCP क्या है?

एक प्रस्तावित browser API, जिससे कोई web page किसी AI agent को tools दे सकता है। Agent इधर-उधर click करने की जगह page के functions call करता है।

### 2. हमें इसकी ज़रूरत क्यों है?

Screenshots और clicks से काम करने वाले agents धीमे होते हैं और आसानी से टूट जाते हैं। Tool का एक नाम, साफ़ input और साफ़ नतीजा होता है, इसलिए agent को अंदाज़ा नहीं लगाना पड़ता।

### 3. यह MCP से कैसे अलग है?

MCP के tools server पर चलते हैं और कभी भी काम करते हैं। WebMCP के tools खुले हुए page में चलते हैं और user का login इस्तेमाल करते हैं। MCP release हो चुका है, और WebMCP trial में है।

### 4. क्या WebMCP, MCP की जगह ले लेता है?

नहीं। बिना browser वाले काम के लिए MCP इस्तेमाल कीजिए, और user के खुले हुए page पर होने वाले काम के लिए WebMCP। एक product में दोनों हो सकते हैं।

### 5. क्या मैं इसे आज production में इस्तेमाल कर सकता/सकती हूँ?

सिर्फ़ एक extra की तरह। 30 दिसंबर 2026 को यह Chrome में एक origin trial है। जाँचिए कि API मौजूद है, और सामान्य page को सबके लिए चालू रखिए।

## Intermediate

### 6. Tool जोड़ने के दो तरीके कौन से हैं?

Imperative API में JavaScript इस्तेमाल होता है: `document.modelContext.registerTool()`। Declarative API में HTML इस्तेमाल होता है: form पर `toolname` और `tooldescription`।

### 7. Origin trial क्या है?

किसी नए browser feature को test करने की एक अवधि। आप अपनी site का origin register करते हैं और एक token पाते हैं। फिर वह feature आपके visitors के लिए काम करता है, जब तक token या trial ख़त्म न हो जाए।

### 8. Flag और token में क्या फ़र्क है?

Flag, WebMCP को आपके अपने browser में चालू करता है। Token इसे उन सबके लिए चालू करता है जो Chrome के किसी supported version में आपकी site पर आते हैं।

### 9. Tool को कैसे हटाते हैं?

`registerTool()` को `AbortController` का signal दीजिए और `abort()` call कीजिए। React में यह effect के cleanup में कीजिए।

### 10. `toolautosubmit` क्या करता है?

इससे agent form को submit कर सकता है और user को button नहीं दबाना पड़ता। इसे search जैसे सुरक्षित actions के लिए इस्तेमाल कीजिए, payments के लिए नहीं।

## Advanced

### 11. Tool में `inputSchema` है। क्या आप फिर भी input जाँचेंगे?

हाँ। Schema, agent को रास्ता दिखाता है लेकिन page की रक्षा नहीं करता। `execute` function में जाँचिए, और server पर दोबारा जाँचिए।

### 12. एक page पर user reviews दिखते हैं। इसमें क्या ख़तरा है?

किसी review में agent के लिए छिपे हुए निर्देश हो सकते हैं। `untrustedContentHint` लगाइए, और ऐसे हर action से पहले user से पूछिए जिसमें पैसे लगते हों या जिसे वापस न लिया जा सके।

### 13. जो API बार-बार बदल रही हो, उसे कैसे सँभालते हैं?

WebMCP का सारा code एक छोटी file में रखिए, जो आपके सामान्य functions को call करे। Feature detection इस्तेमाल कीजिए। जब कोई नाम बदले, तो आपको एक ही file update करनी होगी।

## Design के सवाल

### 14. Flight booking site के लिए WebMCP tools design कीजिए।

- `search_flights`: कहाँ से, कहाँ तक, तारीख। सिर्फ़ पढ़ता है।
- `set_filters`: कीमत, stops, airline। सिर्फ़ view बदलता है।
- `select_flight`: search के नतीजे से एक flight ID लेता है।
- **Payment कोई tool नहीं है।** Agent user को payment page तक ले जाता है, और payment user करता है।

वजह भी समझाइए: छोटे tools चुनना आसान होता है, और पैसों का control user के पास रहता है।

### 15. आपको कैसे पता चलेगा कि आपके tools अच्छा काम कर रहे हैं?

20 से 50 असली requests लिखिए, जैसे "दिल्ली के लिए सुबह की flight ढूँढो"। हर एक के लिए जाँचिए कि agent सही tool चुनता है, सही input भेजता है और काम पूरा करता है। किसी नाम या description में हर बदलाव के बाद इन्हें दोबारा चलाइए।
