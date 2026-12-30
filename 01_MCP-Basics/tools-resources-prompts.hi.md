# Tools, Resources और Prompts

एक MCP server तीन चीज़ें दे सकता है: tools, resources और prompts। इनमें सबसे बड़ा फ़र्क यह है कि इन्हें इस्तेमाल करने का फ़ैसला कौन करता है।

| | यह क्या है | फ़ैसला कौन करता है | उदाहरण | Methods |
|---|---|---|---|---|
| **Tool** | एक function जो कुछ काम करता है | Model | `create_issue` | `tools/list`, `tools/call` |
| **Resource** | पढ़ने के लिए data, जो अपने URI से मिलता है | App | `file:///notes.txt` | `resources/list`, `resources/read` |
| **Prompt** | पहले से तैयार message template | User | "इस code को review करो" वाली command | `prompts/list`, `prompts/get` |

ज़्यादातर servers को सिर्फ़ tools चाहिए। वहीं से शुरू कीजिए।

## Tool कैसा दिखता है

हर tool को एक नाम और एक input schema चाहिए। Description भी उतना ही ज़रूरी है, क्योंकि model उसी को पढ़कर तय करता है कि tool कब इस्तेमाल करना है।

```json
{
  "name": "search_notes",
  "title": "Search notes",
  "description": "Find notes that contain a word.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "word": { "type": "string", "description": "Word to look for" }
    },
    "required": ["word"]
  },
  "annotations": { "readOnlyHint": true }
}
```

`annotations` सिर्फ़ इशारे हैं, गारंटी नहीं। जिस server पर host को भरोसा नहीं है, उसके annotations पर भी उसे भरोसा नहीं करना चाहिए।

## जब tool fail हो जाए

Error दो तरह के होते हैं:

- **Tool error:** tool चला, पर काम पूरा नहीं कर पाया। `isError: true` और एक साफ़ message के साथ सामान्य result लौटाइए, ताकि model अपना input ठीक करके दोबारा कोशिश कर सके।
- **Protocol error:** request ही गलत थी, जैसे ऐसे tool का नाम जो है ही नहीं। Server एक JSON-RPC error लौटाता है।

## User से और जानकारी माँगना

Server किसी call के बीच में user से छूटी हुई जानकारी माँग सकता है। इसे **elicitation** कहते हैं। जैसे booking वाला tool पूछे, "कौन सी तारीख?"

पुराने notes में Sampling, Roots और Logging भी मिलते हैं। Version `2026-07-28` ने इन तीनों को deprecated कर दिया है, इसलिए नए servers में इनसे बचिए।

## मुख्य बातें

- Tools काम करते हैं, resources data देते हैं, prompts templates देते हैं।
- साफ़ description भी tool के design का हिस्सा है।
- Tool fail हो, तो उसे ऐसे result की तरह लौटाइए जिसे model पढ़ सके।
