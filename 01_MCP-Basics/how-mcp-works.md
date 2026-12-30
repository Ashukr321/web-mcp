# How MCP Works

An AI app connects to one or more MCP servers, asks what tools they have, and calls those tools when the model needs them.

## The three parts

| Part | Job | Example |
|---|---|---|
| **Host** | The AI app the user sees. It runs the model and asks the user for permission. | Claude, Cursor, ChatGPT |
| **Client** | A part inside the host. Each client talks to exactly one server. | Created by the host |
| **Server** | A program that offers tools and data. | A GitHub or database server |

## One tool call, step by step

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/mcp-tool-call.dark.svg">
  <img alt="Flow of one MCP tool call" src="../diagrams/svg/mcp-tool-call.light.svg">
</picture>

<details>
<summary>Text version</summary>

```text
1. User asks a question
2. Model picks a tool
3. User approves?
   - yes: client sends tools/call to the server
   - no: the call is cancelled
4. Server runs the tool and returns a result
5. Model answers the user
```

</details>

The model never runs the tool itself. It only asks for a call. The host decides whether to send it, and the server does the work.

## The agent loop

For a bigger task, the model repeats the four steps below until it has enough information to answer.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/agent-loop.dark.svg">
  <img alt="Circle diagram of the agent loop" src="../diagrams/svg/agent-loop.light.svg" width="600">
</picture>

<details>
<summary>Text version</summary>

```text
1. Read the context
2. Pick a tool
3. Run the tool
4. Add the result to the context
Then back to step 1, until the task is done.
```

</details>

## What the messages look like

Messages use JSON-RPC 2.0, a simple format for calling a function by name. The client asks for a tool:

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

The server replies with the same `id`:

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

In version `2026-07-28` every request also carries a `_meta` object with the protocol version and the client's abilities. It is left out above to keep the example short.

## Two ways to connect

| Transport | How it works | Use it for |
|---|---|---|
| **stdio** | The host starts the server as a local process and talks through standard input and output | Tools on your own computer |
| **Streamable HTTP** | The client sends HTTP POST requests to one URL | Servers on the internet, used by many people |

The older HTTP+SSE transport is deprecated. Do not use it for new servers.

## Key points

- One host can have many clients, and each client talks to one server.
- The model asks, the host approves and sends, the server runs.
- Use stdio for local servers and Streamable HTTP for remote ones.
