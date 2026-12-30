# MCP vs WebMCP

Dono AI ko tools use karne dete hain. MCP ke tools server par rehte hain. WebMCP ke tools browser mein khule web page mein rehte hain.

![MCP server par chalta hai aur WebMCP browser tab mein chalta hai](../resources/image.png)

Is picture ka code ek simplified sketch hai aur purana naam `navigator.modelContext` use karta hai. Asli page mein `document.modelContext` use karein aur har tool ke liye `registerTool` ek baar call karein.

## Aamne-saamne

| | MCP | WebMCP |
|---|---|---|
| Tools kahan chalte hain | Server par ya local process mein | Page ke JavaScript mein |
| Kab kaam karte hain | Jab bhi server chal raha ho | Sirf jab tak page khula hai |
| Inhe kaun call kar sakta hai | MCP client wali koi bhi app | Browser mein chal raha agent |
| Login | Server ko apna login chahiye, aksar OAuth | User ka current session use karta hai |
| Kya deta hai | Tools, resources aur prompts | Sirf tools |
| Message format | JSON-RPC 2.0 | Ek browser API, JSON-RPC likhna nahi padta |
| Status | Released aur bahut jagah use hota hai | Draft, trial mein |

WebMCP, MCP ka replacement nahi hai, aur yeh browser ke andar chalne wala MCP server bhi nahi hai. Yeh tools ka idea leta hai aur use web pages ko deta hai.

## Mujhe kaun sa chunna chahiye?

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/choose-mcp.dark.svg">
  <img alt="MCP, WebMCP ya dono chunne ka decision flow" src="../diagrams/svg/choose-mcp.light.svg">
</picture>

<details>
<summary>Text version</summary>

```text
1. Kya ise bina kisi khule page ke kaam karna hai?
   - nahi: WebMCP use karein
   - haan: 2 par jaayein
2. Kya users aapki website par bhi actions karte hain?
   - nahi: MCP use karein
   - haan: dono use karein
```

</details>

## Examples

- **MCP:** database se har raat banne wali report. Koi browser khula nahi hai.
- **WebMCP:** user jo page dekh raha hai, usi par flights filter karne mein uski madad karna.
- **Dono:** ek shop, jismein kisi bhi chat app se order status dekhne ke liye MCP server hai, aur uski website par cart bharne ke liye WebMCP tools hain.
