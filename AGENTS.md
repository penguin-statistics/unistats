# Agent Guidelines

## Quick Reference

### Commands

```bash
# Development
pnpm --filter frontend dev          # Start frontend (Vite)
pnpm --filter backend dev           # Start backend (tsx watch)

# Build
pnpm --filter frontend build        # Build frontend for production
pnpm --filter backend build         # Compile backend TypeScript

# Linting & Type Checking
pnpm lint                           # Lint entire monorepo
pnpm lint:fix                       # Auto-fix lint issues
pnpm typecheck                      # Type check entire monorepo

# Database (backend)
pnpm --filter backend db:generate   # Generate Drizzle migrations
pnpm --filter backend db:migrate    # Run migrations
pnpm --filter backend db:studio     # Open Drizzle Studio

# Docker services
docker compose up -d                # Start PostgreSQL, Redis, ClickHouse
```

### Testing

No test framework is currently configured. When adding tests, use Vitest:

```bash
# Run all tests
pnpm --filter <app> test

# Run single test file
pnpm --filter <app> vitest run src/path/to/file.test.ts

# Run tests matching pattern
pnpm --filter <app> vitest run -t "test name pattern"
```

---

## Project Structure

```
penguin-unistats/
├── apps/
│   ├── frontend/          # React 19 + Vite 7 + Mantine 8 + Tailwind v4
│   └── backend/           # Hono + oRPC + Drizzle ORM + better-auth
├── packages/              # Shared packages (currently empty)
├── eslint.config.js       # ESLint v9 flat config
├── tsconfig.json          # Root TypeScript config
└── docker-compose.yml     # PostgreSQL, Redis, ClickHouse
```

---

## Code Style

### TypeScript

- **Strict mode enabled** with `noUncheckedIndexedAccess: true`
- Use `verbatimModuleSyntax: true` - explicit `import type` for type-only imports
- Prefer `interface` over `type` for object shapes
- Use `as const` for readonly config objects
- Always define return types for exported functions

### Imports

Order imports as follows (separated by blank lines):

```typescript
// 1. Node.js built-ins
import * as path from "node:path";

// 2. External packages
import { z } from "zod";
import { Box, Text } from "@mantine/core";

// 3. Icons (unplugin-icons)
import TdesignArrowRight from "~icons/tdesign/arrow-right";

// 4. Local imports
import { config } from "./config";
import { colors } from "../lib/theme";
```

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `TechButton`, `GameSelectPage` |
| Functions | camelCase | `getUserById`, `handleClick` |
| Constants | camelCase or SCREAMING_SNAKE | `config`, `MAX_RETRIES` |
| Types/Interfaces | PascalCase | `UserProfile`, `Config` |
| Files (components) | PascalCase.tsx | `TechButton.tsx` |
| Files (utilities) | camelCase.ts | `auth-client.ts` |
| DB tables | snake_case | `user_game_preference` |
| DB columns | snake_case | `created_at`, `user_id` |

### React Components

```typescript
// Props interface above component
interface ComponentProps {
  children: React.ReactNode;
  onClick?: () => void;
}

// Named export for components
export function ComponentName({ children, onClick }: ComponentProps) {
  // Hooks at the top
  const [state, setState] = useState(false);
  const { t } = useTranslation();

  // Event handlers
  const handleClick = () => { /* ... */ };

  return (
    <Box className="flex items-center gap-2">
      {children}
    </Box>
  );
}
```

### Error Handling

```typescript
// Frontend: useState pattern
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);

try {
  setLoading(true);
  setError(null);
  const result = await apiCall();
} catch (err) {
  setError(err instanceof Error ? err.message : "Unknown error");
} finally {
  setLoading(false);
}

// Backend: Zod for validation
const schema = z.object({
  email: z.string().email(),
  age: z.number().min(0),
});
const data = schema.parse(input); // Throws ZodError on invalid input
```

### Backend Patterns

```typescript
// Config: Zod schema + structured export
const envSchema = z.object({
  PORT: z.string().default("3000").transform(Number),
  DATABASE_URL: z.url(),
});
const env = envSchema.parse(process.env);
export const config = { port: env.PORT } as const;

// oRPC handlers
import { os } from "@orpc/server";
export const getUser = os.input(z.object({ id: z.string() })).handler(async ({ input }) => {
  return await db.query.user.findFirst({ where: eq(user.id, input.id) });
});

// Drizzle schema
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").notNull(),
});
```

---

## Styling

### Tailwind CSS v4 + Mantine Hybrid

- **Tailwind** for layout, spacing, and simple styling
- **Mantine** for complex components (Modal, Tabs, Menu, Forms)
- Custom colors defined in `apps/frontend/src/index.css`

### Design System Colors

| Tailwind Class | Usage |
|----------------|-------|
| `bg-tech-gray-light` | Main canvas, card backgrounds |
| `bg-tech-gray-dark` | Modals, navigation, overlays |
| `text-primary-ink` | Main text on light backgrounds |
| `text-secondary-label` | Sub-labels, inactive states |
| `text-inverse-ink` | Text on dark/yellow backgrounds |
| `bg-electric-yellow` | Primary action buttons, highlights |
| `bg-growth-green` | Success states, positive changes |
| `border-separator-gray` | Dividers, borders |

### Common Patterns

```tsx
// Stadium button shape
className="rounded-full"

// Tech-deco reference codes
className="text-xs text-secondary-label uppercase tracking-wider"

// Yellow accent bar
className="w-1 h-8 bg-electric-yellow"

// Card with border
className="bg-tech-gray-light border border-separator-gray"
```

### Internationalization

```typescript
const { t, i18n } = useTranslation();
const isZh = i18n.language.startsWith("zh");

// Translation keys use kebab-case with prefixes
{t("game-select-title")}
{t("auth-sign-in")}
```

---

## Design Philosophy

The UI follows a **futuristic, tactical, tech-deco aesthetic**:

- **Clarity & Hierarchy**: Dramatic size contrasts for emphasis
- **Geometric Brutalism**: Sharp angles, repeating shapes, wireframes
- **Tech-Deco**: Decorative barcodes, crosshairs, dashed lines, reference codes
- **High Contrast**: Monochrome base with electric yellow accents

### Key Visual Elements

- **Stadium buttons**: `rounded-full` with yellow fill and inner border effect
- **Tech microtext**: `text-xs uppercase tracking-wider` for decorative codes
- **Separators**: Thin gray horizontal lines between sections
- **Topography textures**: Subtle background patterns on cards
