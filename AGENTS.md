<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# WashPro — Project Source of Truth

This file is the single source of truth for the project. Read it before planning or writing code. Update it when the architecture or roadmap changes.

## 1. Project overview

WashPro is a car-washing booking system split into two apps:

| App | Path | Stack |
| --- | --- | --- |
| Client | `.../final-project-car-wash-client` (this folder) | Next.js 16 App Router, TypeScript, Tailwind v4, shadcn `base-nova`, Better Auth |
| Server | `../final-project-car-wash-server` | Express 5, JavaScript (ESM), MongoDB driver |

Core product:

- Customers browse car-wash services, filter by branch, view details, book a slot, pay with Stripe, and see their own/upcoming bookings.
- Branch managers create/manage services and view bookings for their own branch only.
- Admins manage users/roles and can see all services and bookings.
- Branches are **hardcoded**, not a collection: `Dhaka`, `Chittagong`, `Khulna`, `Sylhet`.
- Authentication is handled by **Better Auth on the Next.js side only**. Do **not** rebuild or replace it. Express must verify the Better Auth JWT and authorize by role.

Roles: `user | branchManager | admin`.

## 2. Current architecture

### Frontend (`final-project-car-wash-client`)

- Next.js **16.4.6** with `cacheComponents`, `partialPrefetching`, `reactCompiler` enabled in `next.config.ts`.
- Auth:
  - `src/lib/auth.ts` — server-only Better Auth + `MongoClient`, database `final-project-car-wash`. Email/password + GitHub. `role` is an additional field (`input: false`, default `user`).
  - `src/lib/auth-client.ts` — `createAuthClient` with `inferAdditionalFields`, exports `signIn`, `signUp`, `signOut`, `useSession`.
  - Mounted at `src/app/api/auth/[...all]/route.ts` via `toNextJsHandler`.
- Routes / groups:
  - `(root)` — public navbar + home (`/` renders the hero carousel only). No services/booking pages yet.
  - `(auth)` — `/sign-in`, `/sign-up` (HeroUI forms, working).
  - `(dashBoard)` — sidebar shell at `/dashBoard/*`; **every page below is still a placeholder**:
    - `admin/{page,users,services,bookings,branches,profile}`
    - `branchManager/{page,services,add-service,bookings,profile}`
    - `user/{page,bookings,profile}`
  - Sidebar (`src/components/dashBoard/shered/sideNavBar.tsx`) is server-rendered, reads the session, and swaps nav links by role. It does **not** guard routes.
- UI:
  - shadcn `base-nova` on `@base-ui/react` in `src/components/ui` (do not hand-write if a component exists; add with `npx shadcn@latest add <name>`).
  - HeroUI only in the auth pages.
  - Shared app components: `src/components/shered` (misspelled on purpose). Dashboard shared: `src/components/dashBoard/shered`.
- No API client/data layer, no Stripe, no route protection/proxy, no role-based server checks beyond the sidebar.

### Backend (`final-project-car-wash-server`)

- Express 5 + ESM, started from `src/index.js`. Connects to MongoDB (`final-project-car-wash`) and pings it **before** listening.
- Beginner-friendly structure (no repository/service layers):
  ```
  src/
    config/       env.js (env vars), db.js (MongoClient + getDB/getCollection)
    middleware/   errorHandler.js (notFoundHandler + errorHandler)
    modules/      users/, services/, bookings/ (empty routers, filled later)
    utils/        apiResponse.js (sendSuccess/sendError)
    app.js        createApp(): CORS, JSON parsing, health route, mounts, error handlers
    index.js      connect DB, start HTTP server, graceful shutdown
  ```
- **Foundation implemented:** env config with required `BETTER_AUTH_DB_URL`, CORS via `CLIENT_URL`, `express.json()`, standard response shape `{ success, message, data | errors }`, 404 handler, central error handler (JSON parse errors → 400), Mongo connect/ping, `GET /api/health`, and SIGINT/SIGTERM graceful shutdown.
- Routers mounted but empty: `/api/users`, `/api/services`, `/api/bookings`.
- **Still missing:** JWT `verifyToken`/`requireRole`, all feature endpoints, Stripe, request validation.
- Server dependencies: `express`, `cors`, `dotenv`, `mongodb`. Add `jose` when JWT verification starts.
- `.env.example` added with safe placeholders. The real `.env` is gitignored and currently has only `BETTER_AUTH_DB_URL`.

### Auth / JWT flow

- **Current:** Better Auth session cookie only. No JWT is issued or verified. There is no `middleware.ts`/`proxy.ts`, and the Express server trusts nothing because it has no auth.
- **Target (additive, do not rebuild auth):**
  1. Enable Better Auth `jwt()` plugin in `src/lib/auth.ts` and `jwtClient()` in `src/lib/auth-client.ts`.
  2. Frontend gets the token with `authClient.token()` and sends `Authorization: Bearer <token>` to Express.
  3. Express verifies via Better Auth JWKS (`/api/auth/jwks`) using `jose`; then `verifyToken` attaches the claims and `requireRole` authorizes.
  4. Role/branch come only from the **verified** token (or DB), never from the request body.

> Important: Better Auth's default JWT payload is the session user, so `role` (and the planned `branch`) are included. Add a `definePayload` only if we choose to slim it down.

## 3. Permissions matrix

| Capability | user | branchManager | admin |
| --- | --- | --- | --- |
| Browse/filter/view services | yes | yes | yes |
| Create service | no | own branch only | any |
| Update/delete service | no | own branch only | any |
| Create booking | yes | no | no |
| View own bookings | yes | yes | yes |
| View branch bookings | no | own branch only | all |
| Update booking/payment status | no | own branch only | any |
| List/manage users & roles | no | no | yes |
| View all services/bookings | no | no | yes |

Branch scoping is enforced in **backend queries**, not only in the UI.

## 4. Data models (keep simple)

`service`:
`name`, `branch`, `image`, `description`, `price`, `duration`, `keyFeatures[]`, `slot`/`slots` (optional), `createdBy` (user id), `createdAt`, `updatedAt`.

`booking`:
`userId`, `userName`, `userEmail`, `serviceId`, `serviceName`, `branch`, `bookingDate`/`slot`, `paymentStatus` (`unpaid | paid | failed`), `stripeSessionId`/payment info, `bookingStatus` (`pending | confirmed | completed | cancelled`), `createdAt`, `updatedAt`.

`user` (Better Auth `user` collection, extended):
`role`, and a **new** `branch` field (`Dhaka | Chittagong | Khulna | Sylhet`, or empty for users/admins). `input: false`; only admin/backend sets it.

Branches constant (duplicate the small array in client + server; no collection):
```js
["Dhaka", "Chittagong", "Khulna", "Sylhet"]
```

## 5. What exists vs. what is missing

**Exists and works:** Better Auth sign-up/sign-in/sign-out, session, role field, image upload on sign-up (imgbb), public navbar/hero, dashboard shell + role-aware sidebar links, a large shadcn component library, and the Express foundation (env config, CORS, JSON parsing, standard responses, error handling, Mongo connection, health check, graceful shutdown).

**Missing / placeholder:**

- Frontend: public services listing + branch filter, service details, booking form, Stripe checkout/result pages, user bookings view, branch-manager service form/list, branch-manager bookings, admin users (role/branch update), admin services, admin bookings, profiles. All dashboard pages are placeholders.
- Frontend auth plumbing: JWT plugin/client plugin, `src/lib/api.ts` bearer helper, route protection (Next 16 uses `proxy.ts`, not `middleware.ts`).
- Backend: JWT `verifyToken` + `requireRole`, all service/booking/payment/user endpoints, branch scoping, validation, Stripe webhook (the foundation around them is done).
- Config: server `.env` needs `BETTER_AUTH_URL` (for JWKS issuer/audience) and `STRIPE_SECRET_KEY`/`STRIPE_WEBHOOK_SECRET`; client `.env` needs `NEXT_PUBLIC_API_URL`. Server needs `jose`; server needs `stripe` for payments.
- Data: branch managers have **no branch field yet** — this must be added before branch-scoped rules can work. Admin must be able to assign a branch when promoting a user.

## 6. Implementation roadmap (do in order, small PR-sized steps)

### Phase 0 — Foundation (no user-facing features)

> ✅ **Backend foundation completed** — `src/config`, `src/middleware`, `src/modules`, `src/utils`, `app.js`, `index.js`, `.env.example`, health route, and error/response helpers are in place and tested.

1. Frontend: add `jwt()` to `auth.ts` and `jwtClient()` to `auth-client.ts` (additive; auth flow unchanged). Verify `/api/auth/token` and `/api/auth/jwks` respond.
2. Frontend: add `src/lib/api.ts` — gets token via `authClient.token()`, calls `NEXT_PUBLIC_API_URL`, throws on non-2xx.
3. Backend: add `jose`; implement `middleware/verifyToken.js` (JWKS) and `middleware/requireRole.js`. Structure already exists.
4. Add `branch` to Better Auth `user.additionalFields` (`type: "string"`, `input: false`, optional). Fix the existing `role` field to use `type: "string"` (the current array value is not the documented shape) without changing behavior.
5. Add shared constants (`branches`, roles) and `NEXT_PUBLIC_API_URL`; document new env vars in `.env.example` (never commit `.env`).

### Phase 1 — Backend auth + users

6. `verifyToken` → `req.user = { id, role, branch, name, email }`; `requireRole(...roles)` → 403.
7. `GET /api/users` (admin), `PATCH /api/users/:id/role` + `branch` (admin; update Mongo user doc directly; role stays server-controlled).
8. Keep CORS dev-permissive for now; tighten later if needed.

### Phase 2 — Services

9. `GET /api/services?branch=` (public), `GET /api/services/:id` (public).
10. `POST /api/services` (`branchManager`, `admin`; force `createdBy` from token and branch from token for managers).
11. `PATCH`/`DELETE /api/services/:id` (admin any; branchManager only own branch).
12. Frontend public `/services` page: branch filter, cards, details; update navbar links. Reuse `Card`, `Select`, `Badge`, `Button`, `Dialog`.

### Phase 3 — Bookings

13. `POST /api/bookings` (user; validate service/slot, snapshot service name/branch/price).
14. `GET /api/bookings` scoped by role (user own, manager branch, admin all); `GET /api/bookings/:id` with same scope.
15. `PATCH /api/bookings/:id/status` (manager own branch, admin).
16. Frontend: booking form/dialog, user bookings page (with upcoming filter), manager bookings page, admin bookings page. Reuse `Table`, `Badge`, `Select`, `Dialog`.

### Phase 4 — Stripe

17. Backend `POST /api/payments/create-checkout-session` (user, own booking; Stripe Checkout with `serviceName`, `price`, `bookingId` metadata). Return hosted checkout URL.
18. Backend `POST /api/payments/webhook` (raw body, verify signature; mark booking paid/confirmed; idempotent).
19. Frontend success/cancel pages; refresh booking after redirect. No `@stripe/stripe-js` needed if using hosted Checkout redirect.

### Phase 5 — Dashboards & polish

20. Branch-manager add-service form (reuse imgbb upload pattern), services list, bookings.
21. Admin users table with role/branch update, services, bookings.
22. Profiles (all roles) — simple read-only or basic update.
23. Frontend role guard: `proxy.ts` optimistic redirect + server-side check in the `(dashBoard)` layout. Backend remains authoritative.
24. Empty/loading/error states; basic form validation; clean up placeholder copy. Run `npx tsc --noEmit`, `npm run build`, `npm run lint`.

## 7. Planned API contract

```
GET    /api/services?branch=Dhaka        public
GET    /api/services/:id                 public
POST   /api/services                     branchManager, admin
PATCH  /api/services/:id                 owner branchManager, admin
DELETE /api/services/:id                 owner branchManager, admin

POST   /api/bookings                     user
GET    /api/bookings                     user (own) / manager (branch) / admin (all)
GET    /api/bookings/:id                 same scope as list
PATCH  /api/bookings/:id/status          manager (branch), admin

POST   /api/payments/create-checkout-session   user (own booking)
POST   /api/payments/webhook                   Stripe signature (no JWT)

GET    /api/users                        admin
PATCH  /api/users/:id/role               admin
```

All non-public routes: `verifyToken` then `requireRole`. Branch filters are derived from `req.user.branch`, never from the client.

## 8. Conventions, commands, gotchas

Commands (server):
- `npm run dev` — API with Node watch mode on `http://localhost:3001`.
- `npm start` — API without watch mode.
- `GET /api/health` — confirms the server and MongoDB connection.

Commands (client):
- `npm run dev` — dev server on `http://localhost:3000`.
- `npm run build` — Turbopack production build; includes TypeScript checking.
- `npx tsc --noEmit` — standalone typecheck.
- `npx next typegen` — regenerate typed route definitions after adding/moving/deleting routes.
- `npm run lint` — ESLint flat config.
- Use npm only (`package-lock.json` is the only lockfile). No tests/CI; `build` + `lint` are the verification steps.

**Known lint baseline (do not attribute to your change):** `npm run lint` reports 2 `react-hooks/set-state-in-effect` errors from generated code (`src/components/ui/carousel.tsx`, `src/hooks/use-mobile.ts`) plus warnings. Don't "fix" generated UI unless the task requires it.

If `tsc` reports a stale `.next/dev/types/validator.ts` path after routes move, delete `.next/dev/types` (or restart `next dev`).

Stack gotchas:
- Next 16 typed route props are used (e.g. `LayoutProps<"/">` in `src/app/layout.tsx`, no import needed). Use generated types for new pages/layouts.
- Tailwind is **v4 CSS-first**: no `tailwind.config.*`; tokens/imports live in `src/app/globals.css`; wired through Turbopack in `next.config.ts`.
- Two UI systems coexist — match the file: shadcn `base-nova` on `@base-ui/react` (not Radix) in `src/components/ui`; HeroUI only in auth pages.
- `cn` is re-exported from the `cn` package in `src/lib/utils.ts`; generated `ui` files import `from "cn"`. Both are valid.
- Next 16 renamed Middleware to **Proxy**: use `src/proxy.ts` (one per project), not `middleware.ts`.
- Import alias: `@/*` → `src/*`.

Auth/data rules:
- `src/lib/auth.ts` is server-only; never import it into client components — use `src/lib/auth-client.ts`. `Navbar.tsx` currently violates this (imports `auth`); don't copy that pattern.
- Mongo database name is hardcoded `final-project-car-wash` in both apps.
- `role` is `input: false` (server-set only). `branch` must follow the same rule. Never trust role/branch from the frontend or request body.
- `.env` is gitignored — never commit it. Client supplies `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `BETTER_AUTH_DB_URL`, `NEXT_PUBLIC_IMMAGE_BB_API`; add `NEXT_PUBLIC_API_URL`. Server `.env` supplies `BETTER_AUTH_DB_URL`; `.env.example` documents `NODE_ENV`, `PORT`, `CLIENT_URL`, `BETTER_AUTH_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`. Never put real secrets in `.env.example`.
- GitHub OAuth env vars are referenced but not set.

## 9. Known risks / decisions pending

- Branch manager branch assignment: add `user.branch` (recommended) or a separate mapping. Without it, branch scoping cannot be enforced.
- Role changes while a JWT is live: JWT expiry is 15m by default. Accept eventual consistency, or force re-login, or re-check DB for sensitive admin actions.
- Admin role updates will be direct Mongo writes via Express (Better Auth `role` is `input: false`). Do not use the Better Auth admin plugin unless needed.
- Branches stay hardcoded in both apps; do not create a `branches` collection.
- Stripe must use Checkout + webhook; never mark a booking paid from the browser.

## 10. Git

- Git root is `/Users/m4air/Desktop/All-Projects`, four levels above this package, and contains unrelated projects; this package is currently untracked. Stage explicit paths inside this folder; never use root-level `git add -A`.
- The server lives at `../final-project-car-wash-server`; stage its paths explicitly too.
