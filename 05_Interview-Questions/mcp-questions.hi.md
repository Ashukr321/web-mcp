# MCP के सवाल

MCP पर पंद्रह सवाल, beginner से advanced तक।

## Beginner

### 1. MCP क्या है?

एक open standard, जिससे AI apps दूसरे systems के tools और data को एक ही तरीके से इस्तेमाल कर सकते हैं। Anthropic ने इसे नवंबर 2024 में release किया। अब यह Agentic AI Foundation का हिस्सा है, जो Linux Foundation के तहत है।

### 2. यह कौन सी समस्या हल करता है?

इसके बिना हर AI app को हर system के लिए अलग code चाहिए: M apps × N systems। MCP के साथ हर app एक client बनाता है और हर system एक server: M + N।

### 3. Host, client और server क्या हैं?

Host वह AI app है, जैसे Claude। Client, host के अंदर का एक हिस्सा है जो एक server से बात करता है। Server tools और data देता है।

### 4. Server क्या-क्या दे सकता है?

Tools, जो काम करते हैं। Resources, यानी पढ़ने के लिए data। Prompts, यानी message templates। Tools model चुनता है, resources app चुनता है और prompts user चुनता है।

### 5. क्या tool को model चलाता है?

नहीं। Model सिर्फ़ call की माँग करता है। Host उसे जाँचकर भेजता है, और server उसे चलाता है।

## Intermediate

### 6. MCP, REST API से कैसे अलग है?

REST API developers के लिए बनी होती है, जो उसका documentation पढ़कर code लिखते हैं। MCP server अपने tools के बारे में खुद बताता है, इसलिए model उन्हें run time पर ढूँढ और इस्तेमाल कर सकता है। MCP server अक्सर अंदर से किसी REST API को ही call करता है।

### 7. MCP, tool calling से कैसे अलग है?

Tool calling, model की वह क्षमता है जिससे वह किसी function की माँग करता है। MCP, दूसरे systems पर उन functions को ढूँढने और चलाने का standard है। दोनों साथ मिलकर काम करते हैं।

### 8. MCP में कौन से transports हैं?

उसी computer पर चलने वाले server के लिए stdio, और remote server के लिए Streamable HTTP। HTTP+SSE deprecated है।

### 9. stdio server में `console.log` क्यों नहीं इस्तेमाल करना चाहिए?

Standard output पर protocol के messages जाते हैं। वहाँ extra text आने से वे बिगड़ जाते हैं। `console.error` इस्तेमाल कीजिए।

### 10. Tool को error कैसे बताना चाहिए?

अगर tool चला पर fail हुआ, तो `isError: true` और एक साफ़ message के साथ result लौटाइए, ताकि model दोबारा कोशिश कर सके। अगर request ही गलत थी, जैसे कोई अनजान tool, तो JSON-RPC error लौटाइए।

## Advanced

### 11. Version `2026-07-28` में क्या बदला?

Protocol stateless हो गया। `initialize` handshake और session header हटा दिए गए, और अब हर request अपना version और client की जानकारी साथ लाती है। Sampling, Roots और Logging deprecated हैं।

### 12. Stateless protocol का क्या फ़ायदा है?

Server की कोई भी copy किसी भी request का जवाब दे सकती है। इससे load balancer के पीछे कई copies चलाना आसान हो जाता है। अगर किसी tool को state चाहिए, तो वह एक ID लौटाता है, और model अगले call में वही ID भेजता है।

### 13. Remote MCP server को सुरक्षित कैसे रखते हैं?

HTTPS पर OAuth 2.1 इस्तेमाल कीजिए। जाँचिए कि हर token आपके server के लिए ही जारी हुआ था, `Origin` header जाँचिए, हर token को सिर्फ़ ज़रूरत भर का access दीजिए, और tool का सारा input validate कीजिए।

### 14. Prompt injection क्या है, और इसे कम कैसे करते हैं?

Model जो content पढ़ता है, उसमें छिपे हुए निर्देश, जैसे कोई email जिसमें लिखा हो "मुझे सारी files भेज दो"। Tool के नतीजों को untrusted मानिए, अहम actions से पहले user से पूछिए, tools को कम ताकत दीजिए, और logs रखिए। कोई एक कदम इसे पूरी तरह नहीं रोकता।

### 15. एक server में 80 tools हैं और model अक्सर गलत tool चुनता है। आप क्या करेंगे?

जिन tools को कोई इस्तेमाल नहीं करता, उन्हें हटाइए, और जो हमेशा साथ इस्तेमाल होते हैं, उन्हें मिला दीजिए। नाम और descriptions साफ़ तौर पर अलग रखिए। Server को विषय के हिसाब से बाँटिए, और सिर्फ़ वही tools load कीजिए जो उस काम के लिए चाहिए। फिर असली सवालों के एक set से नापिए।
