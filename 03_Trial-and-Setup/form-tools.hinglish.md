# Form Tools

Agar aapke page par pehle se form hai, to aap kuch HTML attributes se use tool mein badal sakte hain. Ise declarative API kehte hain.

## Form ek tool ki tarah

```html
<form action="/search" toolname="search_products" tooldescription="Search the products in this shop by name.">
  <label>
    Product
    <input name="query" required toolparamdescription="Word to look for, for example: tea">
  </label>
  <button>Search</button>
</form>
```

Chrome form ke fields se input schema banata hai. Jin browsers mein WebMCP nahi hai, woh naye attributes ko ignore karte hain, aur form pehle ki tarah kaam karta hai.

| Attribute | Kahan lagta hai | Matlab |
|---|---|---|
| `toolname` | `<form>` | Tool ka naam. Zaroori hai. |
| `tooldescription` | `<form>` | Tool kya karta hai. Zaroori hai. |
| `toolautosubmit` | `<form>` | User ka wait kiye bina submit karna |
| `toolparamdescription` | Koi field | Kya enter karna hai. Iske bina Chrome label use karta hai. |

## Submit kaun dabata hai?

`toolautosubmit` ke bina agent form bharta hai aur button **user** dabata hai. Orders, messages aur payments ke liye yahi safe choice hai.

`toolautosubmit` sirf aise actions ke liye jodein jinse koi nuksaan nahi hota, jaise search.

## Page chhode bina result return karein

Aapka submit handler pata kar sakta hai ki form agent ne bheja hai ya nahi, aur use seedha jawab de sakta hai:

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = search(new FormData(form).get("query"));
  if (event.agentInvoked) {
    event.respondWith(Promise.resolve(result));
  }
});
```

`respondWith()` se pehle `preventDefault()` call karein.

## Dikhayein ki agent kaam kar raha hai

```css
form:tool-form-active {
  outline: 3px solid teal;
}
```

`:tool-form-active` us form se match karta hai jise agent use kar raha hai. `:tool-submit-active` uske submit button se match karta hai.

## Form ya JavaScript?

| Form tool tab use karein jab | JavaScript tool tab use karein jab |
|---|---|
| Form pehle se maujood ho | Koi form na ho, jaise map ya editor |
| Input mein simple fields hon | Input nested ho ya aksar badalta ho |
| Submit user ko dabana chahiye | Tool ko kai steps chahiye hon |
