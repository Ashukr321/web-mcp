# MCP Architecture

MCP uses a client-server design. One host app creates a separate client for each server, and each server connects to its own system.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/mcp-architecture.dark.svg">
  <img alt="MCP architecture: a host with three clients, each connected to its own server" src="../diagrams/svg/mcp-architecture.light.svg">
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

## What each part is responsible for

| Part | Responsible for |
|---|---|
| **Host** | Runs the model, creates the clients, asks the user for permission and keeps the full conversation |
| **Client** | Talks to exactly one server and keeps servers apart from each other |
| **Server** | Offers tools, resources and prompts for one system |

## Two layers

MCP separates **what** is said from **how** it travels.

| Layer | What it covers |
|---|---|
| **Data layer** | JSON-RPC messages: finding features, tools, resources, prompts and notifications |
| **Transport layer** | The connection: stdio or Streamable HTTP, message framing and login |

The messages are the same on both transports. You can move a server from your laptop to the internet without redesigning its tools.

## The order of messages

This is the order in version `2026-07-28`. There is no opening handshake.

| Step | Method | What happens |
|---|---|---|
| 1. Discover (optional) | `server/discover` | The client learns the server's versions and features |
| 2. List | `tools/list` | The server sends its tools |
| 3. Call | `tools/call` | The server runs a tool and returns the result |
| 4. Listen (optional) | `subscriptions/listen` | The server can report that its tool list has changed |

Each request carries its own version and client details, so the server does not need to remember the last one.

## Why it is built this way

The specification names four design principles:

1. **Servers are easy to build.** The host does the hard work.
2. **Servers can be combined.** Each one does one job, and they work side by side.
3. **Servers see only what they need.** A server should not read the whole conversation or look into other servers.
4. **Features are added step by step.** Clients and servers can start small.

The third point depends on the host. If the model puts private text into a tool's input, that server receives it. This is why the user should check important calls.

## Key points

- One host, many clients, and one server per client.
- The data layer is the message. The transport layer is the road.
- The host controls permission and keeps servers apart.

Source: [Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture) and the [architecture specification](https://modelcontextprotocol.io/specification/latest/architecture).
