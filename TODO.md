# OmniAI Frontend & Dashboard — Step-by-Step To-Do Task List

Follow these phases sequentially to build the modular Next.js frontend and dashboard defined in [FRONTEND_SPEC.md](./FRONTEND_SPEC.md).

---

## Phase 1: Project Initialization & Core Setup
- [x] **1.1** Initialize Next.js (TypeScript, App Router, Tailwind CSS, ESLint) inside `frontend/`.
- [x] **1.2** Install core dependencies:
  - UI & Motion: `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`
  - Auth: `better-auth`
  - State & Data: `@tanstack/react-query`, `@reduxjs/toolkit`, `react-redux`, `socket.io-client`
  - Validation & Forms: `zod`, `react-hook-form`, `@hookform/resolvers`
- [x] **1.3** Initialize `shadcn/ui` and install base primitives (`button`, `input`, `card`, `badge`, `dialog`, `sheet`, `table`, `tabs`, `select`, `dropdown-menu`, `avatar`, `skeleton`, `sonner`/`toast`, `form`).
- [x] **1.4** Create `src/core/config/env.ts` with a Zod schema validating all client/server environment variables (API URL, Socket URL, Better Auth secret/URL, Google/Facebook/Instagram OAuth IDs).
- [x] **1.5** Configure `next.config.ts` with strict HTTP security headers (CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`), image optimization domains, and SEO `robots.ts` / `sitemap.ts` / root `metadata`.

## Phase 2: Core Infrastructure (Providers, Store, API, Reusable Utilities)
- [x] **2.1** Set up Redux Toolkit store in `src/core/store/` with `uiSlice`, `inboxSlice`, and `realtimeSlice`, plus typed `useAppDispatch` and `useAppSelector` hooks.
- [x] **2.2** Set up TanStack Query `QueryClient` and `AppProviders` (`Redux`, `QueryClientProvider`, `MotionConfig reducedMotion="user"`, `Toaster`).
- [x] **2.3** Build functional API client in `src/core/api/client.ts` with standardized error normalization and Zod response validation helper (`parseApiResponse<T>(schema, data)`).
- [x] **2.4** Build reusable pagination utilities (`src/core/utils/pagination.ts`) and Zod `PaginatedResponseSchema` + URL search-param parser.
- [x] **2.5** Create reusable UI, Skeleton & Responsive components in `src/components/`:
  - `motion/`: `FadeIn`, `SlidePanel`, `AnimatedListItem` (GPU-accelerated, butter-smooth)
  - `data-table/`: Generic `<DataTable />` + `<DataTablePagination />` + `<DataTableSkeleton />`
  - `feedback/`: `<EmptyState />`, `<ErrorState />`, `<LoadingSkeleton />` (`CardGridSkeleton`, `InboxSkeleton`, `FormSkeleton`), `<PlanLimitBanner />`
  - `layout/`: Responsive `<AppShell />` (Mobile drawer, Tablet compact sidebar, Desktop full sidebar)

## Phase 3: Better Auth, Social Login & Role-Based Access Control (RBAC)
- [x] **3.1** Configure Better Auth server (`src/core/auth/auth.ts`) and API route (`src/app/api/auth/[...all]/route.ts`) with Email/Password + Social Providers (**Google**, **Facebook**, **Instagram**).
- [x] **3.2** Configure Better Auth client (`src/core/auth/auth-client.ts`) and typed session hook (`useSession`).
- [x] **3.3** Define Role & Permission matrix (`SUPER_ADMIN`, `ADMIN`, `AGENT`) in `src/core/auth/rbac.ts` with pure helper functions (`hasRole`, `getDefaultRouteForRole`, `canAccessRoute`).
- [x] **3.4** Implement `middleware.ts` to protect `(dashboard)` and `(super-admin)` routes, enforce role-based redirects, and block unauthorized access.
- [x] **3.5** Build `src/modules/auth/` (Zod-validated Login & Register forms, Social Login buttons for Google/Facebook/Instagram, `<RoleGate />` component, and `/login`, `/register` pages).

## Phase 3B: International SaaS Public Website & 3D Experience
- [x] **3B.1** Configure `next-themes` (`ThemeProvider`) and reusable `<ThemeToggle />` for Dark & Light mode across public & dashboard layouts.
- [x] **3B.2** Build responsive `<SiteHeader />` (mobile drawer) and `<SiteFooter />` under `(public)/layout.tsx`.
- [x] **3B.3** Build code-split Three.js 3D interactive Neural Core (`Hero3DCanvas` + `Hero3DWrapper`) with WebGL cleanup and theme-aware lighting.
- [x] **3B.4** Build Framer Motion slideable workflow showcase (`FeatureSlider`), Bento capabilities grid, Interactive ROI Calculator (`RoiCalculator`), Security & Guardrails band, and FAQ Accordion (`FaqSection`).
- [x] **3B.5** Build upgraded `/about`, `/pricing` (with Feature Comparison Matrix), and `/contact` (Zod-validated form) pages + SEO `robots.ts` & `sitemap.ts`.

## Phase 4: Dashboard Shell & Realtime Socket.IO Integration
- [x] **4.1** Build `(dashboard)/layout.tsx` with role-aware navigation sidebar, top header (user menu, role badge, `EN`/`BN` toggle, notifications), and animated mobile drawer.
- [x] **4.2** Implement `SocketProvider` (`src/core/providers/socket-provider.tsx`) connecting to the Socket.IO Realtime Server, syncing connection state, agent presence, typing indicators, and live inbox events into Redux + TanStack Query cache invalidation.

## Phase 5: Unified Inbox & Human Takeover Module (`/inbox`)
- [x] **5.1** Create `src/modules/inbox/` schemas (Zod), API functions, and TanStack Query hooks (`useThreadsInfinite`, `useMessagesInfinite`, `useTakeoverMutation`, `useHandbackMutation`, `useSendReplyMutation`).
- [x] **5.2** Build Thread List panel with channel filters (WhatsApp, Messenger, Instagram), mode filters (`AI`, `HUMAN`, `ESCALATED`), and search.
- [x] **5.3** Build Message Stream panel with Framer Motion message transitions, delivery status indicators, customer image previews, and Vision Match product cards.
- [x] **5.4** Build Human Takeover & Handback bar:
  - "Take Ownership" button -> acquires server-side `HUMAN` lock and pauses AI.
  - Reply composer (broadcasts typing indicator, blocks AI while composing) + Internal Notes tab.
  - "Handback to AI" button for authorized users.

## Phase 6: Business Admin Modules
- [x] **6.1** **Channels (`/channels`):** Connect/manage WhatsApp Business, Facebook Pages, and Instagram DM accounts; display status & encrypted token health.
- [x] **6.2** **Product Catalog (`/catalog`):** Paginated `<DataTable />` for products & categories, Active/Inactive status toggle, Zod-validated create/edit modal, and image upload integration.
- [x] **6.3** **Knowledge Base (`/knowledge-base`):** Paginated FAQ & Policy manager with Zod validation and vector-sync status indicators.
- [x] **6.4** **AI Settings (`/ai-settings`):** Configure `BN`/`EN` tone, custom instructions, confidence/escalation thresholds, and live monthly AI quota usage meter.
- [x] **6.5** **Team & RBAC (`/team`):** Paginated member list, invite agent modal, role assignment (`ADMIN` / `AGENT`), and member removal.
- [x] **6.6** **Billing & Plans (`/billing`):** Plan comparison (`Starter` / `Pro` / `Biz`, Monthly/Yearly), SSLCommerz/MFS & International checkout triggers, paginated invoice table, and PDF invoice download.

## Phase 7: Super Admin Portal (`/super-admin/*`)
- [x] **7.1** Build `(super-admin)/layout.tsx` and navigation.
- [x] **7.2** **Tenants (`/super-admin/tenants`):** Paginated tenant & subscription management table with search, status filters, and audited support access trigger.
- [x] **7.3** **Plan Config (`/super-admin/plans`):** Zod-validated editor for plan limits (channels, agents, AI quota) and pricing tiers.
- [x] **7.4** **Platform Health (`/super-admin/health`):** System usage overview, queue/worker health indicators, and error rate metrics.
- [x] **7.5** **Audit Logs (`/super-admin/audit-logs`):** Paginated viewer for `activity_logs` (takeovers, handbacks, billing events, Super Admin support access).

## Phase 8: Testing, Polish & Verification
- [x] **8.1** Verify all forms reject invalid inputs via Zod schemas and display accessible inline errors.
- [x] **8.2** Test Role-Based Login & Middleware redirects for `SUPER_ADMIN`, `ADMIN`, and `AGENT` accounts (including Google, Facebook, and Instagram social login flows).
- [x] **8.3** Verify pagination state (page, limit, filters) syncs cleanly with URL params and TanStack Query cache.
- [x] **8.4** Test Framer Motion transitions and ensure `prefers-reduced-motion` is respected.
- [x] **8.5** Run `npm run typecheck`, `npm run lint`, and `npm run build` with zero errors.
