# Trial Join Karein

Jab tak aap apne computer par build kar rahe hain, Chrome flag use karein. Token tabhi lein jab asli visitors ko aapki site par WebMCP use karna ho.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/join-trial.dark.svg">
  <img alt="Local computer ya public site par WebMCP on karne ka flow" src="../diagrams/svg/join-trial.light.svg">
</picture>

<details>
<summary>Text version</summary>

```text
1. Public site hai?
   - nahi: Chrome flag on karein, phir 5 par jaayein
   - haan: 2 par jaayein
2. Apni site register karein
3. Token copy karein
4. Token apne pages mein jodein
5. Check karein ki WebMCP on hai
```

</details>

## Option 1: aapke computer par

1. Chrome 149 ya usse naye version mein `chrome://flags/#enable-webmcp-testing` kholein.
2. Ise **Enabled** par set karein.
3. **Relaunch** dabayein.

Isse sirf aapka apna browser badalta hai. Aapke visitors ko ab bhi WebMCP nahi milta.

## Option 2: public site par

1. [WebMCP trial page](https://developer.chrome.com/origintrials/#/register_trial/4163014905550602241) kholein aur Google account se sign in karein.
2. **Register** dabayein aur apni site ka address daalein, jaise `https://shop.example.com`. Yeh aapki site se bilkul match hona chahiye.
3. Token copy karein.
4. Ise WebMCP use karne wale har page mein jodein, in do tareekon mein se kisi ek se.

HTML ke `<head>` mein:

```html
<meta http-equiv="origin-trial" content="YOUR_TOKEN">
```

Ya HTTP response header ke roop mein:

```text
Origin-Trial: YOUR_TOKEN
```

Next.js mein header `next.config.ts` mein jaata hai:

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

Token koi secret nahi hai. Har visitor ise dekh sakta hai, aur yeh sirf aapke address par kaam karta hai.

## Check karein ki yeh on hai

Apna page kholein, DevTools console kholein aur yeh run karein:

```js
"modelContext" in document
```

`true` ka matlab hai ki WebMCP on hai. Agar `false` aaye, to DevTools mein **Application** kholein aur page ka origin trial status dekhein.

## Jaanne layak baatein

- **Tokens expire hote hain.** Ek token lagbhag chhe hafte chalta hai. Renew karne ka time aane par Chrome email bhejta hai.
- **Trials ki ek usage limit hoti hai.** Agar poore Chrome mein kisi trial feature ka use bahut zyada page loads par ho, to Chrome use kuch samay ke liye off kar deta hai.
- **Trials khatam hote hain.** Us din aapki site ko is feature ke bina kaam karna chahiye.
- **Microsoft Edge ka apna trial hai.** Chrome ka token wahan kaam nahi karta.
