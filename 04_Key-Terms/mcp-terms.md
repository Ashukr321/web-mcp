# AI and MCP Terms

The words used when AI apps talk to tools on a server.

## AI words

| Term | Meaning |
|---|---|
| **LLM** | Large language model. The AI that reads and writes text. |
| **Agent** | An AI program that can take steps and use tools to finish a task |
| **Context** | All the text the model can see right now |
| **Token** | A small piece of text. Models read, write and are priced in tokens. |
| **Tool calling** | The model asks for a function to be run, with its input |
| **Hallucination** | When a model states something false as if it were true |
| **Human in the loop** | A person checks or approves important steps |

## The parts of MCP

| Term | Meaning |
|---|---|
| **MCP** | Model Context Protocol. An open standard for connecting AI apps to tools and data. |
| **Host** | The AI app that the user sees, such as Claude or Cursor |
| **Client** | The part inside the host that talks to one server |
| **Server** | A program that offers tools, resources or prompts |
| **Primitive** | One of the basic things a server offers: a tool, a resource or a prompt |
| **Tool** | A function the model can ask to run |
| **Resource** | Data the app can read, found by its URI |
| **Prompt** | A message template that the user can pick |
| **Elicitation** | When a server asks the user for missing information |

## Messages and connections

| Term | Meaning |
|---|---|
| **Protocol** | A set of rules for how two programs talk |
| **JSON-RPC 2.0** | The message format of MCP: a method name, its input and an `id` |
| **JSON Schema** | A standard way to describe the shape of JSON data |
| **`inputSchema`** | The JSON Schema for a tool's input |
| **`structuredContent`** | A tool result as JSON data instead of plain text |
| **Annotations** | Hints about a tool, such as "only reads data" |
| **Transport** | How messages travel: stdio or Streamable HTTP |
| **stdio** | Standard input and output. Used for servers on the same computer. |
| **Streamable HTTP** | Messages sent as HTTP POST requests. Used for remote servers. |
| **Stateless** | Each request carries all it needs. The server remembers no session. |
| **`server/discover`** | The method that tells a client which versions and features a server supports |
| **OAuth 2.1** | The standard that controls who may use a remote MCP server |
| **MCP Inspector** | A tool for testing an MCP server by hand |

## Old words you may still see

| Term | What happened in version `2026-07-28` |
|---|---|
| **`initialize`** | The opening handshake. Removed. |
| **`Mcp-Session-Id`** | The session header. Removed. |
| **Sampling, Roots, Logging** | Deprecated |
| **HTTP+SSE** | An older transport. Deprecated, replaced by Streamable HTTP. |
