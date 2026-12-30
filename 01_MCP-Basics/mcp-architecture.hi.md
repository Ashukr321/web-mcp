# MCP Architecture

MCP client-server design पर बना है। एक host app हर server के लिए अलग client बनाता है, और हर server अपने system से जुड़ता है।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/mcp-architecture.dark.svg">
  <img alt="MCP architecture: एक host में तीन clients, हर client अपने server से जुड़ा हुआ" src="../diagrams/svg/mcp-architecture.light.svg">
</picture>

<details>
<summary>टेक्स्ट रूप</summary>

```text
Host (AI app)
├── Model
├── Client 1 ── stdio ── Filesystem server ── Local files
├── Client 2 ── HTTP ─── GitHub server ────── GitHub API
└── Client 3 ── HTTP ─── Database server ──── Database
```

</details>

## हर हिस्से की ज़िम्मेदारी

| हिस्सा | ज़िम्मेदारी |
|---|---|
| **Host** | Model चलाता है, clients बनाता है, user से इजाज़त माँगता है और पूरी बातचीत अपने पास रखता है |
| **Client** | सिर्फ़ एक server से बात करता है और servers को एक-दूसरे से अलग रखता है |
| **Server** | एक system के लिए tools, resources और prompts देता है |

## दो layers

MCP में **क्या** कहा गया और वह **कैसे** पहुँचा, ये दोनों अलग हैं।

| Layer | इसमें क्या आता है |
|---|---|
| **Data layer** | JSON-RPC messages: features ढूँढना, tools, resources, prompts और notifications |
| **Transport layer** | Connection: stdio या Streamable HTTP, message framing और login |

दोनों transports पर messages एक जैसे रहते हैं। आप server को laptop से internet पर ले जा सकते हैं, और उसके tools दोबारा design नहीं करने पड़ते।

## Messages का क्रम

Version `2026-07-28` में क्रम यह है। शुरुआत में कोई handshake नहीं होता।

| Step | Method | क्या होता है |
|---|---|---|
| 1. Discover (optional) | `server/discover` | Client को server के versions और features पता चलते हैं |
| 2. List | `tools/list` | Server अपने tools भेजता है |
| 3. Call | `tools/call` | Server एक tool चलाता है और नतीजा लौटाता है |
| 4. Listen (optional) | `subscriptions/listen` | Server बता सकता है कि उसके tools की list बदल गई है |

हर request अपना version और client की जानकारी साथ लाती है, इसलिए server को पिछली request याद नहीं रखनी पड़ती।

## इसे ऐसा क्यों बनाया गया

Specification में चार design principles हैं:

1. **Server बनाना आसान हो।** मुश्किल काम host करता है।
2. **Servers को साथ जोड़ा जा सके।** हर server एक काम करता है, और सब साथ-साथ चलते हैं।
3. **Server को उतना ही दिखे जितना ज़रूरी है।** Server को पूरी बातचीत नहीं पढ़नी चाहिए और न ही दूसरे servers में झाँकना चाहिए।
4. **Features धीरे-धीरे जोड़े जा सकें।** Clients और servers छोटे से शुरू कर सकते हैं।

तीसरी बात host पर निर्भर है। अगर model किसी tool के input में निजी text डाल दे, तो वह उस server तक पहुँच जाता है। इसलिए user को अहम calls जाँचनी चाहिए।

## मुख्य बातें

- एक host, कई clients, और हर client का एक server।
- Data layer संदेश है। Transport layer वह सड़क है जिस पर संदेश चलता है।
- इजाज़त host के हाथ में है, और वही servers को अलग रखता है।

स्रोत: [Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture) और [architecture specification](https://modelcontextprotocol.io/specification/latest/architecture)।
