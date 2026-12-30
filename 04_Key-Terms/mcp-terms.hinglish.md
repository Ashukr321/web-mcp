# AI aur MCP Terms

Woh words jo tab use hote hain jab AI apps server ke tools se baat karti hain.

## AI ke words

| Term | Matlab |
|---|---|
| **LLM** | Large language model. Woh AI jo text padhta aur likhta hai. |
| **Agent** | Ek AI program jo task poora karne ke liye steps le sakta hai aur tools use kar sakta hai |
| **Context** | Woh saara text jo model ko is waqt dikh raha hai |
| **Token** | Text ka ek chhota tukda. Models tokens mein padhte aur likhte hain, aur unki keemat bhi tokens mein lagti hai. |
| **Tool calling** | Model kehta hai ki ek function chalaya jaaye, aur uska input deta hai |
| **Hallucination** | Jab model koi galat baat aise kehta hai jaise woh sach ho |
| **Human in the loop** | Ek insaan important steps ko check ya approve karta hai |

## MCP ke hisse

| Term | Matlab |
|---|---|
| **MCP** | Model Context Protocol. AI apps ko tools aur data se connect karne ka ek open standard. |
| **Host** | Woh AI app jo user ko dikhti hai, jaise Claude ya Cursor |
| **Client** | Host ke andar ka woh hissa jo ek server se baat karta hai |
| **Server** | Ek program jo tools, resources ya prompts deta hai |
| **Primitive** | Server ki di hui basic cheezon mein se ek: tool, resource ya prompt |
| **Tool** | Ek function jise chalane ke liye model keh sakta hai |
| **Resource** | Data jise app padh sakti hai, jo apne URI se milta hai |
| **Prompt** | Ek message template jise user chun sakta hai |
| **Elicitation** | Jab server user se chhooti hui jaankari maangta hai |

## Messages aur connections

| Term | Matlab |
|---|---|
| **Protocol** | Do programs aapas mein kaise baat karte hain, iske rules |
| **JSON-RPC 2.0** | MCP ka message format: method ka naam, uska input aur ek `id` |
| **JSON Schema** | JSON data ka shape describe karne ka ek standard tareeka |
| **`inputSchema`** | Tool ke input ka JSON Schema |
| **`structuredContent`** | Tool ka result, plain text ki jagah JSON data ke roop mein |
| **Annotations** | Tool ke baare mein hints, jaise "sirf data padhta hai" |
| **Transport** | Messages kaise jaate hain: stdio ya Streamable HTTP |
| **stdio** | Standard input aur output. Usi computer par chalne wale servers ke liye use hota hai. |
| **Streamable HTTP** | HTTP POST requests ke roop mein bheje gaye messages. Remote servers ke liye use hota hai. |
| **Stateless** | Har request apni zaroorat ki har cheez saath laati hai. Server koi session yaad nahi rakhta. |
| **`server/discover`** | Woh method jo client ko batata hai ki server kaun se versions aur features support karta hai |
| **OAuth 2.1** | Woh standard jo tay karta hai ki remote MCP server kaun use kar sakta hai |
| **MCP Inspector** | MCP server ko khud test karne ka ek tool |

## Purane words jo aapko ab bhi dikh sakte hain

| Term | Version `2026-07-28` mein kya hua |
|---|---|
| **`initialize`** | Shuruaati handshake. Hata diya gaya. |
| **`Mcp-Session-Id`** | Session header. Hata diya gaya. |
| **Sampling, Roots, Logging** | Deprecated |
| **HTTP+SSE** | Ek purana transport. Deprecated, iski jagah Streamable HTTP aa gaya. |
