# WebMCP Kya Hai?

WebMCP ek proposed browser API hai, jisse koi website AI agent ko tools de sakti hai. Agent yeh andaza nahi lagata ki kahan click karna hai, balki page ke apne functions call karta hai.

## Yeh kaun si problem solve karta hai

Aaj AI agent website ko waise hi use karta hai jaise koi insaan karta hai. Woh screenshot leta hai ya HTML padhta hai, andaza lagata hai ki kaun sa button dabana hai, click karta hai, aur phir se dekhta hai. Yeh slow hai, bahut saare tokens leta hai, aur design badalte hi toot jaata hai.

WebMCP ke saath page kehta hai: "Mere paas `add_to_cart` naam ka ek tool hai. Ise ek product aur ek quantity chahiye." Agent use ek baar call karta hai aur use saaf jawab mil jaata hai.

| | WebMCP ke bina | WebMCP ke saath |
|---|---|---|
| Agent actions kaise dhoondhta hai | Pixels aur HTML se andaza lagata hai | Tools ki list padhta hai |
| Cart mein item jodna | Kai clicks aur screenshots | Ek call |
| Redesign ke baad | Toot sakta hai | Tool same rahe to chalta rehta hai |

## Tool jodne ke do tareeke

- **JavaScript (imperative API):** `document.modelContext.registerTool()` se ek function register karein. Dekhein: [JavaScript Tools](../03_Trial-and-Setup/javascript-tools.md).
- **HTML (declarative API):** jo form aapke paas pehle se hai, usmein attributes jodein. Dekhein: [Form Tools](../03_Trial-and-Setup/form-tools.md).

## Kya yeh ready hai?

Abhi nahi. 30 December 2026 tak WebMCP ek W3C Community Group ka draft hai aur Chrome mein ek origin trial hai. Yeh official web standard nahi hai, aur iske naam abhi bhi badal rahe hain. Ise ek extra ki tarah use karein, apni site par kuch karne ke iklaute tareeke ki tarah kabhi nahi.

## Is section mein

| Topic | Aap kya seekhenge |
|---|---|
| [WebMCP Kaise Kaam Karta Hai](how-webmcp-works.md) | Page load se tool ke result tak ka raasta |
| [MCP vs WebMCP](mcp-vs-webmcp.md) | Dono ke fark, aur kaun sa chunein |
| [Fayde aur Limits](benefits-and-limits.md) | Aapko kya milta hai aur yeh kya nahi kar sakta |
| [Security](security.md) | Prompt injection, permission aur safe tools |

Source: [Chrome docs mein WebMCP](https://developer.chrome.com/docs/ai/webmcp) aur [WebMCP draft](https://webmachinelearning.github.io/webmcp/).
