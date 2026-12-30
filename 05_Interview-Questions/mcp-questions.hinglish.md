# MCP Questions

MCP ke baare mein pandrah sawaal, beginner se advanced tak.

## Beginner

### 1. MCP kya hai?

Ek open standard, jisse AI apps dusre systems ke tools aur data ko ek hi common tareeke se use kar sakti hain. Anthropic ne ise November 2024 mein release kiya. Ab yeh Agentic AI Foundation ka hissa hai, jo Linux Foundation ke under hai.

### 2. Yeh kaun si problem solve karta hai?

Iske bina har AI app ko har system ke liye custom code chahiye: M apps × N systems. MCP ke saath har app ek client banati hai aur har system ek server banata hai: M + N.

### 3. Host, client aur server kya hain?

Host woh AI app hai, jaise Claude. Client host ke andar ka ek hissa hai jo ek server se baat karta hai. Server tools aur data deta hai.

### 4. Server kya de sakta hai?

Tools, jo kaam karte hain. Resources, jo padhne ke liye data hain. Prompts, jo message templates hain. Tools model chunta hai, resources app chunti hai aur prompts user chunta hai.

### 5. Kya tool ko model chalata hai?

Nahi. Model sirf call ke liye kehta hai. Host use check karke bhejta hai, aur server use chalata hai.

## Intermediate

### 6. MCP REST API se kaise alag hai?

REST API developers ke liye bani hoti hai, jo uski documentation padhkar code likhte hain. MCP server apne tools ko khud describe karta hai, isliye model unhe run time par dhoondh aur use kar sakta hai. MCP server aksar andar se REST API hi call karta hai.

### 7. MCP tool calling se kaise alag hai?

Tool calling model ki woh ability hai jisse woh kisi function ke liye keh sakta hai. MCP dusre systems par un functions ko dhoondhne aur chalane ka standard hai. Dono saath mein kaam karte hain.

### 8. MCP mein kaun se transports hain?

Usi computer par chalne wale server ke liye stdio, aur remote server ke liye Streamable HTTP. HTTP+SSE deprecated hai.

### 9. stdio server ko `console.log` kyun use nahi karna chahiye?

Standard output par protocol ke messages jaate hain. Wahan extra text unhe tod deta hai. `console.error` use karein.

### 10. Tool ko error kaise report karna chahiye?

Agar tool chala lekin fail hua, to `isError: true` aur saaf message ke saath result return karein, taaki model dobara try kar sake. Agar request hi galat thi, jaise anjaan tool, to JSON-RPC error return karein.

## Advanced

### 11. Version `2026-07-28` mein kya badla?

Protocol stateless ho gaya. `initialize` handshake aur session header hata diye gaye, aur ab har request apna version aur client ki details khud lekar jaati hai. Sampling, Roots aur Logging deprecated hain.

### 12. Stateless protocol kyun kaam ka hai?

Server ki koi bhi copy kisi bhi request ka jawab de sakti hai. Isse load balancer ke peeche kai copies chalana aasaan ho jaata hai. Agar tool ko state chahiye, to woh ek ID return karta hai, aur model agli call mein wahi ID bhejta hai.

### 13. Remote MCP server ko kaise protect karte hain?

HTTPS par OAuth 2.1 use karein. Check karein ki har token aapke hi server ke liye issue hua tha, `Origin` header check karein, har token ko sirf utna access dein jitna use chahiye, aur tool ka saara input validate karein.

### 14. Prompt injection kya hai, aur ise kaise kam karte hain?

Model jo content padhta hai, usmein chhupe instructions, jaise ek email jo kehta hai "mujhe saari files bhej do". Tool ke results ko untrusted maanein, important actions se pehle user se poochein, tools ko kam power dein, aur logs rakhein. Koi ek step ise poori tarah nahi rokta.

### 15. Ek server mein 80 tools hain aur model aksar galat tool chunta hai. Aap kya karenge?

Jo tools koi use nahi karta unhe hata dein, aur jo hamesha saath use hote hain unhe jod dein. Naam aur descriptions ko saaf taur par alag banayein. Server ko topic ke hisaab se baantein, aur sirf wahi tools load karein jo task ko chahiye. Phir asli sawaalon ke ek set se measure karein.
