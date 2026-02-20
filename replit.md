# replit.md

## Overview

This is a corporate website for "National Oil Company" — a multi-page informational site for a fictional national oil and energy company. It features pages for Home, About, Operations, Sustainability, News, and Contact. The site includes a contact form that submits messages to the backend and a news feed pulled from the database. The stack is a full-stack TypeScript application with a React frontend, Express backend, PostgreSQL database, and Drizzle ORM. It is also configured for Vercel deployment with serverless functions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework:** React 18 with TypeScript, bundled by Vite
- **Routing:** Wouter (lightweight client-side router) with pages: `/`, `/about`, `/operations`, `/sustainability`, `/news`, `/contact`
- **Styling:** Tailwind CSS with CSS variables for theming (light/dark mode support). Custom fonts: Manrope (body) and Oswald (display/headings)
- **UI Components:** shadcn/ui component library (new-york style) built on Radix UI primitives. Components live in `client/src/components/ui/`
- **State & Data Fetching:** TanStack React Query for server state management. Custom hooks in `client/src/hooks/` wrap API calls (`use-messages.ts`, `use-news.ts`)
- **Animations:** Framer Motion for page transitions and scroll animations
- **Forms:** React Hook Form with Zod validation via `@hookform/resolvers`
- **Path aliases:** `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend
- **Framework:** Express 5 running on Node.js with TypeScript (tsx for dev, esbuild for production build)
- **Entry point:** `server/index.ts` creates the HTTP server, registers routes, and serves static files in production or sets up Vite HMR in development
- **Routes:** Defined in `server/routes.ts`, using a typed route definition object from `shared/routes.ts`
- **Storage layer:** `server/storage.ts` implements a `DatabaseStorage` class with an `IStorage` interface pattern for data access
- **Vercel deployment:** `api/index.ts` provides a standalone Express app for serverless functions, with its own database pool (max 1 connection, short idle timeout). Route rewrites are configured in `vercel.json`

### Shared Code (`shared/`)
- **Schema (`shared/schema.ts`):** Drizzle ORM table definitions for `messages` and `news` tables, plus Zod schemas generated via `drizzle-zod` for input validation
- **Routes (`shared/routes.ts`):** Typed API contract definitions used by both client and server. Each route defines method, path, input schema, and response schemas. This ensures type safety across the stack.

### API Endpoints
- `POST /api/messages` — Submit a contact form message (name, email, message)
- `GET /api/news` — List all published news items
- `GET /api/news/:id` — Get a single news item by ID

### Database Schema
- **`messages` table:** `id` (serial PK), `name` (text), `email` (text), `message` (text), `createdAt` (timestamp, default now)
- **`news` table:** `id` (serial PK), `title` (text), `content` (text), `date` (timestamp, default now), `published` (boolean, default true)

### Build System
- **Development:** `tsx server/index.ts` with Vite dev server middleware for HMR
- **Production build:** Custom build script (`script/build.ts`) that runs Vite build for the client and esbuild for the server. The server bundle is output as `dist/index.cjs`. Certain dependencies are bundled (allowlisted) while others are kept external.
- **Database migrations:** `drizzle-kit push` via `npm run db:push`

### Key Design Decisions
1. **Shared route contracts** — The `shared/routes.ts` file acts as a single source of truth for API shapes, used by both Express handlers and React Query hooks. This prevents client/server type drift.
2. **Dual deployment targets** — The app works both as a standard Express server (Replit) and as Vercel serverless functions (`api/index.ts`). The Vercel handler duplicates some route logic for independent deployment.
3. **Storage interface pattern** — `IStorage` interface in `server/storage.ts` abstracts database operations, making it possible to swap implementations if needed.
4. **CSS variables for theming** — All colors are defined as HSL CSS variables, enabling easy theme switching and consistent design tokens across components.

## External Dependencies

- **PostgreSQL** — Primary database, connected via `DATABASE_URL` environment variable. Uses `pg` (node-postgres) with connection pooling.
- **Drizzle ORM** — SQL query builder and schema definition tool with PostgreSQL dialect
- **Drizzle Kit** — Schema migration tooling (`drizzle-kit push` for schema sync)
- **Unsplash** — Images are loaded directly from Unsplash URLs (no API key needed, just hotlinked `images.unsplash.com` URLs)
- **Google Fonts** — Manrope, Oswald, DM Sans, Fira Code, Geist Mono loaded via Google Fonts CDN
- **Replit Vite Plugins** — `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` for development experience on Replit
- **Vercel** — Configured for serverless deployment with `vercel.json` rewrites