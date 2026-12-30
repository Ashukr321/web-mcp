# AI और MCP के शब्द

वे शब्द जो तब काम आते हैं जब AI apps किसी server पर मौजूद tools से बात करते हैं।

## AI के शब्द

| शब्द | मतलब |
|---|---|
| **LLM** | Large language model। वह AI जो text पढ़ता और लिखता है। |
| **Agent** | ऐसा AI program जो कोई काम पूरा करने के लिए कई steps ले सकता है और tools इस्तेमाल कर सकता है |
| **Context** | वह सारा text जो model को इस समय दिख रहा है |
| **Token** | Text का एक छोटा टुकड़ा। Models tokens में पढ़ते और लिखते हैं, और उनकी कीमत भी tokens में लगती है। |
| **Tool calling** | Model किसी function को उसके input के साथ चलाने की माँग करता है |
| **Hallucination** | जब model किसी गलत बात को सच की तरह बताता है |
| **Human in the loop** | कोई इंसान अहम steps को जाँचता है या मंज़ूरी देता है |

## MCP के हिस्से

| शब्द | मतलब |
|---|---|
| **MCP** | Model Context Protocol। AI apps को tools और data से जोड़ने का एक open standard। |
| **Host** | वह AI app जो user को दिखता है, जैसे Claude या Cursor |
| **Client** | Host के अंदर का वह हिस्सा जो एक server से बात करता है |
| **Server** | एक program जो tools, resources या prompts देता है |
| **Primitive** | Server की दी हुई बुनियादी चीज़ों में से एक: tool, resource या prompt |
| **Tool** | एक function जिसे चलाने की माँग model कर सकता है |
| **Resource** | Data जिसे app पढ़ सकता है और जो अपने URI से मिलता है |
| **Prompt** | एक message template जिसे user चुन सकता है |
| **Elicitation** | जब server user से छूटी हुई जानकारी माँगता है |

## Messages और connections

| शब्द | मतलब |
|---|---|
| **Protocol** | नियम, जिनसे तय होता है कि दो programs आपस में कैसे बात करेंगे |
| **JSON-RPC 2.0** | MCP का message format: method का नाम, उसका input और एक `id` |
| **JSON Schema** | JSON data का ढाँचा बताने का एक standard तरीका |
| **`inputSchema`** | Tool के input का JSON Schema |
| **`structuredContent`** | सादे text की जगह JSON data के रूप में tool का नतीजा |
| **Annotations** | Tool के बारे में इशारे, जैसे "सिर्फ़ data पढ़ता है" |
| **Transport** | Messages कैसे पहुँचते हैं: stdio या Streamable HTTP |
| **stdio** | Standard input और output। उसी computer पर चलने वाले servers के लिए। |
| **Streamable HTTP** | HTTP POST requests के रूप में भेजे गए messages। Remote servers के लिए। |
| **Stateless** | हर request अपनी ज़रूरत की सारी जानकारी साथ लाती है। Server कोई session याद नहीं रखता। |
| **`server/discover`** | वह method जो client को बताता है कि server कौन से versions और features support करता है |
| **OAuth 2.1** | वह standard जो तय करता है कि remote MCP server कौन इस्तेमाल कर सकता है |
| **MCP Inspector** | MCP server को खुद test करने का एक tool |

## पुराने शब्द जो अब भी दिख सकते हैं

| शब्द | Version `2026-07-28` में क्या हुआ |
|---|---|
| **`initialize`** | शुरुआती handshake। हटा दिया गया। |
| **`Mcp-Session-Id`** | Session header। हटा दिया गया। |
| **Sampling, Roots, Logging** | Deprecated |
| **HTTP+SSE** | एक पुराना transport। Deprecated, इसकी जगह Streamable HTTP ने ली। |
