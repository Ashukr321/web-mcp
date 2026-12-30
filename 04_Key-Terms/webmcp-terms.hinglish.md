# WebMCP Terms

Woh words jo tab use hote hain jab web page browser mein chal rahe agent ko tools deta hai.

## API

| Term | Matlab |
|---|---|
| **WebMCP** | Ek proposed browser API, jisse page AI agents ko tools de sakta hai |
| **`document.modelContext`** | Woh object jismein Chrome ke trial mein yeh API milti hai |
| **`registerTool()`** | Page mein ek tool jodta hai |
| **`getTools()`** | Page ke tools ki list deta hai |
| **`executeTool()`** | Ek tool chalata hai |
| **`execute`** | Tool ke andar ka function jo asli kaam karta hai |
| **Imperative API** | JavaScript se tools jodna |
| **Declarative API** | Form par HTML attributes lagakar tools jodna |
| **`toolname`** | Woh attribute jo form tool ko naam deta hai. Saath mein `tooldescription` bhi chahiye. |
| **`toolautosubmit`** | Agent ko user ke bina form submit karne deta hai |
| **`agentInvoked`** | Agent ke shuru kiye hue submit event par `true` hota hai |
| **`AbortController`** | Ek standard browser object. Yahan tool remove karne ke liye use hota hai. |

## Trial

| Term | Matlab |
|---|---|
| **Origin** | Site ka scheme, host aur port, jaise `https://shop.example.com` |
| **Origin trial** | Ek test period, jismein registered sites naya browser feature use kar sakti hain |
| **Trial token** | Woh text jo aapke origin ke liye trial on karta hai |
| **Chrome flag** | Ek setting jo feature ko sirf aapke browser mein on karti hai |
| **Milestone** | Chrome ka version number, jaise 149 |
| **Intent to Ship** | Kisi feature ko sabke liye release karne ki Chrome team ki public request |
| **W3C Community Group** | Ek open group jo shuruaati drafts likhta hai. Iske drafts W3C standards nahi hote. |
| **Progressive enhancement** | Page sabke liye kaam karta hai, aur naye features ek extra hote hain |
| **Feature detection** | API use karne se pehle check karna ki woh maujood hai |

## Safety

| Term | Matlab |
|---|---|
| **Prompt injection** | Content mein chhupe instructions jo AI ko control karne ki koshish karte hain |
| **Tool poisoning** | Tool ke description ke andar nuksaan pahunchane wale instructions |
| **Secure context** | `https://` ya `localhost` par khula page |
| **Permissions Policy** | Kaun se pages aur iframes koi browser feature use kar sakte hain, iske rules |
| **`readOnlyHint`** | Batata hai ki tool kuch nahi badalta |
| **`untrustedContentHint`** | Batata hai ki result mein bahar ka text hai |
| **`consequentialHint`** | Batata hai ki action important hai ya use undo karna mushkil hai |
| **Actuation** | Jab agent insaan ki tarah click aur type karke page use karta hai |
