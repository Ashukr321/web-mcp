# What Is an MCP Server?

An MCP server is a program that gives AI apps tools and data in the standard MCP format. It sits between the AI app and a real system, such as a database or GitHub.

Think of a waiter in a restaurant. You do not walk into the kitchen. You read the menu, give your order, and the waiter brings the food. The AI app is the customer, the tool list is the menu, and your system is the kitchen.

## What it does

1. **Shows its menu.** The app asks for the list of tools, and the server sends their names, descriptions and inputs.
2. **Takes an order.** The app calls a tool with some input.
3. **Does the work.** The server checks the input and talks to the real system.
4. **Returns the result.** The server sends the answer back, or a clear error.

## Example

A user asks: "Which of my GitHub issues are still open?" The GitHub server offers a tool that lists issues. The AI app calls it, the server asks GitHub's API, and the model writes the answer from the result.

## It is not always a remote machine

The word "server" can confuse people. An MCP server can be a small program on your own laptop.

| | Local server | Remote server |
|---|---|---|
| Where it runs | On your computer | On the internet |
| Transport | stdio | Streamable HTTP |
| Who uses it | Usually one app | Usually many people |
| Access | Your computer's files and settings | Login, often with OAuth |
| Example | Filesystem server | Sentry server |

## MCP server or normal API?

| | Normal API | MCP server |
|---|---|---|
| Made for | Developers | AI apps |
| How it is learned | A person reads the documentation | The app asks for the tool list |
| Format | Different for each API | The same for every server |

An MCP server does not replace your API. It usually calls your API inside.

## Common MCP servers

- **Filesystem:** reads and changes files in folders you allow
- **GitHub:** works with repositories, issues and pull requests
- **Playwright:** controls a browser

See [GitHub Repositories](../06_References/github-repositories.md) for the links.

## Before you install one

- A local server is a program that runs with your user's rights. Install it only from a source you trust.
- Give it the smallest access that works, such as one folder or a read-only token.
- Read what a tool will do before you approve the call.

## Key points

- An MCP server connects one system to any MCP app.
- It can run on your computer or on the internet.
- It offers tools, resources and prompts. The model asks, and the server does the work.
