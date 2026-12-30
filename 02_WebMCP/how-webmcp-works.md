# How WebMCP Works

The page registers its tools with the browser. An AI agent in the browser reads the list and calls the tools it needs.

## Who does what

| Part | Job |
|---|---|
| **Page** | Registers tools and runs them in its own JavaScript |
| **Browser** | Keeps the list of tools and passes calls between the agent and the page |
| **Agent** | Reads the tools, picks one and sends the input. It can be part of the browser or an extension. |
| **User** | Is signed in, watches the page and approves actions |

## From page load to result

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/webmcp-call.dark.svg">
  <img alt="Flow of a WebMCP tool call in the browser" src="../diagrams/svg/webmcp-call.light.svg">
</picture>

<details>
<summary>Text version</summary>

```text
1. User opens the page
2. Page registers its tools
3. Agent reads the tool list
4. User approves?
   - yes: the page runs the tool
   - no: the call is cancelled
5. Page updates and returns a result
```

</details>

## What makes it different

- **It uses the user's session.** The tool runs inside the open page, so it has the same login and the same permissions as the user.
- **The user can see it.** When the tool adds an item to the cart, the cart on screen changes.
- **It ends with the page.** Close the tab and the tools are gone.

## The name is changing

The API has had three names in 2026, so old examples may not run:

| Name | Status on 30 December 2026 |
|---|---|
| `navigator.modelContext` | The first name. Removed: it is missing in Chrome 159. |
| `document.modelContext` | Works in Chrome's trial today. These notes use it. |
| `window.toolManager` | In the newest draft. Not in Chrome 159 yet. |

Always check that the API exists before you use it:

```js
if ("modelContext" in document) {
  // register your tools here
}
```

People without WebMCP then see the normal page, with no error.
