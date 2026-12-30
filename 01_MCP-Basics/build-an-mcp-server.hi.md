# MCP Server बनाइए

इस छोटे server में एक ही tool है, `search_notes`। यह आपके computer पर चलता है और stdio से बात करता है।

## 1. Packages install कीजिए

आपको Node.js 20 या उससे नया version चाहिए।

```bash
npm install @modelcontextprotocol/server zod
```

पुराने tutorials में `@modelcontextprotocol/sdk` package मिलता है। वह SDK का version 1 था।

## 2. Server लिखिए

इसे `server.mjs` नाम से save कीजिए:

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

- `inputSchema` बताता है कि input कैसा होगा। SDK इसे model के लिए JSON Schema में बदल देता है।
- आखिरी function असली काम करता है और text return करता है।

## 3. Test कीजिए

MCP Inspector एक web page है, जिससे आप अपने tools को खुद call करके देख सकते हैं:

```bash
npx @modelcontextprotocol/inspector node server.mjs
```

## 4. इसे किसी AI app में जोड़िए

कई desktop apps इस तरह का JSON config इस्तेमाल करते हैं। यह file कहाँ रखनी है, यह अपने app के documentation में देखिए।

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

## आम गलतियाँ

- **stdio server में `console.log` का इस्तेमाल।** Standard output पर protocol के messages जाते हैं, इसलिए कोई भी extra text उन्हें बिगाड़ देता है। Logs के लिए `console.error` इस्तेमाल कीजिए।
- **Config में relative path देना।** App आपके server को किसी दूसरे folder से start करता है। पूरा path दीजिए।
- **गोल-मोल descriptions।** "Data लाता है" से model को कुछ पता नहीं चलता। बताइए कि tool क्या करता है और उसे कब इस्तेमाल करना है।
