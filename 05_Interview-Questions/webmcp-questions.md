# WebMCP Questions

Fifteen questions about WebMCP, from beginner to design tasks.

## Beginner

### 1. What is WebMCP?

A proposed browser API that lets a web page offer tools to an AI agent. The agent calls the page's functions instead of clicking around.

### 2. Why do we need it?

Agents that use screenshots and clicks are slow and break easily. A tool has a name, a clear input and a clear result, so the agent does not guess.

### 3. How is it different from MCP?

MCP tools run on a server and work at any time. WebMCP tools run in an open page and use the user's login. MCP is released, and WebMCP is in trial.

### 4. Does WebMCP replace MCP?

No. Use MCP for work without a browser and WebMCP for work on the page the user has open. A product can have both.

### 5. Can I use it in production today?

Only as an extra. On 30 December 2026 it is an origin trial in Chrome. Check that the API exists, and keep the normal page working for everyone.

## Intermediate

### 6. What are the two ways to add a tool?

The imperative API uses JavaScript: `document.modelContext.registerTool()`. The declarative API uses HTML: `toolname` and `tooldescription` on a form.

### 7. What is an origin trial?

A test period for a new browser feature. You register your site's origin and get a token. The feature then works for your visitors, until the token or the trial ends.

### 8. What is the difference between the flag and the token?

The flag turns WebMCP on in your own browser. The token turns it on for everyone who visits your site in a supported version of Chrome.

### 9. How do you remove a tool?

Pass an `AbortController` signal to `registerTool()` and call `abort()`. In React, do it in the effect's cleanup.

### 10. What does `toolautosubmit` do?

It lets the agent submit a form without the user pressing the button. Use it for safe actions such as search, not for payments.

## Advanced

### 11. The tool has an `inputSchema`. Do you still check the input?

Yes. The schema guides the agent but does not protect the page. Check in the `execute` function, and again on the server.

### 12. A page shows user reviews. What is the risk?

A review can contain hidden instructions for the agent. Set `untrustedContentHint`, and ask the user before any action that costs money or cannot be undone.

### 13. How do you handle an API that keeps changing?

Put all WebMCP code in one small file that calls your normal functions. Use feature detection. When a name changes, you update one file.

## Design tasks

### 14. Design WebMCP tools for a flight booking site.

- `search_flights`: from, to, date. Read only.
- `set_filters`: price, stops, airline. Changes only the view.
- `select_flight`: takes a flight ID from the search result.
- **Payment is not a tool.** The agent takes the user to the payment page, and the user pays.

Explain why: small tools are easy to choose, and the user keeps control of the money.

### 15. How do you know that your tools work well?

Write 20 to 50 real requests, such as "find a morning flight to Delhi". For each, check that the agent picks the right tool, sends the right input and finishes the task. Run them again after every change to a name or description.
