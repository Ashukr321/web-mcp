# Build an MCP Server

This small server has one tool, `search_notes`. It runs on your computer and talks over stdio.

## 1. Install the packages

You need Node.js 20 or newer.

```bash
npm install @modelcontextprotocol/server zod
```

Older tutorials use the package `@modelcontextprotocol/sdk`. That was version 1 of the SDK.

## 2. Write the server

Save this as `server.mjs`:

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

- `inputSchema` describes the input. The SDK turns it into JSON Schema for the model.
- The last function does the work and returns text.

## 3. Test it

The MCP Inspector is a web page for calling your tools by hand:

```bash
npx @modelcontextprotocol/inspector node server.mjs
```

## 4. Add it to an AI app

Many desktop apps use a JSON config like this one. Check your app's documentation for the file's location.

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

## Common mistakes

- **Using `console.log` in a stdio server.** Standard output carries the protocol messages, so extra text breaks them. Use `console.error` for logs.
- **Using a relative path in the config.** The app starts your server from a different folder. Use the full path.
- **Vague descriptions.** "Gets data" tells the model nothing. Say what the tool does and when to use it.
