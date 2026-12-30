# WebMCP क्या है?

WebMCP एक प्रस्तावित browser API है, जिससे कोई website किसी AI agent को tools दे सकती है। Agent को यह अंदाज़ा नहीं लगाना पड़ता कि कहाँ click करे, वह सीधे page के अपने functions call करता है।

## यह कौन सी समस्या हल करता है

आज AI agent किसी website को वैसे ही इस्तेमाल करता है जैसे कोई इंसान। वह screenshot लेता है या HTML पढ़ता है, अंदाज़ा लगाता है कि कौन सा button दबाना है, click करता है और फिर से देखता है। यह तरीका धीमा है, बहुत tokens खर्च करता है, और design बदलते ही टूट जाता है।

WebMCP के साथ page खुद कहता है: "मेरे पास `add_to_cart` नाम का एक tool है। इसे एक product और एक quantity चाहिए।" Agent उसे एक बार call करता है और साफ़ जवाब पाता है।

| | WebMCP के बिना | WebMCP के साथ |
|---|---|---|
| Agent को actions कैसे मिलते हैं | Pixels और HTML से अंदाज़ा लगाकर | Tools की list पढ़कर |
| Cart में item जोड़ना | कई clicks और screenshots | एक call |
| Redesign के बाद | टूट सकता है | Tool वही रहे, तो काम करता रहता है |

## Tool जोड़ने के दो तरीके

- **JavaScript (imperative API):** `document.modelContext.registerTool()` से एक function register कीजिए। देखिए [JavaScript Tools](../03_Trial-and-Setup/javascript-tools.md)।
- **HTML (declarative API):** अपने पहले से बने form में कुछ attributes जोड़िए। देखिए [Form Tools](../03_Trial-and-Setup/form-tools.md)।

## क्या यह तैयार है?

अभी नहीं। 30 दिसंबर 2026 तक WebMCP एक W3C Community Group का draft है और Chrome में एक origin trial है। यह कोई official web standard नहीं है, और इसके नाम अब भी बदल रहे हैं। इसे एक extra सुविधा की तरह इस्तेमाल कीजिए। ऐसा कभी न हो कि आपकी site पर कोई काम सिर्फ़ इसी से हो सके।

## इस section में

| विषय | आप क्या सीखेंगे |
|---|---|
| [WebMCP कैसे काम करता है](how-webmcp-works.md) | Page load से tool के नतीजे तक का रास्ता |
| [MCP और WebMCP में फ़र्क](mcp-vs-webmcp.md) | दोनों के अंतर, और किसे चुनें |
| [फ़ायदे और सीमाएँ](benefits-and-limits.md) | आपको क्या मिलता है और यह क्या नहीं कर सकता |
| [Security](security.md) | Prompt injection, इजाज़त और सुरक्षित tools |

स्रोत: [Chrome docs में WebMCP](https://developer.chrome.com/docs/ai/webmcp) और [WebMCP draft](https://webmachinelearning.github.io/webmcp/)।
