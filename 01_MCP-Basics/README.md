# What Is MCP?

MCP (Model Context Protocol) is an open standard that lets an AI app use tools and data from other systems in one common way.

Think of a USB-C port. Before it, every device needed its own cable. MCP does the same job for AI: build one MCP server for your system, and any app that supports MCP can use it.

## Why it is needed

An AI model only knows its training data and the text you give it. By itself it cannot read your database, open a pull request or check today's orders.

Without a standard, every AI app needs custom code for every system. With 4 apps and 5 systems, that is 4 × 5 = 20 integrations. With MCP, each app adds one client and each system adds one server: 4 + 5 = 9 pieces.

## What you can build with it

- An assistant that searches your company documents
- A coding tool that reads GitHub issues and opens pull requests
- A support bot that looks up an order before it answers

## A short history

| Date | What happened |
|---|---|
| November 2024 | Anthropic releases MCP as open source |
| December 2025 | Anthropic donates MCP to the Agentic AI Foundation, part of the Linux Foundation |
| July 2026 | Version `2026-07-28` makes the protocol stateless and removes the opening handshake |

These notes use version `2026-07-28`. Many older tutorials still show the `initialize` handshake from earlier versions.

## In this section

| Topic | What you learn |
|---|---|
| [What Is an MCP Server?](what-is-an-mcp-server.md) | What a server does, local and remote |
| [How MCP Works](how-mcp-works.md) | Host, client, server, and the path of one tool call |
| [MCP Architecture](mcp-architecture.md) | Host, clients, servers and the two layers |
| [Tools, Resources and Prompts](tools-resources-prompts.md) | The three things a server can offer |
| [Build an MCP Server](build-an-mcp-server.md) | A small working server in JavaScript |

Source: [MCP specification](https://modelcontextprotocol.io/specification/latest) and the [MCP blog](https://blog.modelcontextprotocol.io/).
