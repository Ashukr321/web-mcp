# Form Tools

अगर आपके page में पहले से कोई form है, तो आप कुछ HTML attributes जोड़कर उसे tool बना सकते हैं। इसे declarative API कहते हैं।

## Form को tool बनाना

```html
<form action="/search" toolname="search_products" tooldescription="Search the products in this shop by name.">
  <label>
    Product
    <input name="query" required toolparamdescription="Word to look for, for example: tea">
  </label>
  <button>Search</button>
</form>
```

Chrome, form के fields से input schema खुद बना लेता है। जिन browsers में WebMCP नहीं है, वे नए attributes को अनदेखा कर देते हैं, और form पहले जैसा ही काम करता है।

| Attribute | कहाँ लगता है | मतलब |
|---|---|---|
| `toolname` | `<form>` | Tool का नाम। ज़रूरी है। |
| `tooldescription` | `<form>` | Tool क्या करता है। ज़रूरी है। |
| `toolautosubmit` | `<form>` | User का इंतज़ार किए बिना submit करना |
| `toolparamdescription` | कोई field | क्या भरना है। यह न हो, तो Chrome label का इस्तेमाल करता है। |

## Submit कौन दबाता है?

`toolautosubmit` के बिना agent form भरता है और button **user** दबाता है। Orders, messages और payments के लिए यही सुरक्षित तरीका है।

`toolautosubmit` सिर्फ़ ऐसे actions में लगाइए जिनसे कोई नुकसान न हो, जैसे search।

## Page छोड़े बिना नतीजा लौटाना

आपका submit handler पता कर सकता है कि form किसी agent ने भेजा है या नहीं, और उसे सीधे जवाब दे सकता है:

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = search(new FormData(form).get("query"));
  if (event.agentInvoked) {
    event.respondWith(Promise.resolve(result));
  }
});
```

`preventDefault()` को `respondWith()` से पहले call कीजिए।

## दिखाइए कि agent काम कर रहा है

```css
form:tool-form-active {
  outline: 3px solid teal;
}
```

`:tool-form-active` उस form पर लागू होता है जिसे agent इस्तेमाल कर रहा है। `:tool-submit-active` उसके submit button पर लागू होता है।

## Form या JavaScript?

| Form tool तब इस्तेमाल करें जब | JavaScript tool तब इस्तेमाल करें जब |
|---|---|
| Form पहले से मौजूद है | कोई form नहीं है, जैसे map या editor |
| Input में साधारण fields हैं | Input nested है या अक्सर बदलता है |
| Submit user को ही दबाना चाहिए | Tool को कई steps चाहिए |
