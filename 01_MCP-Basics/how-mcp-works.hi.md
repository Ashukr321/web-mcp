# MCP कैसे काम करता है

एक AI app एक या ज़्यादा MCP servers से जुड़ता है, पूछता है कि उनके पास कौन से tools हैं, और जब model को ज़रूरत हो तब उन tools को call करता है।

## तीन हिस्से

| हिस्सा | काम | उदाहरण |
|---|---|---|
| **Host** | वह AI app जो user को दिखता है। यह model चलाता है और user से इजाज़त माँगता है। | Claude, Cursor, ChatGPT |
| **Client** | Host के अंदर का एक हिस्सा। हर client सिर्फ़ एक server से बात करता है। | इसे host बनाता है |
| **Server** | एक program जो tools और data देता है। | GitHub या database का server |

## एक tool call, step by step

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/mcp-tool-call.dark.svg">
  <img alt="एक MCP tool call का flow" src="../diagrams/svg/mcp-tool-call.light.svg">
</picture>

<details>
<summary>टेक्स्ट रूप</summary>

```text
1. User सवाल पूछता है
2. Model एक tool चुनता है
3. User ने मंज़ूरी दी?
   - हाँ: client, server को tools/call भेजता है
   - नहीं: call रद्द हो जाता है
4. Server tool चलाता है और नतीजा लौटाता है
5. Model user को जवाब देता है
```

</details>

Model खुद कभी tool नहीं चलाता। वह सिर्फ़ call की माँग करता है। उसे भेजना है या नहीं, यह host तय करता है, और असली काम server करता है।

## Agent loop

बड़े काम में model नीचे के चार steps बार-बार दोहराता है, जब तक उसके पास जवाब देने लायक जानकारी न हो जाए।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/agent-loop.dark.svg">
  <img alt="Agent loop का गोल diagram" src="../diagrams/svg/agent-loop.light.svg" width="600">
</picture>

<details>
<summary>टेक्स्ट रूप</summary>

```text
1. Context पढ़ना
2. Tool चुनना
3. Tool चलाना
4. नतीजे को context में जोड़ना
फिर वापस step 1 पर, जब तक काम पूरा न हो जाए।
```

</details>

## Messages कैसे दिखते हैं

Messages JSON-RPC 2.0 में होते हैं। यह किसी function को उसके नाम से call करने का एक आसान format है। Client एक tool माँगता है:

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "search_notes",
    "arguments": { "word": "mcp" }
  }
}
```

Server उसी `id` के साथ जवाब देता है:

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "resultType": "complete",
    "content": [{ "type": "text", "text": "Learn MCP" }]
  }
}
```

Version `2026-07-28` में हर request के साथ एक `_meta` object भी जाता है, जिसमें protocol का version और client की क्षमताएँ होती हैं। उदाहरण छोटा रखने के लिए उसे ऊपर नहीं दिखाया गया है।

## जुड़ने के दो तरीके

| Transport | कैसे काम करता है | कब इस्तेमाल करें |
|---|---|---|
| **stdio** | Host, server को एक local process की तरह start करता है और standard input व output से बात करता है | आपके अपने computer पर चलने वाले tools |
| **Streamable HTTP** | Client एक ही URL पर HTTP POST requests भेजता है | Internet पर चलने वाले servers, जिन्हें कई लोग इस्तेमाल करते हैं |

पुराना HTTP+SSE transport अब deprecated है। नए servers में इसे इस्तेमाल मत कीजिए।

## मुख्य बातें

- एक host में कई clients हो सकते हैं, और हर client एक server से बात करता है।
- Model माँगता है, host मंज़ूरी देकर भेजता है, server चलाता है।
- Local servers के लिए stdio और remote servers के लिए Streamable HTTP इस्तेमाल कीजिए।
