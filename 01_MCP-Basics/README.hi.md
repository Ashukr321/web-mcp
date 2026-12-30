# MCP क्या है?

MCP (Model Context Protocol) एक open standard है। इसकी मदद से कोई AI app दूसरे systems के tools और data को एक ही तरीके से इस्तेमाल कर सकता है।

USB-C port के बारे में सोचिए। उसके आने से पहले हर device को अपनी अलग cable चाहिए होती थी। MCP यही काम AI के लिए करता है: अपने system के लिए एक MCP server बनाइए, और MCP को support करने वाला कोई भी app उसे इस्तेमाल कर सकता है।

## इसकी ज़रूरत क्यों है

AI model सिर्फ़ अपना training data और आपका दिया हुआ text जानता है। वह अपने आप आपका database नहीं पढ़ सकता, pull request नहीं खोल सकता और आज के orders नहीं देख सकता।

Standard न हो, तो हर AI app को हर system के लिए अलग code लिखना पड़ता है। 4 apps और 5 systems हों, तो 4 × 5 = 20 integrations बनते हैं। MCP के साथ हर app एक client जोड़ता है और हर system एक server: 4 + 5 = 9 हिस्से।

## इससे आप क्या बना सकते हैं

- ऐसा assistant जो आपकी company के documents में खोजता है
- ऐसा coding tool जो GitHub issues पढ़ता है और pull requests खोलता है
- ऐसा support bot जो जवाब देने से पहले order देख लेता है

## छोटा सा इतिहास

| तारीख | क्या हुआ |
|---|---|
| नवंबर 2024 | Anthropic ने MCP को open source के रूप में release किया |
| दिसंबर 2025 | Anthropic ने MCP को Agentic AI Foundation को सौंप दिया, जो Linux Foundation का हिस्सा है |
| जुलाई 2026 | Version `2026-07-28` ने protocol को stateless बनाया और शुरुआती handshake हटा दिया |

ये notes version `2026-07-28` पर आधारित हैं। कई पुराने tutorials में अब भी पहले के versions वाला `initialize` handshake दिखता है।

## इस section में

| विषय | आप क्या सीखेंगे |
|---|---|
| [MCP Server क्या होता है?](what-is-an-mcp-server.md) | Server क्या करता है, local और remote |
| [MCP कैसे काम करता है](how-mcp-works.md) | Host, client, server, और एक tool call का पूरा रास्ता |
| [MCP Architecture](mcp-architecture.md) | Host, clients, servers और दो layers |
| [Tools, Resources और Prompts](tools-resources-prompts.md) | वे तीन चीज़ें जो एक server दे सकता है |
| [MCP Server बनाइए](build-an-mcp-server.md) | JavaScript में एक छोटा, चलता हुआ server |

स्रोत: [MCP specification](https://modelcontextprotocol.io/specification/latest) और [MCP blog](https://blog.modelcontextprotocol.io/)।
