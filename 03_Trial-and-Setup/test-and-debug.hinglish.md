# Test aur Debug

Chrome DevTools page ke tools dikhata hai aur aapko unhe khud chalane deta hai, isliye aap AI agent ke bina bhi test kar sakte hain.

## DevTools mein

1. Apna page kholein aur `F12` dabayein.
2. **Application** tab kholein aur sidebar mein **WebMCP** chunein.
3. **Available Tools** mein har tool apne description ke saath dikhta hai.
4. Ek tool chunein, input daalein aur **Run tool** dabayein.
5. **Invoked Tools** mein har call apne status, input aur output ke saath dikhti hai.

## Extension ke saath

- **Model Context Tool Inspector** page ke tools ki list dikhata hai aur unhe call karta hai.
- Chrome team ka **Example Agentic Chrome Extension** tools ko ek asli model se connect karta hai, taaki aap dekh sakein ki model sahi tool chunta hai ya nahi. Iske liye aapki apni API key chahiye.

## Automated test mein

Chrome start karte waqt experimental features on karein, phir page mein `getTools()` aur `executeTool()` use karein. Humne Chrome 159 ke saath yeh switch use kiya (`google-chrome` Linux ka command hai, isliye Windows ya macOS par Chrome ka apna path dein):

```bash
google-chrome --enable-experimental-web-platform-features
```

## Kya test karein

- Sahi tools sahi page par dikhte hain, aur jab hatna chahiye tab hat jaate hain.
- Galat input par kaam ka message milta hai aur kuch nahi badalta.
- Screen par dikh raha page tool ke result se match karta hai.
- WebMCP off hone par bhi site kaam karti hai.
- Model ek normal sentence ke liye sahi tool chunta hai, jaise "do green tea add karo".

## Aam problems theek karein

| Problem | Kya check karein |
|---|---|
| `document.modelContext` nahi mil raha | Kya flag on hai, aur kya aapne relaunch kiya? Public site par, kya token valid hai aur isi exact address ke liye hai? |
| Aapke computer par chalta hai lekin live site par nahi | Flag sirf aapka browser badalta hai. Live site ko token chahiye. |
| `navigator.modelContext` nahi mil raha | Yeh purana naam hai. `document.modelContext` use karein. |
| Page secure nahi hai | WebMCP ko `https://` chahiye. Local kaam ke liye `http://localhost` theek hai. |
| `<iframe>` mein tools nahi dikh rahe | Dusri site ke page ke liye iframe par `allow="tools"` chahiye |
| Agent galat tool chunta hai | Naam aur descriptions ko ek dusre se zyada alag banayein |
