# AGENTS.md & GEMINI.md — GRL Barber Redesign Demo

- **Project:** Redesigned static React + Vite + TypeScript + Tailwind portfolio/demo for `grlbarber.ro` (Dragoș Gîrlea, Iași).
- **Live Demo URL:** `http://132.226.201.117/demo/grlbarber/` (served statically via Nginx `alias` from `dist/`).
- **Portability:** `vite.config.ts` uses `base: './'`, so `dist/` works both under `/demo/grlbarber/` and on any shared hosting cPanel root (`grlbarber.ro`) without rebuilding.
- **Commands:**
  - `npm run typecheck`
  - `npm run build`
- **Design System:** See `DESIGN.md` (Atelier Clasic & Editorial Masculin — Obsidian Walnut `#151412`, Warm Linen `#F6F3EC`, Antique Brass `#B88A44`, Fraunces + Plus Jakarta Sans self-hosted).
