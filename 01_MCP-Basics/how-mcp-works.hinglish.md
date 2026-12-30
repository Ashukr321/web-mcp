# MCP Kaise Kaam Karta Hai

AI app ek ya zyada MCP servers se connect hoti hai, poochti hai ki unke paas kaun se tools hain, aur jab model ko zaroorat ho tab un tools ko call karti hai.

## Teen hisse

| Hissa | Kaam | Example |
|---|---|---|
| **Host** | Woh AI app jo user ko dikhti hai. Yeh model chalati hai aur user se permission maangti hai. | Claude, Cursor, ChatGPT |
| **Client** | Host ke andar ka ek hissa. Har client sirf ek hi server se baat karta hai. | Host ise banata hai |
| **Server** | Ek program jo tools aur data deta hai. | GitHub ya database server |

## Ek tool call, step by step

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/mcp-tool-call.dark.svg">
  <img alt="Ek MCP tool call ka flow" src="../diagrams/svg/mcp-tool-call.light.svg">
</picture>

<details>
<summary>Text version</summary>

```text
1. User sawaal poochta hai
2. Model ek tool chunta hai
3. User approve karta hai?
   - haan: client server ko tools/call bhejta hai
   - nahi: call cancel ho jaati hai
4. Server tool chalata hai aur result return karta hai
5. Model user ko jawab deta hai
```

</details>

Model khud kabhi tool nahi chalata. Woh sirf call ke liye kehta hai. Call bhejni hai ya nahi, yeh host tay karta hai, aur kaam server karta hai.

## Agent loop

Bade task mein model neeche ke chaar steps dohrata rehta hai, jab tak uske paas jawab dene layak jaankari na ho jaaye.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/agent-loop.dark.svg">
  <img alt="Agent loop ka circle diagram" src="../diagrams/svg/agent-loop.light.svg" width="600">
</picture>

<details>
<summary>Text version</summary>

```text
1. Context padhein
2. Tool chunein
3. Tool chalayein
4. Result ko context mein jodein
Phir wapas step 1 par, jab tak task poora na ho jaaye.
```

</details>

## Messages kaise dikhte hain

Messages JSON-RPC 2.0 use karte hain, jo function ko uske naam se call karne ka ek simple format hai. Client ek tool maangta hai:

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

Server usi `id` ke saath reply karta hai:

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

Version `2026-07-28` mein har request ke saath ek `_meta` object bhi jaata hai, jismein protocol version aur client ki abilities hoti hain. Example chhota rakhne ke liye ise upar nahi dikhaya gaya hai.

## Connect karne ke do tareeke

| Transport | Kaise kaam karta hai | Kab use karein |
|---|---|---|
| **stdio** | Host server ko local process ki tarah start karta hai aur standard input aur output ke zariye baat karta hai | Aapke apne computer ke tools |
| **Streamable HTTP** | Client ek URL par HTTP POST requests bhejta hai | Internet par chalne wale servers, jinhe kai log use karte hain |

Purana HTTP+SSE transport deprecated hai. Naye servers ke liye ise use na karein.

## Mukhya baatein

- Ek host mein kai clients ho sakte hain, aur har client ek server se baat karta hai.
- Model maangta hai, host approve karke bhejta hai, server chalata hai.
- Local servers ke liye stdio aur remote servers ke liye Streamable HTTP use karein.
