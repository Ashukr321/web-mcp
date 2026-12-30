# MCP Architecture

MCP client-server design par bana hai. Ek host app har server ke liye alag client banata hai, aur har server apne system se judta hai.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/mcp-architecture.dark.svg">
  <img alt="MCP architecture: ek host mein teen clients, har client apne server se juda hua" src="../diagrams/svg/mcp-architecture.light.svg">
</picture>

<details>
<summary>Text version</summary>

```text
Host (AI app)
├── Model
├── Client 1 ── stdio ── Filesystem server ── Local files
├── Client 2 ── HTTP ─── GitHub server ────── GitHub API
└── Client 3 ── HTTP ─── Database server ──── Database
```

</details>

## Har part ki zimmedari

| Part | Zimmedari |
|---|---|
| **Host** | Model chalata hai, clients banata hai, user se permission maangta hai aur poori conversation apne paas rakhta hai |
| **Client** | Sirf ek server se baat karta hai aur servers ko ek dusre se alag rakhta hai |
| **Server** | Ek system ke liye tools, resources aur prompts deta hai |

## Do layers

MCP mein **kya** kaha gaya aur woh **kaise** pahuncha, yeh dono alag hain.

| Layer | Ismein kya aata hai |
|---|---|
| **Data layer** | JSON-RPC messages: features dhoondhna, tools, resources, prompts aur notifications |
| **Transport layer** | Connection: stdio ya Streamable HTTP, message framing aur login |

Dono transports par messages ek jaise rehte hain. Aap server ko laptop se internet par le ja sakte hain, aur uske tools dobara design nahi karne padte.

## Messages ka order

Version `2026-07-28` mein order yeh hai. Shuruaat mein koi handshake nahi hota.

| Step | Method | Kya hota hai |
|---|---|---|
| 1. Discover (optional) | `server/discover` | Client ko server ke versions aur features pata chalte hain |
| 2. List | `tools/list` | Server apne tools bhejta hai |
| 3. Call | `tools/call` | Server ek tool chalata hai aur result lautata hai |
| 4. Listen (optional) | `subscriptions/listen` | Server bata sakta hai ki uske tools ki list badal gayi hai |

Har request apna version aur client ki details saath laati hai, isliye server ko pichhli request yaad nahi rakhni padti.

## Ise aisa kyun banaya gaya

Specification mein chaar design principles hain:

1. **Server banana aasaan ho.** Mushkil kaam host karta hai.
2. **Servers ko saath joda ja sake.** Har server ek kaam karta hai, aur sab saath-saath chalte hain.
3. **Server ko utna hi dikhe jitna zaroori hai.** Server ko poori conversation nahi padhni chahiye, aur na hi dusre servers mein jhaankna chahiye.
4. **Features dheere-dheere jode ja sakein.** Clients aur servers chhote se shuru kar sakte hain.

Teesri baat host par depend karti hai. Agar model kisi tool ke input mein private text daal de, to woh us server tak pahunch jaata hai. Isliye user ko important calls check karni chahiye.

## Key points

- Ek host, kai clients, aur har client ka ek server.
- Data layer message hai. Transport layer woh road hai jis par message chalta hai.
- Permission host ke haath mein hai, aur wahi servers ko alag rakhta hai.

Source: [Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture) aur [architecture specification](https://modelcontextprotocol.io/specification/latest/architecture).
