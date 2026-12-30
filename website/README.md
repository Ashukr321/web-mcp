# Docs website

A Next.js site that builds pages from the numbered note folders in the repo root.

```bash
npm install
```

```bash
npm run dev
```

- **Add a topic:** add a `.md` file to a folder such as `02_WebMCP/`. A new `06_Name/` folder becomes a category.
- **Translate a topic:** add `name.hi.md` (Hindi) and `name.hinglish.md` (Hinglish) next to `name.md`. Keep code blocks, links and images the same: the tests compare them. Button and menu text is in `src/lib/i18n.ts`.
- **Demo:** `03_Trial-and-Setup/demo.html` is embedded on the Trial and Setup page. An `.html` file next to a `README.md` always is.
- **Checks:** `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build`.
- **Vercel:** set Root Directory to `website`, keep "Include files outside the root directory" on, and set `NEXT_PUBLIC_APP_URL`.
- **Docker:** run `docker compose up --build` in this folder.
- **Diagrams:** edit `diagrams/src/*.txt` (`*.circle.txt` for circles, `*.json` for architecture), then run `ARCHIFY_DIR=<clone>/archify node diagrams/build.mjs` from the repo root. Rebuild after adding a category, so that the mind map includes it.
