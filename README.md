# routin — Vite + React basic routing

Setup commands (run in project root):

```bash
cd routin
npm install
# ensure react-router-dom is installed (explicit command per requirement)
npm install react-router-dom

# start dev server
npm run dev
```

Files added:
- [src/RouterComp.jsx](src/RouterComp.jsx) — main router + nav
- [src/pages.jsx](src/pages.jsx) — `First`, `Home`, `About` components
- [src/main.jsx](src/main.jsx) — app entry
- [index.html](index.html)
- [package.json](package.json)
- [vite.config.js](vite.config.js)

Routing implemented:
- `/` → `First`
- `/home` → `Home`
- `/about` → `About`
