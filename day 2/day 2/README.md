# Zara Admin Dashboard (sample)

React 18 + Vite SPA with Tailwind CSS 3, flexbox layouts, and shadcn/ui setup (JS/JSX).

## Run (Antigravity or any terminal)
1. Unzip, then File > Open Folder > `zara-admin`
2. Open the terminal and run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:5173

## What is inside
- SPA: one `index.html`, client-side routing with `react-router-dom` (`/`, `/orders`, `/products`)
- Tailwind: `tailwind.config.js`, `src/index.css` (shadcn CSS variables, square Zara-style corners)
- shadcn/ui: `components.json`, `src/lib/utils.js` (`cn`), `src/components/ui/*` (button, card, badge, input)
- Add more components later: `npx shadcn@latest add table dialog`
- XSS: JSX escapes every `{value}`. Orders contain `<script>` and `<img onerror>` notes that render as plain text. The code never uses `dangerouslySetInnerHTML`; keep it that way.
