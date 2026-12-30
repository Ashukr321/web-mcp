# MCP Kya Hai?

MCP (Model Context Protocol) ek open standard hai, jisse koi AI app dusre systems ke tools aur data ko ek hi common tareeke se use kar sakti hai.

USB-C port ke baare mein sochein. Usse pehle har device ko apni alag cable chahiye hoti thi. MCP AI ke liye wahi kaam karta hai: apne system ke liye ek MCP server banayein, aur MCP support karne wali koi bhi app us server ko use kar sakti hai.

## Iski zaroorat kyun hai

AI model sirf apna training data aur aapka diya hua text jaanta hai. Woh khud se aapka database nahi padh sakta, pull request nahi khol sakta aur aaj ke orders check nahi kar sakta.

Standard ke bina, har AI app ko har system ke liye custom code chahiye. 4 apps aur 5 systems hon, to 4 × 5 = 20 integrations bante hain. MCP ke saath har app ek client jodti hai aur har system ek server jodta hai: 4 + 5 = 9 pieces.

## Isse aap kya bana sakte hain

- Ek assistant jo aapki company ke documents mein search karta hai
- Ek coding tool jo GitHub issues padhta hai aur pull requests kholta hai
- Ek support bot jo jawab dene se pehle order dekh leta hai

## Chhoti si history

| Date | Kya hua |
|---|---|
| November 2024 | Anthropic ne MCP ko open source ke roop mein release kiya |
| December 2025 | Anthropic ne MCP ko Agentic AI Foundation ko donate kiya, jo Linux Foundation ka hissa hai |
| July 2026 | Version `2026-07-28` ne protocol ko stateless banaya aur shuruaati handshake hata diya |

Yeh notes version `2026-07-28` use karte hain. Kai purane tutorials mein ab bhi pehle ke versions wala `initialize` handshake dikhta hai.

## Is section mein

| Topic | Aap kya seekhenge |
|---|---|
| [MCP Server Kya Hota Hai?](what-is-an-mcp-server.md) | Server kya karta hai, local aur remote |
| [MCP Kaise Kaam Karta Hai](how-mcp-works.md) | Host, client, server, aur ek tool call ka poora raasta |
| [MCP Architecture](mcp-architecture.md) | Host, clients, servers aur do layers |
| [Tools, Resources aur Prompts](tools-resources-prompts.md) | Woh teen cheezein jo ek server de sakta hai |
| [MCP Server Banayein](build-an-mcp-server.md) | JavaScript mein ek chhota, chalta hua server |

Source: [MCP specification](https://modelcontextprotocol.io/specification/latest) aur [MCP blog](https://blog.modelcontextprotocol.io/).
