# WebMCP Terms

The words used when a web page offers tools to an agent in the browser.

## The API

| Term | Meaning |
|---|---|
| **WebMCP** | A proposed browser API that lets a page offer tools to AI agents |
| **`document.modelContext`** | The object that holds the API in Chrome's trial |
| **`registerTool()`** | Adds a tool to the page |
| **`getTools()`** | Lists the tools on the page |
| **`executeTool()`** | Runs one tool |
| **`execute`** | The function inside a tool that does the work |
| **Imperative API** | Adding tools with JavaScript |
| **Declarative API** | Adding tools with HTML attributes on a form |
| **`toolname`** | The attribute that names a form tool. It needs `tooldescription` too. |
| **`toolautosubmit`** | Lets the agent submit the form without the user |
| **`agentInvoked`** | Is `true` on a submit event that an agent started |
| **`AbortController`** | A standard browser object. Used here to remove a tool. |

## The trial

| Term | Meaning |
|---|---|
| **Origin** | The scheme, host and port of a site, such as `https://shop.example.com` |
| **Origin trial** | A test period in which registered sites can use a new browser feature |
| **Trial token** | The text that turns the trial on for your origin |
| **Chrome flag** | A setting that turns on a feature in your browser only |
| **Milestone** | A Chrome version number, such as 149 |
| **Intent to Ship** | A public request by the Chrome team to release a feature to everyone |
| **W3C Community Group** | An open group that writes early drafts. Its drafts are not W3C standards. |
| **Progressive enhancement** | The page works for everyone, and new features are an extra |
| **Feature detection** | Checking that an API exists before using it |

## Safety

| Term | Meaning |
|---|---|
| **Prompt injection** | Hidden instructions in content that try to control the AI |
| **Tool poisoning** | Harmful instructions inside a tool's description |
| **Secure context** | A page on `https://` or `localhost` |
| **Permissions Policy** | Rules about which pages and iframes can use a browser feature |
| **`readOnlyHint`** | Says that the tool changes nothing |
| **`untrustedContentHint`** | Says that the result contains text from outside |
| **`consequentialHint`** | Says that the action is important or hard to undo |
| **Actuation** | An agent using a page by clicking and typing like a person |
