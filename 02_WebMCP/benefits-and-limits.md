# Benefits and Limits

WebMCP makes agents faster and more reliable on your site, but it only works in an open page and is still in trial.

## Benefits

- **More reliable.** The agent calls a named function with typed input. It does not guess which button is "Buy".
- **Fewer steps.** One call can replace many clicks and screenshots, so it costs less time and fewer tokens.
- **Reuses your code.** The tool can call the same function your button already calls. You may not need a new backend.
- **Reuses the login.** The user is already signed in, so there is no extra API key to create.
- **The user stays in control.** They see the page change and can take over at any time.
- **Easy to add slowly.** Start with one form. People without WebMCP notice nothing.

## Where it helps most

| Site | Useful tools |
|---|---|
| Shop | `search_products`, `add_to_cart` |
| Travel | `search_flights`, `set_filters` |
| Support | `create_ticket` with the right details filled in |
| Dashboard | `set_date_range`, `export_report` |

## Limits

- **It needs an open page.** It is made for a user and an agent working together, not for background jobs. Use MCP for those.
- **Agents cannot find it from outside.** An agent must visit the page to learn which tools it has.
- **It is in trial.** The names have changed and will change again.
- **Few browsers support it.** In the Chrome team's December 2026 plan, Firefox's position is listed as positive and Safari's as opposed.
- **Complex pages need work.** You may have to tidy your code so that tools and buttons share the same functions.

## When not to use it

- A page that only shows text. The agent can already read it.
- An action you would not let a script do, such as deleting an account in one step.
