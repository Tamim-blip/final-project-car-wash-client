<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project notes

Early-stage Next.js App Router client for a car-wash product ("WashPro"): better-auth + MongoDB, marketing/home page plus role dashboards that are mostly placeholders.

## Commands

- `npm run dev` — dev server on `http://localhost:3000`.
- `npm run build` — Turbopack production build; includes TypeScript checking.
- `npx tsc --noEmit` — standalone typecheck.
- `npx next typegen` — regenerate typed route definitions after adding, moving, or deleting routes.
- `npm run lint` — ESLint flat config.
- Use npm only (`package-lock.json` is the only lockfile). No tests or CI; `build` + `lint` are the verification steps.

**Known lint baseline (do not attribute to your change):** `npm run lint` reports 2 `react-hooks/set-state-in-effect` errors from generated code, `src/components/ui/carousel.tsx` and `src/hooks/use-mobile.ts` (plus warnings). Don't "fix" generated UI unless the task requires it.

If `tsc` reports a stale `.next/dev/types/validator.ts` path after routes move, delete `.next/dev/types` (or restart `next dev`) — the running dev server cached the old tree.

## Stack gotchas

- Next.js **16.4.6** with `cacheComponents`, `partialPrefetching`, and `reactCompiler` enabled in `next.config.ts`. Check `node_modules/next/dist/docs/` before using unfamiliar Next APIs.
- The `nextjs-agent-rules` block above is managed by `next dev`; keep it and put project notes outside it.
- Next 16 typed route props are used (e.g. `LayoutProps<"/">` in `src/app/layout.tsx`, no import needed). Use the generated types for new pages/layouts.
- Tailwind is **v4 CSS-first**: no `tailwind.config.*`; theme tokens and `@import`s live in `src/app/globals.css`. Tailwind is wired through Turbopack in `next.config.ts`.
- **Two UI systems coexist** — match the file you're editing, don't mix:
  - shadcn **`base-nova`** on **`@base-ui/react`** (not Radix) in `src/components/ui`; add more with `npx shadcn@latest add <name>` rather than hand-writing.
  - **HeroUI** (`@heroui/react`) is used only by `src/app/(auth)/sign-in/page.tsx` and `sign-up/page.tsx`; its CSS is imported in `globals.css`.
- `cn` is re-exported from the `cn` package in `src/lib/utils.ts`; generated `ui` files import it directly as `from "cn"`. Both forms are valid.
- Route groups: `(root)` public navbar/home, `(auth)` sign-in/sign-up, `(dashBoard)` admin/branchManager/user pages under a sidebar shell. Auth API is `src/app/api/auth/[...all]/route.ts`.
- Shared app components live in `src/components/shered` (misspelled on purpose — keep the path, don't create `shared`). Dashboard-specific shared pieces live in `src/components/dashBoard/shered`.
- Import alias: `@/*` → `src/*`. App Router entry is `src/app`.

## Auth / data

- `src/lib/auth.ts` is server-only (Better Auth + `MongoClient`); never import it into client components — use `src/lib/auth-client.ts`. `Navbar.tsx` currently violates this; don't copy that pattern.
- Better Auth is mounted through `toNextJsHandler` at `/api/auth/[...all]`. The Mongo database name is hardcoded as `final-project-car-wash`.
- User `role` is an additional field (`admin | user | branchManager`, default `user`, `input: false`, so server-set only); the client relies on the `inferAdditionalFields` plugin.
- `.env` exists locally and is gitignored — never commit it. It supplies `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `BETTER_AUTH_DB_URL`; sign-up also uses `NEXT_PUBLIC_IMMAGE_BB_API` (imgbb). `auth.ts` references `GITHUB_CLIENT_ID`/`GITHUB_CLIENT_SECRET`, which are not currently set.

## Git

- The git root is `/Users/m4air/Desktop/All-Projects`, four levels above this package, and contains unrelated projects; this package is currently untracked. Stage explicit paths inside this folder; never use root-level `git add -A`.
