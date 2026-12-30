# MCP और WebMCP में फ़र्क

दोनों AI को tools इस्तेमाल करने देते हैं। MCP के tools server पर रहते हैं। WebMCP के tools उस web page में रहते हैं जो browser में खुला है।

![MCP server पर चलता है और WebMCP browser tab में चलता है](../resources/image.png)

इस तस्वीर का code एक आसान किया हुआ sketch है और इसमें पुराना नाम `navigator.modelContext` है। असली page में `document.modelContext` इस्तेमाल कीजिए और हर tool के लिए `registerTool` एक बार call कीजिए।

## आमने-सामने तुलना

| | MCP | WebMCP |
|---|---|---|
| Tools कहाँ चलते हैं | Server पर या किसी local process में | Page के JavaScript में |
| कब काम करते हैं | जब भी server चल रहा हो | सिर्फ़ जब तक page खुला है |
| कौन call कर सकता है | MCP client वाला कोई भी app | Browser में मौजूद agent |
| Login | Server को अपना login चाहिए, अक्सर OAuth | User का मौजूदा session इस्तेमाल होता है |
| क्या मिलता है | Tools, resources और prompts | सिर्फ़ tools |
| Message format | JSON-RPC 2.0 | एक browser API, JSON-RPC लिखना नहीं पड़ता |
| स्थिति | Release हो चुका है और खूब इस्तेमाल होता है | एक draft, trial में |

WebMCP, MCP की जगह लेने के लिए नहीं है, और यह browser के अंदर चलने वाला MCP server भी नहीं है। यह tools का विचार MCP से लेता है और उसे web pages तक लाता है।

## मुझे कौन सा चुनना चाहिए?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/choose-mcp.dark.svg">
  <img alt="MCP, WebMCP या दोनों में से चुनने का flow" src="../diagrams/svg/choose-mcp.light.svg">
</picture>

<details>
<summary>टेक्स्ट रूप</summary>

```text
1. क्या इसे बिना कोई page खुले काम करना है?
   - नहीं: WebMCP इस्तेमाल करें
   - हाँ: 2 पर जाएँ
2. क्या users आपकी website पर भी काम करते हैं?
   - नहीं: MCP इस्तेमाल करें
   - हाँ: दोनों इस्तेमाल करें
```

</details>

## उदाहरण

- **MCP:** database से हर रात बनने वाली report। कोई browser खुला नहीं है।
- **WebMCP:** user जिस page को देख रहा है, उसी पर flights filter करने में मदद करना।
- **दोनों:** एक shop, जिसका MCP server किसी भी chat app में order status बताता है, और जिसकी website पर WebMCP tools cart भरते हैं।
