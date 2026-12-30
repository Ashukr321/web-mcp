# Tools, Resources and Prompts

An MCP server can offer three things: tools, resources and prompts. The main difference is who decides to use them.

| | What it is | Who decides | Example | Methods |
|---|---|---|---|---|
| **Tool** | A function that does something | The model | `create_issue` | `tools/list`, `tools/call` |
| **Resource** | Data to read, found by its URI | The app | `file:///notes.txt` | `resources/list`, `resources/read` |
| **Prompt** | A ready-made message template | The user | A "review this code" command | `prompts/list`, `prompts/get` |

Most servers only need tools. Start there.

## What a tool looks like

A tool needs a name and an input schema. The description matters just as much, because the model reads it to decide when to use the tool.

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

`annotations` are hints, not guarantees. A host must not trust them from a server it does not trust.

## When a tool fails

There are two kinds of error:

- **Tool error:** the tool ran but could not finish. Return a normal result with `isError: true` and a clear message, so the model can fix its input and try again.
- **Protocol error:** the request itself was wrong, for example an unknown tool name. The server returns a JSON-RPC error.

## Asking the user for more

A server can ask the user for missing details in the middle of a call. This is called **elicitation**. An example is a booking tool that asks "Which date?".

Older notes also list Sampling, Roots and Logging. Version `2026-07-28` marks all three as deprecated, so avoid them in new servers.

## Key points

- Tools act, resources give data, prompts give templates.
- A clear description is part of the tool's design.
- Return tool failures as results the model can read.
