# MCP vs WebMCP

Both let AI use tools. MCP tools live on a server. WebMCP tools live in a web page that is open in the browser.

![MCP runs on a server and WebMCP runs in the browser tab](../resources/image.png)

The code in this picture is a simplified sketch and uses the old name `navigator.modelContext`. In a real page, use `document.modelContext` and call `registerTool` once for each tool.

## Side by side

| | MCP | WebMCP |
|---|---|---|
| Where tools run | On a server or a local process | In the page's JavaScript |
| When they work | Any time the server is running | Only while the page is open |
| Who can call them | Any app with an MCP client | An agent in the browser |
| Login | The server needs its own, often OAuth | Uses the user's current session |
| What it offers | Tools, resources and prompts | Tools only |
| Message format | JSON-RPC 2.0 | A browser API, no JSON-RPC to write |
| Status | Released and widely used | A draft, in trial |

WebMCP is not a replacement for MCP, and it is not an MCP server inside the browser. It borrows the idea of tools and gives it to web pages.

## Which one should I choose?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/choose-mcp.dark.svg">
  <img alt="Decision flow for choosing MCP, WebMCP or both" src="../diagrams/svg/choose-mcp.light.svg">
</picture>

<details>
<summary>Text version</summary>

```text
1. Must it work with no page open?
   - no: use WebMCP
   - yes: go to 2
2. Do users also act on your website?
   - no: use MCP
   - yes: use both
```

</details>

## Examples

- **MCP:** a nightly report from a database. No browser is open.
- **WebMCP:** helping a user filter flights on the page they are looking at.
- **Both:** a shop with an MCP server for order status from any chat app, and WebMCP tools to fill the cart on its website.
