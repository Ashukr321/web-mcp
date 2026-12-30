# WebMCP कैसे काम करता है

Page अपने tools browser में register करता है। Browser में मौजूद AI agent उस list को पढ़ता है और ज़रूरत के tools call करता है।

## कौन क्या करता है

| हिस्सा | काम |
|---|---|
| **Page** | Tools register करता है और उन्हें अपने JavaScript में चलाता है |
| **Browser** | Tools की list रखता है और agent व page के बीच calls पहुँचाता है |
| **Agent** | Tools पढ़ता है, एक चुनता है और input भेजता है। यह browser का हिस्सा हो सकता है या कोई extension। |
| **User** | Signed in रहता है, page को देखता है और actions को मंज़ूरी देता है |

## Page load से नतीजे तक

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/webmcp-call.dark.svg">
  <img alt="Browser में एक WebMCP tool call का flow" src="../diagrams/svg/webmcp-call.light.svg">
</picture>

<details>
<summary>टेक्स्ट रूप</summary>

```text
1. User page खोलता है
2. Page अपने tools register करता है
3. Agent tools की list पढ़ता है
4. User ने मंज़ूरी दी?
   - हाँ: page tool चलाता है
   - नहीं: call रद्द हो जाता है
5. Page update होता है और नतीजा लौटाता है
```

</details>

## इसमें अलग क्या है

- **यह user का session इस्तेमाल करता है।** Tool खुले हुए page के अंदर चलता है, इसलिए उसके पास वही login और वही permissions होती हैं जो user के पास हैं।
- **User इसे देख सकता है।** जब tool cart में कोई item जोड़ता है, तो screen पर दिख रहा cart भी बदलता है।
- **यह page के साथ ख़त्म हो जाता है।** Tab बंद कीजिए और tools भी चले जाते हैं।

## नाम बदल रहा है

2026 में इस API के तीन नाम रहे हैं, इसलिए हो सकता है पुराने उदाहरण न चलें:

| नाम | 30 दिसंबर 2026 की स्थिति |
|---|---|
| `navigator.modelContext` | पहला नाम। हटा दिया गया: Chrome 159 में यह नहीं है। |
| `document.modelContext` | आज Chrome के trial में काम करता है। ये notes इसी को इस्तेमाल करते हैं। |
| `window.toolManager` | सबसे नए draft में है। Chrome 159 में अभी नहीं आया। |

इस्तेमाल करने से पहले हमेशा जाँचिए कि API मौजूद है:

```js
if ("modelContext" in document) {
  // register your tools here
}
```

तब जिनके पास WebMCP नहीं है, उन्हें सामान्य page दिखता है और कोई error नहीं आता।
