# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Frontend (in `frontend/`)
```bash
yarn start        # Dev server (http://localhost:3000)
yarn build        # Production build
yarn test         # Run tests
```

Uses **Craco** (not raw CRA) — always run scripts via `yarn`/`npm` inside `frontend/`.

### Backend (in root)
```bash
uvicorn server:app --reload   # Dev server (http://localhost:8000)
pytest tests/                 # Run backend tests
```

Backend requires a `.env` file with `MONGO_URL`, `DB_NAME`, `CORS_ORIGINS`.

## Architecture

### Frontend — Single-Page Portfolio
- **Entry**: `frontend/src/index.js` → `App.js`
- **No React Router** — navigation is scroll-based via `scrollIntoView()`. Section IDs: `#hero`, `#about`, `#projects`, `#skills`, `#experience`, `#contact`.
- **State**: React Context only (`LangContext` in `App.js`) for FR/EN i18n. All content lives in `src/translations.js`.
- **Styling**: Tailwind CSS 3.4 + shadcn/ui (Radix UI primitives). CSS variables use HSL-based tokens defined in `index.css`. Dark mode via `next-themes`.
- **Animations**: Framer Motion throughout. Reusable `fadeUp(delay)` helper pattern used in section components.
- **UI components**: `src/components/ui/` contains 50+ shadcn/ui base components — prefer these over custom ones.
- **Path alias**: `@/*` resolves to `src/*` (configured in `craco.config.js` and `jsconfig.json`).

### Backend — Minimal FastAPI Service
- `server.py` is the only backend file. Exposes `/api/status` endpoints backed by MongoDB (async Motor driver).
- Not currently called by the frontend — placeholder for future features.

### Design System
- `design_guidelines.json` at root documents the visual design tokens and direction.
- Tailwind config extends shadcn/ui color variables — don't add raw hex colors, use CSS variables.
- Animations target compositor-only properties (`transform`, `opacity`) via Framer Motion.
