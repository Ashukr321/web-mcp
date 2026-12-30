# JavaScript Tools

Apne page ke kisi function ko tool mein badalne ke liye `document.modelContext.registerTool()` use karein. Ise imperative API kehte hain.

## Tool register karein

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

| Field | Matlab |
|---|---|
| `name` | Ek unique naam, bina spaces ke |
| `description` | Tool kya karta hai aur use kab use karna hai. Agent ise padhta hai. |
| `inputSchema` | Input, JSON Schema ke roop mein likha hua |
| `execute` | Aapka function. Iski return value agent ke paas wapas jaati hai. |
| `annotations` | Optional hints, jaise `readOnlyHint` |

Apne button se bhi wahi `addToCart` function call karein. Tab log aur agents hamesha same rules follow karte hain.

## Tool remove karein

Tool tabhi dein jab uska koi matlab ho. Register karte waqt ek signal pass karein, phir use abort karein:

```js
const controller = new AbortController();

await document.modelContext.registerTool(checkoutTool, {
  signal: controller.signal,
});

// later, when the cart is empty
controller.abort();
```

React mein, effect ke andar register karein aur uske cleanup mein abort karein:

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

## Tool ko khud call karein

Yeh tests ke liye kaam aata hai:

```js
const tools = await document.modelContext.getTools();
const tool = tools.find((t) => t.name === "add_to_cart");
const result = await document.modelContext.executeTool(tool, {
  product: "Green tea",
  quantity: 2,
});
```

## Achhe tools likhein

- Naam verb se shuru karein: `search_flights`, sirf `flights` nahi.
- Har tool ko ek hi kaam dein. Das chhote, saaf tools ek aise tool se behtar hain jismein das modes hon.
- Chhota, kaam ka message return karein, kuch fail hone par bhi: "Unknown product. Choose one of: Green tea, Coffee."
- Return karne se pehle page update karein, taaki user aur agent ko same cheez dikhe.

## Aam errors

Yeh messages Chrome 159 ke hain:

| Error | Kaaran |
|---|---|
| `InvalidStateError: Duplicate tool name` | Yeh naam pehle se registered hai. Pehle purane wale ko abort karein. |
| `InvalidStateError: Invalid tool name` | Naam mein space ya koi aur character hai jo allowed nahi hai |
| `description` ke baare mein `TypeError` | Description nahi diya gaya hai |
