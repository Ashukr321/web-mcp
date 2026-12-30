# Fayde aur Limits

WebMCP aapki site par agents ko zyada fast aur reliable banata hai, lekin yeh sirf khule page mein kaam karta hai aur abhi trial mein hai.

## Fayde

- **Zyada reliable.** Agent typed input ke saath ek naam wala function call karta hai. Woh andaza nahi lagata ki "Buy" button kaun sa hai.
- **Kam steps.** Ek call kai clicks aur screenshots ki jagah le sakti hai, isliye time aur tokens dono kam lagte hain.
- **Aapka code dobara kaam aata hai.** Tool wahi function call kar sakta hai jo aapka button pehle se call karta hai. Ho sakta hai aapko naye backend ki zaroorat na pade.
- **Login dobara kaam aata hai.** User pehle se signed in hai, isliye koi extra API key nahi banani padti.
- **Control user ke paas rehta hai.** Use page badalta hua dikhta hai aur woh kabhi bhi khud control le sakta hai.
- **Dheere dheere jodna aasaan hai.** Ek form se shuru karein. Jinke paas WebMCP nahi hai, unhe koi fark nahi dikhta.

## Yeh sabse zyada kahan kaam aata hai

| Site | Kaam ke tools |
|---|---|
| Shop | `search_products`, `add_to_cart` |
| Travel | `search_flights`, `set_filters` |
| Support | `create_ticket`, jismein sahi details bhari hon |
| Dashboard | `set_date_range`, `export_report` |

## Limits

- **Ise khula page chahiye.** Yeh user aur agent ke saath milkar kaam karne ke liye bana hai, background jobs ke liye nahi. Unke liye MCP use karein.
- **Agents ise bahar se nahi dhoondh sakte.** Page par kaun se tools hain, yeh jaanne ke liye agent ko us page par jaana padta hai.
- **Yeh trial mein hai.** Naam badal chuke hain aur phir badlenge.
- **Kam browsers ise support karte hain.** Chrome team ke December 2026 ke plan mein Firefox ki position positive aur Safari ki opposed likhi hai.
- **Complex pages par mehnat lagti hai.** Ho sakta hai aapko apna code saaf karna pade, taaki tools aur buttons same functions use karein.

## Ise kab use na karein

- Aisa page jo sirf text dikhata hai. Agent use pehle se hi padh sakta hai.
- Aisa action jo aap kisi script ko nahi karne denge, jaise ek hi step mein account delete karna.
