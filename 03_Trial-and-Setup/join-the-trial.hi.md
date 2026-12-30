# Trial में शामिल हों

जब तक आप अपने computer पर बना रहे हैं, Chrome flag इस्तेमाल कीजिए। Token तभी लीजिए जब आपकी site पर असली visitors को WebMCP इस्तेमाल करना हो।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/join-trial.dark.svg">
  <img alt="अपने computer पर या public site पर WebMCP चालू करने का flow" src="../diagrams/svg/join-trial.light.svg">
</picture>

<details>
<summary>टेक्स्ट रूप</summary>

```text
1. Public site है?
   - नहीं: Chrome flag चालू करें, फिर 5 पर जाएँ
   - हाँ: 2 पर जाएँ
2. अपनी site register करें
3. Token copy करें
4. Token को अपने pages में जोड़ें
5. जाँचें कि WebMCP चालू है
```

</details>

## तरीका 1: अपने computer पर

1. Chrome 149 या उससे नए version में `chrome://flags/#enable-webmcp-testing` खोलिए।
2. इसे **Enabled** पर set कीजिए।
3. **Relaunch** दबाइए।

इससे सिर्फ़ आपका अपना browser बदलता है। आपके visitors को अब भी WebMCP नहीं मिलता।

## तरीका 2: public site पर

1. [WebMCP trial page](https://developer.chrome.com/origintrials/#/register_trial/4163014905550602241) खोलिए और Google account से sign in कीजिए।
2. **Register** दबाइए और अपनी site का address डालिए, जैसे `https://shop.example.com`। यह आपकी site से बिल्कुल मेल खाना चाहिए।
3. Token copy कीजिए।
4. इसे WebMCP इस्तेमाल करने वाले हर page में जोड़िए, नीचे के दो में से किसी एक तरीके से।

HTML के `<head>` में:

```html
<meta http-equiv="origin-trial" content="YOUR_TOKEN">
```

या HTTP response header के रूप में:

```text
Origin-Trial: YOUR_TOKEN
```

Next.js में यह header `next.config.ts` में जाता है:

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

Token कोई secret नहीं है। हर visitor उसे देख सकता है, और वह सिर्फ़ आपके address पर काम करता है।

## जाँचिए कि यह चालू है

अपना page खोलिए, DevTools console खोलिए और यह चलाइए:

```js
"modelContext" in document
```

`true` का मतलब है कि WebMCP चालू है। अगर `false` आए, तो DevTools में **Application** खोलिए और page के origin trial का status देखिए।

## जानने लायक बातें

- **Tokens expire होते हैं।** एक token करीब छह हफ़्ते चलता है। Renew करने का समय आने पर Chrome email भेजता है।
- **Trials में इस्तेमाल की एक सीमा होती है।** अगर पूरे Chrome में किसी trial feature का इस्तेमाल बहुत ज़्यादा page loads पर होने लगे, तो Chrome उसे कुछ समय के लिए बंद कर देता है।
- **Trials ख़त्म होते हैं।** उस दिन भी आपकी site को इस feature के बिना काम करना चाहिए।
- **Microsoft Edge का अपना अलग trial है।** Chrome का token वहाँ काम नहीं करता।
