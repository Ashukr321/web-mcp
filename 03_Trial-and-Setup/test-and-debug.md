# Test and Debug

Chrome DevTools shows the tools on a page and lets you run them by hand, so you can test without an AI agent.

## In DevTools

1. Open your page and press `F12`.
2. Open the **Application** tab and choose **WebMCP** in the sidebar.
3. **Available Tools** lists every tool with its description.
4. Pick a tool, enter the input and press **Run tool**.
5. **Invoked Tools** shows each call with its status, input and output.

## With an extension

- **Model Context Tool Inspector** lists a page's tools and calls them.
- The **Example Agentic Chrome Extension** from the Chrome team connects the tools to a real model, so you can see whether the model picks the right one. It needs your own API key.

## In an automated test

Turn the experimental features on when you start Chrome, then use `getTools()` and `executeTool()` in the page. We used this switch with Chrome 159 (`google-chrome` is the Linux command, so use your own path to Chrome on Windows or macOS):

```bash
google-chrome --enable-experimental-web-platform-features
```

## What to test

- The right tools appear on the right page, and disappear when they should.
- Wrong input returns a helpful message and changes nothing.
- The page on screen matches the tool's result.
- The site works with WebMCP switched off.
- A model picks the right tool for a normal sentence, such as "add two green teas".

## Fix common problems

| Problem | Check |
|---|---|
| `document.modelContext` is missing | Is the flag on, and did you relaunch? On a public site, is the token valid and for this exact address? |
| It works on your computer but not on the live site | The flag only changes your browser. The live site needs a token. |
| `navigator.modelContext` is missing | This is the old name. Use `document.modelContext`. |
| The page is not secure | WebMCP needs `https://`. `http://localhost` is fine for local work. |
| Tools are missing in an `<iframe>` | A page from another site needs `allow="tools"` on the iframe |
| The agent picks the wrong tool | Make the names and descriptions more different from each other |
