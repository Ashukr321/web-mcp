# WebMCP Questions

WebMCP ke baare mein pandrah sawaal, beginner se design tasks tak.

## Beginner

### 1. WebMCP kya hai?

Ek proposed browser API, jisse web page AI agent ko tools de sakta hai. Agent idhar-udhar click karne ki jagah page ke functions call karta hai.

### 2. Hamein iski zaroorat kyun hai?

Screenshots aur clicks use karne wale agents slow hote hain aur aasaani se toot jaate hain. Tool ka ek naam, saaf input aur saaf result hota hai, isliye agent andaza nahi lagata.

### 3. Yeh MCP se kaise alag hai?

MCP ke tools server par chalte hain aur kabhi bhi kaam karte hain. WebMCP ke tools khule page mein chalte hain aur user ka login use karte hain. MCP release ho chuka hai, aur WebMCP trial mein hai.

### 4. Kya WebMCP, MCP ko replace karta hai?

Nahi. Bina browser wale kaam ke liye MCP use karein, aur user ke khule hue page par kaam ke liye WebMCP. Ek product mein dono ho sakte hain.

### 5. Kya ise aaj production mein use kiya ja sakta hai?

Sirf ek extra ki tarah. 30 December 2026 ko yeh Chrome mein ek origin trial hai. Check karein ki API maujood hai, aur normal page ko sabke liye chalta hua rakhein.

## Intermediate

### 6. Tool jodne ke do tareeke kaun se hain?

Imperative API JavaScript use karti hai: `document.modelContext.registerTool()`. Declarative API HTML use karti hai: form par `toolname` aur `tooldescription`.

### 7. Origin trial kya hota hai?

Naye browser feature ka ek test period. Aap apni site ka origin register karte hain aur aapko ek token milta hai. Phir feature aapke visitors ke liye kaam karta hai, jab tak token ya trial khatam na ho jaaye.

### 8. Flag aur token mein kya fark hai?

Flag WebMCP ko aapke apne browser mein on karta hai. Token ise un sabke liye on karta hai jo Chrome ke supported version mein aapki site par aate hain.

### 9. Tool ko kaise remove karte hain?

`registerTool()` ko `AbortController` ka signal pass karein aur `abort()` call karein. React mein yeh effect ke cleanup mein karein.

### 10. `toolautosubmit` kya karta hai?

Yeh agent ko user ke button dabaye bina form submit karne deta hai. Ise search jaise safe actions ke liye use karein, payments ke liye nahi.

## Advanced

### 11. Tool mein `inputSchema` hai. Kya aap phir bhi input check karenge?

Haan. Schema agent ko guide karta hai, lekin page ko protect nahi karta. `execute` function mein check karein, aur server par dobara check karein.

### 12. Ek page user reviews dikhata hai. Ismein risk kya hai?

Review mein agent ke liye chhupe instructions ho sakte hain. `untrustedContentHint` set karein, aur aise har action se pehle user se poochein jismein paise lagte hon ya jo undo na ho sake.

### 13. Jo API badalti rehti hai, use kaise handle karte hain?

WebMCP ka saara code ek chhoti file mein rakhein jo aapke normal functions call karti ho. Feature detection use karein. Jab koi naam badle, to aapko ek hi file update karni hogi.

## Design tasks

### 14. Flight booking site ke liye WebMCP tools design karein.

- `search_flights`: kahan se, kahan tak, date. Read only.
- `set_filters`: price, stops, airline. Sirf view badalta hai.
- `select_flight`: search result se ek flight ID leta hai.
- **Payment koi tool nahi hai.** Agent user ko payment page tak le jaata hai, aur payment user karta hai.

Batayein ki aisa kyun: chhote tools ko chunna aasaan hota hai, aur paise ka control user ke paas rehta hai.

### 15. Aapko kaise pata chalega ki aapke tools achhe se kaam karte hain?

20 se 50 asli requests likhein, jaise "Delhi ke liye subah ki flight dhoondho". Har ek ke liye check karein ki agent sahi tool chunta hai, sahi input bhejta hai aur task poora karta hai. Naam ya description mein har badlaav ke baad inhe dobara chalayein.
