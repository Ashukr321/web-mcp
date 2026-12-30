# MCP Server क्या होता है?

MCP server एक program है जो AI apps को standard MCP format में tools और data देता है। यह AI app और किसी असली system, जैसे database या GitHub, के बीच में रहता है।

इसे restaurant के waiter की तरह समझिए। आप खुद kitchen में नहीं जाते। आप menu पढ़ते हैं, order देते हैं, और waiter खाना लाता है। यहाँ AI app ग्राहक है, tools की list menu है, और आपका system kitchen है।

## यह क्या करता है

1. **अपना menu दिखाता है।** App tools की list माँगता है, और server उनके नाम, descriptions और inputs भेजता है।
2. **Order लेता है।** App कुछ input के साथ एक tool call करता है।
3. **काम करता है।** Server input जाँचता है और असली system से बात करता है।
4. **नतीजा लौटाता है।** Server जवाब भेजता है, या साफ़ error बताता है।

## उदाहरण

User पूछता है: "मेरे कौन से GitHub issues अभी खुले हैं?" GitHub server के पास issues की list देने वाला एक tool है। AI app उसे call करता है, server GitHub की API से पूछता है, और model उस नतीजे से जवाब लिखता है।

## यह हमेशा दूर की machine नहीं होती

"Server" शब्द से लोग उलझ जाते हैं। MCP server आपके अपने laptop पर चलने वाला एक छोटा program भी हो सकता है।

| | Local server | Remote server |
|---|---|---|
| कहाँ चलता है | आपके computer पर | Internet पर |
| Transport | stdio | Streamable HTTP |
| कौन इस्तेमाल करता है | आमतौर पर एक app | आमतौर पर बहुत से लोग |
| Access | आपके computer की files और settings | Login, अक्सर OAuth से |
| उदाहरण | Filesystem server | Sentry server |

## MCP server या सामान्य API?

| | सामान्य API | MCP server |
|---|---|---|
| किसके लिए बना है | Developers के लिए | AI apps के लिए |
| इसे कैसे समझा जाता है | इंसान documentation पढ़ता है | App tools की list माँगता है |
| Format | हर API का अलग | हर server का एक जैसा |

MCP server आपकी API की जगह नहीं लेता। वह आमतौर पर अंदर से आपकी API को ही call करता है।

## आम MCP servers

- **Filesystem:** जिन folders की आप इजाज़त दें, उनकी files पढ़ता और बदलता है
- **GitHub:** repositories, issues और pull requests पर काम करता है
- **Playwright:** browser चलाता है

Links के लिए [GitHub Repositories](../06_References/github-repositories.md) देखिए।

## Install करने से पहले

- Local server एक program है जो आपके user के अधिकारों के साथ चलता है। इसे सिर्फ़ भरोसेमंद जगह से install कीजिए।
- इसे उतना ही access दीजिए जितना ज़रूरी हो, जैसे एक folder या read-only token।
- Call को मंज़ूरी देने से पहले पढ़िए कि tool क्या करेगा।

## मुख्य बातें

- MCP server एक system को किसी भी MCP app से जोड़ता है।
- यह आपके computer पर या internet पर चल सकता है।
- यह tools, resources और prompts देता है। Model माँगता है, और काम server करता है।
