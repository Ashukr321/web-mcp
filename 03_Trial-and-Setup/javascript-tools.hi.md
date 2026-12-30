# JavaScript Tools

अपने page के किसी function को tool बनाने के लिए `document.modelContext.registerTool()` इस्तेमाल कीजिए। इसे imperative API कहते हैं।

## Tool register कीजिए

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

| Field | मतलब |
|---|---|
| `name` | एक unique नाम, जिसमें space न हो |
| `description` | Tool क्या करता है और इसे कब इस्तेमाल करना है। Agent इसे पढ़ता है। |
| `inputSchema` | Input, JSON Schema के रूप में लिखा हुआ |
| `execute` | आपका function। यह जो return करता है, वह agent को वापस मिलता है। |
| `annotations` | Optional hints, जैसे `readOnlyHint` |

अपने button से भी यही `addToCart` function call कीजिए। तब लोग और agents हमेशा एक ही नियमों पर चलते हैं।

## Tool हटाइए

Tool तभी तक दीजिए जब तक उसका मतलब बनता है। Register करते समय एक signal दीजिए, और बाद में उसे abort कीजिए:

```js
const controller = new AbortController();

await document.modelContext.registerTool(checkoutTool, {
  signal: controller.signal,
});

// later, when the cart is empty
controller.abort();
```

React में effect के अंदर register कीजिए और उसके cleanup में abort कीजिए:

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

## Tool को खुद call कीजिए

यह tests में काम आता है:

```js
const tools = await document.modelContext.getTools();
const tool = tools.find((t) => t.name === "add_to_cart");
const result = await document.modelContext.executeTool(tool, {
  product: "Green tea",
  quantity: 2,
});
```

## अच्छे tools लिखिए

- नाम की शुरुआत verb से कीजिए: `search_flights`, न कि `flights`।
- हर tool को एक ही काम दीजिए। दस modes वाले एक tool से दस छोटे, साफ़ tools बेहतर हैं।
- छोटा और काम का message लौटाइए, तब भी जब कुछ fail हो जाए: "यह product नहीं मिला। इनमें से एक चुनिए: Green tea, Coffee."
- Return करने से पहले page update कीजिए, ताकि user और agent को एक ही चीज़ दिखे।

## आम errors

ये messages Chrome 159 के हैं:

| Error | वजह |
|---|---|
| `InvalidStateError: Duplicate tool name` | यह नाम पहले से register है। पहले पुराने वाले को abort कीजिए। |
| `InvalidStateError: Invalid tool name` | नाम में space या कोई और ऐसा character है जिसकी इजाज़त नहीं है |
| `description` के बारे में `TypeError` | Description नहीं दिया गया है |
