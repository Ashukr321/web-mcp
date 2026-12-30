# Tools, Resources aur Prompts

Ek MCP server teen cheezein de sakta hai: tools, resources aur prompts. Inmein sabse bada fark yeh hai ki inhe use karne ka faisla kaun karta hai.

| | Yeh kya hai | Faisla kaun karta hai | Example | Methods |
|---|---|---|---|---|
| **Tool** | Ek function jo kuch kaam karta hai | Model | `create_issue` | `tools/list`, `tools/call` |
| **Resource** | Padhne ke liye data, jo apne URI se milta hai | App | `file:///notes.txt` | `resources/list`, `resources/read` |
| **Prompt** | Pehle se bana message template | User | "Is code ko review karo" wali command | `prompts/list`, `prompts/get` |

Zyadatar servers ko sirf tools chahiye hote hain. Wahin se shuru karein.

## Tool kaisa dikhta hai

Tool ko ek naam aur ek input schema chahiye. Description bhi utna hi zaroori hai, kyunki model use padhkar hi tay karta hai ki tool kab use karna hai.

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

`annotations` sirf hints hain, guarantee nahi. Jis server par host ko bharosa nahi hai, uske annotations par bhi use bharosa nahi karna chahiye.

## Jab tool fail ho jaaye

Errors do tarah ke hote hain:

- **Tool error:** tool chala, lekin kaam poora nahi kar paaya. Ek normal result return karein jismein `isError: true` aur saaf message ho, taaki model apna input theek karke dobara try kar sake.
- **Protocol error:** request hi galat thi, jaise tool ka naam jo server jaanta hi nahi. Server ek JSON-RPC error return karta hai.

## User se aur jaankari maangna

Server call ke beech mein user se chhooti hui details maang sakta hai. Ise **elicitation** kehte hain. Example: ek booking tool jo poochta hai "Kaun si date?".

Purane notes mein Sampling, Roots aur Logging bhi milte hain. Version `2026-07-28` in teeno ko deprecated batata hai, isliye naye servers mein inse bachein.

## Mukhya baatein

- Tools kaam karte hain, resources data dete hain, prompts templates dete hain.
- Saaf description tool ke design ka hissa hai.
- Tool ke failures ko aise results ki tarah return karein jinhe model padh sake.
