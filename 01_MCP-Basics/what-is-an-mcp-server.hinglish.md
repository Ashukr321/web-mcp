# MCP Server Kya Hota Hai?

MCP server ek program hai jo AI apps ko standard MCP format mein tools aur data deta hai. Yeh AI app aur kisi asli system, jaise database ya GitHub, ke beech mein rehta hai.

Ise restaurant ke waiter ki tarah samjhein. Aap khud kitchen mein nahi jaate. Aap menu padhte hain, order dete hain, aur waiter khana laata hai. Yahan AI app customer hai, tools ki list menu hai, aur aapka system kitchen hai.

## Yeh kya karta hai

1. **Apna menu dikhata hai.** App tools ki list maangta hai, aur server unke naam, descriptions aur inputs bhejta hai.
2. **Order leta hai.** App kuch input ke saath ek tool call karta hai.
3. **Kaam karta hai.** Server input check karta hai aur asli system se baat karta hai.
4. **Result lautata hai.** Server jawab bhejta hai, ya saaf error batata hai.

## Example

User poochta hai: "Mere kaun se GitHub issues abhi open hain?" GitHub server ke paas issues ki list dene wala ek tool hai. AI app use call karta hai, server GitHub ki API se poochta hai, aur model us result se jawab likhta hai.

## Yeh hamesha door ki machine nahi hoti

"Server" shabd se log confuse ho jaate hain. MCP server aapke apne laptop par chalne wala ek chhota program bhi ho sakta hai.

| | Local server | Remote server |
|---|---|---|
| Kahan chalta hai | Aapke computer par | Internet par |
| Transport | stdio | Streamable HTTP |
| Kaun use karta hai | Aam taur par ek app | Aam taur par bahut se log |
| Access | Aapke computer ki files aur settings | Login, aksar OAuth se |
| Example | Filesystem server | Sentry server |

## MCP server ya normal API?

| | Normal API | MCP server |
|---|---|---|
| Kiske liye bana hai | Developers ke liye | AI apps ke liye |
| Ise kaise samjha jaata hai | Insaan documentation padhta hai | App tools ki list maangta hai |
| Format | Har API ka alag | Har server ka ek jaisa |

MCP server aapki API ki jagah nahi leta. Woh aam taur par andar se aapki API ko hi call karta hai.

## Common MCP servers

- **Filesystem:** jin folders ki aap permission dein, unki files padhta aur badalta hai
- **GitHub:** repositories, issues aur pull requests par kaam karta hai
- **Playwright:** browser chalata hai

Links ke liye [GitHub Repositories](../06_References/github-repositories.md) dekhein.

## Install karne se pehle

- Local server ek program hai jo aapke user ke rights ke saath chalta hai. Ise sirf bharosemand jagah se install karein.
- Ise utna hi access dein jitna zaroori ho, jaise ek folder ya read-only token.
- Call approve karne se pehle padhein ki tool kya karega.

## Key points

- MCP server ek system ko kisi bhi MCP app se jodta hai.
- Yeh aapke computer par ya internet par chal sakta hai.
- Yeh tools, resources aur prompts deta hai. Model maangta hai, aur kaam server karta hai.
