# WebMCP के शब्द

वे शब्द जो तब काम आते हैं जब कोई web page browser में मौजूद agent को tools देता है।

## API

| शब्द | मतलब |
|---|---|
| **WebMCP** | एक प्रस्तावित browser API, जिससे page AI agents को tools दे सकता है |
| **`document.modelContext`** | वह object जिसमें Chrome के trial वाली यह API रहती है |
| **`registerTool()`** | Page में एक tool जोड़ता है |
| **`getTools()`** | Page के tools की list देता है |
| **`executeTool()`** | एक tool चलाता है |
| **`execute`** | Tool के अंदर का वह function जो असली काम करता है |
| **Imperative API** | JavaScript से tools जोड़ना |
| **Declarative API** | Form पर HTML attributes लगाकर tools जोड़ना |
| **`toolname`** | वह attribute जो form tool को नाम देता है। साथ में `tooldescription` भी चाहिए। |
| **`toolautosubmit`** | Agent को user के बिना form submit करने देता है |
| **`agentInvoked`** | Agent के शुरू किए हुए submit event पर `true` होता है |
| **`AbortController`** | Browser का एक standard object। यहाँ tool हटाने के काम आता है। |

## Trial

| शब्द | मतलब |
|---|---|
| **Origin** | किसी site का scheme, host और port, जैसे `https://shop.example.com` |
| **Origin trial** | एक test अवधि, जिसमें registered sites किसी नए browser feature को इस्तेमाल कर सकती हैं |
| **Trial token** | वह text जो आपके origin के लिए trial चालू करता है |
| **Chrome flag** | एक setting जो किसी feature को सिर्फ़ आपके browser में चालू करती है |
| **Milestone** | Chrome का version number, जैसे 149 |
| **Intent to Ship** | किसी feature को सबके लिए release करने की Chrome team की public request |
| **W3C Community Group** | एक खुला group जो शुरुआती drafts लिखता है। इसके drafts W3C standards नहीं होते। |
| **Progressive enhancement** | Page सबके लिए काम करता है, और नए features एक extra होते हैं |
| **Feature detection** | किसी API को इस्तेमाल करने से पहले जाँचना कि वह मौजूद है |

## सुरक्षा

| शब्द | मतलब |
|---|---|
| **Prompt injection** | Content में छिपे निर्देश, जो AI को control करने की कोशिश करते हैं |
| **Tool poisoning** | Tool के description के अंदर नुकसान पहुँचाने वाले निर्देश |
| **Secure context** | `https://` या `localhost` पर चलने वाला page |
| **Permissions Policy** | नियम, जो तय करते हैं कि कौन से pages और iframes किसी browser feature को इस्तेमाल कर सकते हैं |
| **`readOnlyHint`** | बताता है कि tool कुछ नहीं बदलता |
| **`untrustedContentHint`** | बताता है कि नतीजे में बाहर का text है |
| **`consequentialHint`** | बताता है कि action अहम है या उसे वापस लेना मुश्किल है |
| **Actuation** | जब agent किसी इंसान की तरह click और type करके page इस्तेमाल करता है |
