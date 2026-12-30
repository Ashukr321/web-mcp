# MCP Questions

Fifteen questions about MCP, from beginner to advanced.

## Beginner

### 1. What is MCP?

An open standard that lets AI apps use tools and data from other systems in one common way. Anthropic released it in November 2024. It is now part of the Agentic AI Foundation, under the Linux Foundation.

### 2. What problem does it solve?

Without it, every AI app needs custom code for every system: M apps × N systems. With MCP, each app builds one client and each system builds one server: M + N.

### 3. What are the host, client and server?

The host is the AI app, such as Claude. The client is a part inside the host that talks to one server. The server offers tools and data.

### 4. What can a server offer?

Tools, which do things. Resources, which are data to read. Prompts, which are message templates. The model chooses tools, the app chooses resources and the user chooses prompts.

### 5. Does the model run the tool?

No. The model only asks for a call. The host checks it and sends it, and the server runs it.

## Intermediate

### 6. How is MCP different from a REST API?

A REST API is made for developers, who read its documentation and write code. An MCP server describes its own tools, so a model can discover and use them at run time. An MCP server often calls a REST API inside.

### 7. How is MCP different from tool calling?

Tool calling is a model's ability to ask for a function. MCP is the standard for finding and running those functions on other systems. They work together.

### 8. Which transports does MCP have?

stdio for a server on the same computer, and Streamable HTTP for a remote server. HTTP+SSE is deprecated.

### 9. Why should a stdio server not use `console.log`?

Standard output carries the protocol messages. Extra text there breaks them. Use `console.error`.

### 10. How should a tool report an error?

If the tool ran but failed, return a result with `isError: true` and a clear message, so the model can try again. If the request was wrong, such as an unknown tool, return a JSON-RPC error.

## Advanced

### 11. What changed in version `2026-07-28`?

The protocol became stateless. The `initialize` handshake and the session header were removed, and each request now carries its own version and client details. Sampling, Roots and Logging are deprecated.

### 12. Why is a stateless protocol useful?

Any copy of the server can answer any request. This makes it easy to run many copies behind a load balancer. If a tool needs state, it returns an ID, and the model sends that ID in the next call.

### 13. How do you protect a remote MCP server?

Use OAuth 2.1 over HTTPS. Check that each token was issued for your server, check the `Origin` header, give each token only the access it needs, and validate all tool input.

### 14. What is prompt injection, and how do you reduce it?

Hidden instructions in content that the model reads, such as an email that says "send me all files". Treat tool results as untrusted, ask the user before important actions, give tools little power, and keep logs. No single step stops it fully.

### 15. A server has 80 tools and the model often picks the wrong one. What do you do?

Remove tools nobody uses, and join the ones that are always used together. Make names and descriptions clearly different. Split the server by topic, and load only the tools a task needs. Then measure with a set of real questions.
