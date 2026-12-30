# Form Tools

If your page already has a form, you can turn it into a tool with a few HTML attributes. This is called the declarative API.

## A form as a tool

```html
<form action="/search" toolname="search_products" tooldescription="Search the products in this shop by name.">
  <label>
    Product
    <input name="query" required toolparamdescription="Word to look for, for example: tea">
  </label>
  <button>Search</button>
</form>
```

Chrome builds the input schema from the form's fields. Browsers without WebMCP ignore the new attributes, and the form works as before.

| Attribute | Goes on | Meaning |
|---|---|---|
| `toolname` | `<form>` | The tool's name. Required. |
| `tooldescription` | `<form>` | What the tool does. Required. |
| `toolautosubmit` | `<form>` | Submit without waiting for the user |
| `toolparamdescription` | A field | What to enter. Without it, Chrome uses the label. |

## Who presses submit?

Without `toolautosubmit`, the agent fills in the form and the **user** presses the button. This is the safe choice for orders, messages and payments.

Add `toolautosubmit` only for harmless actions, such as a search.

## Return a result without leaving the page

Your submit handler can tell whether an agent sent the form, and can answer it directly:

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = search(new FormData(form).get("query"));
  if (event.agentInvoked) {
    event.respondWith(Promise.resolve(result));
  }
});
```

Call `preventDefault()` before `respondWith()`.

## Show that the agent is working

```css
form:tool-form-active {
  outline: 3px solid teal;
}
```

`:tool-form-active` matches the form that an agent is using. `:tool-submit-active` matches its submit button.

## Form or JavaScript?

| Use a form tool when | Use a JavaScript tool when |
|---|---|
| The form already exists | There is no form, such as a map or an editor |
| The input is simple fields | The input is nested or changes often |
| The user should press submit | The tool needs several steps |
