# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start both client (port 3000) and server (port 3001) concurrently
npm run dev:client   # Vite dev server only
npm run dev:server   # Express server only (tsx watch)
npm run build        # Production build → /build directory
```

No test runner or linter is configured.

**Required:** Create a `.env` file at the project root before starting:
```
JWT_SECRET=your_secret_here
```

## Architecture

Full-stack app: a **React + TypeScript + Vite** SPA (port 3000) backed by an **Express + SQLite** API server (port 3001). The Vite dev server proxies `/api/*` requests to the Express server.

### Frontend (`src/`)

- `src/App.tsx` — entire game UI: `LandingScreen` component + main `App` component with state (`boxes`, `score`, `gameEnded`), `initializeGame`, `openBox`, `resetGame`
- `src/context/AuthContext.tsx` — React context for auth state (`token`, `username`, `isGuest`); persists token/username to `localStorage`
- `src/lib/api.ts` — typed fetch wrappers for all API calls (`signup`, `signin`, `saveScore`, `getMyScores`)
- `src/components/auth/AuthModal.tsx` — signup/signin dialog using `react-hook-form` and shadcn/ui `Dialog`
- `src/components/ui/` — 60+ pre-built shadcn/ui components; `button.tsx`, `dialog.tsx`, `form.tsx`, `input.tsx` are actively used
- `src/assets/` — chest images (closed, opened with treasure, opened with skeleton), `key.png` cursor
- `src/audios/` — `chest_open.mp3` (treasure) and `chest_open_with_evil_laugh.mp3` (skeleton)

**Path alias:** `@` resolves to `src/` (configured in `vite.config.ts`).

**Versioned imports:** `vite.config.ts` aliases versioned imports like `sonner@2.0.3` → `sonner`, so component files use that syntax.

### Backend (`server/`)

- `server/index.ts` — Express app entry; mounts routes at `/api/auth` and `/api/scores`
- `server/db.ts` — `better-sqlite3` database setup; creates `treasure.db` in cwd on first run with `users` and `game_scores` tables
- `server/tsconfig.json` — separate TS config for the Node/CommonJS backend (does not inherit from root)
- `server/routes/auth.ts` — `POST /api/auth/signup` and `POST /api/auth/signin`; passwords hashed with `bcryptjs`, JWT issued via `jsonwebtoken`
- `server/routes/scores.ts` — `POST /api/scores` (save score) and `GET /api/scores/me` (retrieve user's scores); requires JWT auth
- `server/middleware/auth.ts` — JWT verification middleware

### Game logic

- 3 boxes, one randomly assigned `hasTreasure: true` on `initializeGame`
- Clicking a box calls `openBox`: plays audio, updates score (+$100 treasure / -$50 skeleton), ends game when treasure found or all boxes opened
- On game end, if user is signed in, score is saved to the backend via `saveScore`
- Guest mode skips score persistence
- Animations via Framer Motion (`motion/react`); styling via Tailwind CSS
