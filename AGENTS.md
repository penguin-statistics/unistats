# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Node version (use fnm)
fnm use                             # Reads .node-version (Node 25)

# Development
pnpm --filter backend dev           # Start backend (tsx watch, http://localhost:3000)

# Build
pnpm --filter backend build         # Compile backend TypeScript

# Linting & Formatting (oxlint + oxfmt)
pnpm lint                           # Lint with oxlint
pnpm lint:fix                       # Auto-fix lint issues
pnpm fmt                            # Format with oxfmt
pnpm fmt:check                      # Check formatting (CI)
pnpm typecheck                      # Type check entire monorepo

# Testing
pnpm --filter backend test          # Run vitest
pnpm --filter backend test:watch    # Run vitest in watch mode

# Database
pnpm --filter backend db:generate   # Generate Drizzle migrations
pnpm --filter backend db:migrate    # Run migrations
pnpm --filter backend db:studio     # Open Drizzle Studio

# Docker services (non-standard ports)
docker compose up -d                # PostgreSQL :23010, Redis :23011, ClickHouse :23012/:23013
```

Pre-commit hooks (husky + lint-staged) auto-run oxlint and oxfmt on staged files.

---

## Architecture

pnpm monorepo (backend only for now):

```
apps/backend/    Hono + oRPC + Drizzle ORM + better-auth
packages/        Shared packages (currently empty)
```

### API Endpoints

- **Auth**: better-auth handler at `/api/auth/**`
- **RPC**: oRPC router at `/api/*` — currently only a health endpoint (`src/router.ts`), type exported as `Router`
- **API docs**: Auto-generated OpenAPI at `/docs` (Scalar UI)
- **CORS**: Only allows `localhost` / `127.0.0.1` with credentials

### Key Files

| File                   | Purpose                                                                                                                           |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `src/index.ts`         | Hono server: CORS middleware, auth routes, oRPC handler, OpenAPI docs                                                             |
| `src/config.ts`        | Zod-validated env config, structured as `config.database`, `config.auth`, `config.clickhouse`                                     |
| `src/auth.ts`          | better-auth setup: email/password, OAuth (Google/GitHub conditional), passkey, anonymous, rate limiting                           |
| `src/router.ts`        | oRPC router definition (expand handlers here)                                                                                     |
| `src/db/index.ts`      | Drizzle + postgres.js client                                                                                                      |
| `src/db/schema.ts`     | All tables: auth tables (user, session, account, verification, passkey) + domain tables (game, game_server, user_game_preference) |
| `src/db/clickhouse.ts` | Optional ClickHouse client for time-series analytics (observations table with materialized view)                                  |

### Environment Variables

See `apps/backend/.env.example`:

- `DATABASE_URL` — PostgreSQL connection string (required)
- `BETTER_AUTH_SECRET` — Auth secret, min 32 chars (required)
- `PORT` — Server port (default: 3000)
- `GOOGLE_CLIENT_ID/SECRET`, `GITHUB_CLIENT_ID/SECRET` — Optional OAuth providers
- `PASSKEY_RP_ID/NAME/ORIGIN` — WebAuthn config (defaults to localhost)
- `CLICKHOUSE_URL/USER/PASSWORD/DATABASE` — Optional analytics store

---

## Code Style

### TypeScript

- **Strict mode** with `noUncheckedIndexedAccess: true`
- `verbatimModuleSyntax: true` — always use explicit `import type` for type-only imports
- Prefer `interface` over `type` for object shapes
- Always define return types for exported functions

### Import Order

```typescript
// 1. Node.js built-ins
import * as path from "node:path";

// 2. External packages
import { z } from "zod";
import { Hono } from "hono";

// 3. Local imports
import { config } from "./config";
```

### Naming Conventions

| Type                  | Convention    | Example                              |
| --------------------- | ------------- | ------------------------------------ |
| Types / Interfaces    | PascalCase    | `UserProfile`, `Config`              |
| Functions / variables | camelCase     | `getUserById`, `handleClick`         |
| Files                 | kebab-case.ts | `auth-client.ts`                     |
| DB tables & columns   | snake_case    | `user_game_preference`, `created_at` |

### Backend Patterns

- Config: Zod schema → `envSchema.parse(process.env)` → structured `config` object
- oRPC handlers: `os.input(zodSchema).handler(async ({ input }) => { ... })`
- Drizzle schema in `src/db/schema.ts`, migrations via drizzle-kit
