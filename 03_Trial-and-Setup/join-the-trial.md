# Join the Trial

Use the Chrome flag while you build on your own computer. Get a token only when real visitors should use WebMCP on your site.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/join-trial.dark.svg">
  <img alt="Flow for turning on WebMCP locally or on a public site" src="../diagrams/svg/join-trial.light.svg">
</picture>

<details>
<summary>Text version</summary>

```text
1. Public site?
   - no: turn on the Chrome flag, then go to 5
   - yes: go to 2
2. Register your site
3. Copy the token
4. Add the token to your pages
5. Check that WebMCP is on
```

</details>

## Option 1: on your computer

1. Open `chrome://flags/#enable-webmcp-testing` in Chrome 149 or newer.
2. Set it to **Enabled**.
3. Press **Relaunch**.

This changes only your own browser. Your visitors still do not get WebMCP.

## Option 2: on a public site

1. Open the [WebMCP trial page](https://developer.chrome.com/origintrials/#/register_trial/4163014905550602241) and sign in with a Google account.
2. Press **Register** and enter your site's address, for example `https://shop.example.com`. It must match your site exactly.
3. Copy the token.
4. Add it to every page that uses WebMCP, in one of two ways.

In the HTML `<head>`:

```html
<meta http-equiv="origin-trial" content="YOUR_TOKEN">
```

Or as an HTTP response header:

```text
Origin-Trial: YOUR_TOKEN
```

In Next.js, the header goes in `next.config.ts`:

```ts
async headers() {
  return [
    {
      source: "/(.*)",
      headers: [{ key: "Origin-Trial", value: process.env.WEBMCP_TOKEN ?? "" }],
    },
  ];
}
```

The token is not a secret. Every visitor can see it, and it works only on your address.

## Check that it is on

Open your page, open the DevTools console and run:

```js
"modelContext" in document
```

`true` means WebMCP is on. If it is `false`, open **Application** in DevTools and look at the origin trial status of the page.

## Good to know

- **Tokens expire.** A token lasts about six weeks. Chrome sends an email when it is time to renew.
- **Trials have a usage limit.** If a trial feature is used on too many page loads across Chrome, Chrome turns it off for a while.
- **Trials end.** Your site must work without the feature on that day.
- **Microsoft Edge has its own trial.** A Chrome token does not work there.
