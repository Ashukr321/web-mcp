# WebMCP Kaise Kaam Karta Hai

Page apne tools browser ke paas register karta hai. Browser mein chal raha AI agent yeh list padhta hai aur jin tools ki zaroorat ho unhe call karta hai.

## Kaun kya karta hai

| Hissa | Kaam |
|---|---|
| **Page** | Tools register karta hai aur unhe apne JavaScript mein chalata hai |
| **Browser** | Tools ki list rakhta hai aur agent aur page ke beech calls pahunchata hai |
| **Agent** | Tools padhta hai, ek chunta hai aur input bhejta hai. Yeh browser ka hissa ya ek extension ho sakta hai. |
| **User** | Signed in hota hai, page dekhta hai aur actions approve karta hai |

## Page load se result tak

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/webmcp-call.dark.svg">
  <img alt="Browser mein WebMCP tool call ka flow" src="../diagrams/svg/webmcp-call.light.svg">
</picture>

<details>
<summary>Text version</summary>

```text
1. User page kholta hai
2. Page apne tools register karta hai
3. Agent tools ki list padhta hai
4. User approve karta hai?
   - haan: page tool chalata hai
   - nahi: call cancel ho jaati hai
5. Page update hota hai aur result return karta hai
```

</details>

## Ismein alag kya hai

- **Yeh user ka session use karta hai.** Tool khule page ke andar chalta hai, isliye uske paas wahi login aur wahi permissions hoti hain jo user ke paas hain.
- **User ise dekh sakta hai.** Jab tool cart mein item jodta hai, to screen par dikh raha cart badal jaata hai.
- **Yeh page ke saath khatam ho jaata hai.** Tab band karein aur tools gayab.

## Naam badal raha hai

2026 mein is API ke teen naam rahe hain, isliye ho sakta hai purane examples na chalein:

| Naam | 30 December 2026 ko status |
|---|---|
| `navigator.modelContext` | Pehla naam. Hata diya gaya: Chrome 159 mein yeh nahi hai. |
| `document.modelContext` | Aaj Chrome ke trial mein kaam karta hai. Yeh notes ise hi use karte hain. |
| `window.toolManager` | Sabse naye draft mein hai. Chrome 159 mein abhi nahi hai. |

API use karne se pehle hamesha check karein ki woh maujood hai:

```js
if ("modelContext" in document) {
  // register your tools here
}
```

Phir jinke paas WebMCP nahi hai, unhe normal page dikhta hai, bina kisi error ke.
