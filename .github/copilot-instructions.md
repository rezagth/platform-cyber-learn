# Copilot Instructions for platform-cyber

## Project Overview
This is a **Next.js 16 (App Router)** application for a cyber security learning platform. It uses **TypeScript**, **Prisma** (SQLite), **NextAuth.js v5**, and **Tailwind CSS v4**.

## Architecture & Core Patterns

### 1. App Router Structure (`src/app`)
- **Route Groups**: 
  - `(auth)`: Public authentication routes (login, register).
  - `(dashboard)`: Protected application routes (dashboard, courses, profile).
- **Layouts**: Use `layout.tsx` for persistent UI (sidebars, headers).
- **Pages**: `page.tsx` defines the route content.

### 2. Data Fetching & Mutations
- **Server Components**: Fetch data directly in Server Components using `prisma` client.
- **Server Actions**: Use Server Actions (`src/actions/*.ts`) for mutations (create, update, delete).
  - Always use `'use server'` at the top of action files.
  - Use `revalidatePath` to refresh data after mutations.
- **Client Components**: Use `useQuery` (TanStack Query) or pass data from Server Components as props.

### 3. Database & ORM (`src/lib/db.ts`)
- **Prisma**: The ORM is Prisma. Schema is at `prisma/schema.prisma`.
- **Client**: Import the singleton instance from `@/lib/db`.
  ```typescript
  import { prisma } from "@/lib/db"
  ```
- **Schema Changes**: Run `npx prisma migrate dev` after modifying `schema.prisma`.

### 4. Authentication (`src/lib/auth.ts`)
- **NextAuth v5**: Configuration is in `src/lib/auth.ts` (or similar).
- **Session**: Use `auth()` helper in Server Components and `useSession()` in Client Components.
- **Middleware**: Protected routes are managed via middleware (if present).

### 5. Styling & UI
- **Tailwind CSS v4**: Use utility classes for styling.
- **Shadcn/ui**: Reusable components are in `src/components/ui`.
- **Icons**: Use `lucide-react` for icons.
- **Theme**: Supports dark/light mode (check `globals.css`).

## Key Conventions

### File Organization
- `src/actions`: Server Actions.
- `src/components`: React components.
  - `ui`: Generic UI components (buttons, inputs).
  - `dashboard`, `courses`: Feature-specific components.
- `src/lib`: Utilities, DB client, Auth config.
- `src/types`: TypeScript type definitions (if not co-located).

### Coding Standards
- **Imports**: Use absolute imports with `@/` alias (e.g., `@/components/ui/button`).
- **Types**: Explicitly type arguments and return values.
- **Async/Await**: Always use async/await for DB operations.
- **Error Handling**: Handle errors gracefully in Server Actions and return objects like `{ success: boolean, error?: string }`.

### Gamification Logic
- **XP & Leveling**: Users earn XP for completing lessons. Logic is often in Server Actions (e.g., `saveProgress`).
- **Progress**: Tracked via `UserProgress` model.

## Testing
- **E2E**: Playwright tests are in `tests/e2e`.
- Run tests with `npx playwright test`.

## Common Commands
- `pnpm dev`: Start development server.
- `npx prisma studio`: Open database GUI.
- `npx prisma db seed`: Seed the database.
