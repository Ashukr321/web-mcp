# MCP Server Banayein

Is chhote server mein ek hi tool hai, `search_notes`. Yeh aapke computer par chalta hai aur stdio ke zariye baat karta hai.

## 1. Packages install karein

Aapko Node.js 20 ya usse naya version chahiye.

```bash
npm install @modelcontextprotocol/server zod
```

Purane tutorials `@modelcontextprotocol/sdk` package use karte hain. Woh SDK ka version 1 tha.

## 2. Server likhein

Ise `server.mjs` naam se save karein:

```js
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";

const notes = ["Buy milk", "Learn MCP", "Call the bank"];

function buildServer() {
  const server = new McpServer({ name: "notes", version: "1.0.0" });

  server.registerTool(
    "search_notes",
    {
      title: "Search notes",
      description: "Find notes that contain a word.",
      inputSchema: z.object({ word: z.string().min(1).describe("Word to look for") }),
      annotations: { readOnlyHint: true },
    },
    async ({ word }) => {
      const found = notes.filter((note) => note.toLowerCase().includes(word.toLowerCase()));
      return { content: [{ type: "text", text: found.join("\n") || "No notes found." }] };
    },
  );

  return server;
}

serveStdio(buildServer);
```

- `inputSchema` input ko describe karta hai. SDK ise model ke liye JSON Schema mein badal deta hai.
- Aakhri function asli kaam karta hai aur text return karta hai.

## 3. Ise test karein

MCP Inspector ek web page hai, jahan se aap apne tools ko khud call kar sakte hain:

```bash
npx @modelcontextprotocol/inspector node server.mjs
```

## 4. Ise kisi AI app mein jodein

Kai desktop apps is tarah ka JSON config use karti hain. File kahan hoti hai, yeh apni app ki documentation mein dekhein.

```json
{
  "mcpServers": {
    "notes": {
      "command": "node",
      "args": ["/full/path/to/server.mjs"]
    }
  }
}
```

## Aam galtiyan

- **stdio server mein `console.log` use karna.** Standard output par protocol ke messages jaate hain, isliye extra text unhe tod deta hai. Logs ke liye `console.error` use karein.
- **Config mein relative path dena.** App aapke server ko kisi dusre folder se start karti hai. Poora path dein.
- **Gol-mol descriptions.** "Gets data" se model ko kuch pata nahi chalta. Batayein ki tool kya karta hai aur use kab use karna hai.
