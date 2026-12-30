# JavaScript Tools

Use `document.modelContext.registerTool()` to turn a function in your page into a tool. This is called the imperative API.

## Register a tool

```js
if ("modelContext" in document) {
  await document.modelContext.registerTool({
    name: "add_to_cart",
    description: "Add a product to the shopping cart of this shop.",
    inputSchema: {
      type: "object",
      properties: {
        product: { type: "string", description: "Exact product name" },
        quantity: { type: "integer", minimum: 1, maximum: 10 },
      },
      required: ["product", "quantity"],
    },
    execute: async ({ product, quantity }) => addToCart(product, quantity),
  });
}
```

| Field | Meaning |
|---|---|
| `name` | A unique name with no spaces |
| `description` | What the tool does and when to use it. The agent reads this. |
| `inputSchema` | The input, written as JSON Schema |
| `execute` | Your function. Its return value goes back to the agent. |
| `annotations` | Optional hints, such as `readOnlyHint` |

Call the same `addToCart` function from your button. Then people and agents always follow the same rules.

## Remove a tool

Offer a tool only while it makes sense. Pass a signal when you register, then abort it:

```js
const controller = new AbortController();

await document.modelContext.registerTool(checkoutTool, {
  signal: controller.signal,
});

// later, when the cart is empty
controller.abort();
```

In React, register in an effect and abort in its cleanup:

```js
useEffect(() => {
  if (!("modelContext" in document)) return;
  const controller = new AbortController();
  document.modelContext
    .registerTool(checkoutTool, { signal: controller.signal })
    .catch(console.error);
  return () => controller.abort();
}, []);
```

## Call a tool yourself

This is useful for tests:

```js
const tools = await document.modelContext.getTools();
const tool = tools.find((t) => t.name === "add_to_cart");
const result = await document.modelContext.executeTool(tool, {
  product: "Green tea",
  quantity: 2,
});
```

## Write good tools

- Start the name with a verb: `search_flights`, not `flights`.
- Give each tool one job. Ten small, clear tools are better than one with ten modes.
- Return a short, useful message, also when something fails: "Unknown product. Choose one of: Green tea, Coffee."
- Update the page before you return, so that the user and the agent see the same thing.

## Common errors

These are the messages from Chrome 159:

| Error | Cause |
|---|---|
| `InvalidStateError: Duplicate tool name` | The name is already registered. Abort the old one first. |
| `InvalidStateError: Invalid tool name` | The name has a space or another character that is not allowed |
| `TypeError` about `description` | The description is missing |
