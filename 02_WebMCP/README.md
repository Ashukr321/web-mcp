# What Is WebMCP?

WebMCP is a proposed browser API that lets a website offer tools to an AI agent. The agent calls the page's own functions instead of guessing where to click.

## The problem it solves

Today, an AI agent uses a website the way a person does. It takes a screenshot or reads the HTML, guesses which button to press, clicks, and looks again. This is slow, uses many tokens, and breaks when the design changes.

With WebMCP, the page says: "I have a tool called `add_to_cart`. It needs a product and a quantity." The agent calls it once and gets a clear answer.

| | Without WebMCP | With WebMCP |
|---|---|---|
| How the agent finds actions | Guesses from pixels and HTML | Reads a list of tools |
| Adding an item to a cart | Many clicks and screenshots | One call |
| After a redesign | May break | Keeps working if the tool stays the same |

## Two ways to add a tool

- **JavaScript (imperative API):** register a function with `document.modelContext.registerTool()`. See [JavaScript Tools](../03_Trial-and-Setup/javascript-tools.md).
- **HTML (declarative API):** add attributes to a form you already have. See [Form Tools](../03_Trial-and-Setup/form-tools.md).

## Is it ready?

Not yet. As of 30 December 2026, WebMCP is a draft from a W3C Community Group and an origin trial in Chrome. It is not an official web standard, and its names are still changing. Use it as an extra, never as the only way to do something on your site.

## In this section

| Topic | What you learn |
|---|---|
| [How WebMCP Works](how-webmcp-works.md) | The path from page load to tool result |
| [MCP vs WebMCP](mcp-vs-webmcp.md) | The differences, and which one to choose |
| [Benefits and Limits](benefits-and-limits.md) | What you gain and what it cannot do |
| [Security](security.md) | Prompt injection, permission and safe tools |

Source: [WebMCP in the Chrome docs](https://developer.chrome.com/docs/ai/webmcp) and the [WebMCP draft](https://webmachinelearning.github.io/webmcp/).
