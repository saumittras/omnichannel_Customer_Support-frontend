# OmniAI — Frontend & Dashboard Technical Specification

**Project:** OmniAI (Multi-Tenant AI Omnichannel Customer Support SaaS)  
**Parent Spec:** [TECHNICAL_REQUIREMENTS.md](../TECHNICAL_REQUIREMENTS.md)  
**System Design:** [omni-ai-system-design.jpeg](../omni-ai-system-design.jpeg)

---

## 1. Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router, TypeScript) | SSR/RSC, routing, RBAC middleware, API integration |
| **Styling & UI** | Tailwind CSS + `shadcn/ui` | Design system, accessible primitives, responsive dashboard |
| **Animations** | Framer Motion | Page transitions, drawer/modal motion, inbox state & micro-interactions |
| **Authentication** | Better Auth (`better-auth`) | Session management, Email/Password, Social Login (**Google, Facebook, Instagram**), RBAC |
| **Server State** | TanStack Query (`@tanstack/react-query`) | Data fetching, caching, optimistic updates, pagination (`keepPreviousData` / infinite scroll) |
| **Client State** | Redux Toolkit (`@reduxjs/toolkit`) | Global UI state, active inbox filters, Socket.IO connection/presence state, takeover locks |
| **Validation** | Zod (`zod`) | Schema validation for forms, API payloads/responses, URL search params, and env vars |
| **Realtime** | `socket.io-client` | Live Unified Inbox messages, agent presence, typing indicators, takeover/handback sync |
| **Forms** | React Hook Form + `@hookform/resolvers/zod` | Type-safe, reusable form handling |

---

## 2. Modular Architecture & Folder Structure

The frontend follows a **feature-based modular architecture** with strict separation between shared core utilities and domain modules. All logic is written in a **functional, composable, and reusable** style.

```text
frontend/
├── src/
│   ├── app/                          # Next.js App Router (routes & layouts only)
│   │   ├── (auth)/                   # Public auth routes (login, register, social callback, role-select)
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   └── error/page.tsx
│   │   ├── (dashboard)/              # Protected Tenant Workspace (Business Admin & Support Agent)
│   │   │   ├── layout.tsx            # Sidebar, Topbar, Socket.IO provider, Plan-limit banner
│   │   │   ├── inbox/page.tsx        # Unified Inbox (AI/Human threads, takeover, notes)
│   │   │   ├── channels/page.tsx     # Meta Channels (WhatsApp, Messenger, Instagram)
│   │   │   ├── catalog/page.tsx      # Products & Categories (Active/Inactive, images)
│   │   │   ├── knowledge-base/page.tsx # KB FAQs & Policies
│   │   │   ├── ai-settings/page.tsx  # Tone, BN/EN instructions, Quota meter
│   │   │   ├── team/page.tsx         # Tenant Members & RBAC
│   │   │   └── billing/page.tsx      # Plan selection, SSLCommerz/Intl checkout, Invoices
│   │   ├── (super-admin)/            # Protected Platform Owner Portal
│   │   │   ├── layout.tsx
│   │   │   ├── tenants/page.tsx      # Manage Tenants & Subscriptions
│   │   │   ├── plans/page.tsx        # Plan Limits & Pricing Config
│   │   │   ├── health/page.tsx       # Platform Usage & Health
│   │   │   └── audit-logs/page.tsx   # Audited Support Access & Activity Logs
│   │   └── api/auth/[...all]/route.ts # Better Auth handler
│   │
│   ├── core/                         # Shared infrastructure & functional utilities
│   │   ├── api/                      # Typed fetch/axios client, error normalizer, pagination helpers
│   │   ├── auth/                     # Better Auth client/server config, RBAC guards, role redirects
│   │   ├── config/                   # Zod-validated env schema & navigation config
│   │   ├── providers/                # QueryClientProvider, Redux Provider, SocketProvider, ThemeProvider
│   │   ├── store/                    # Redux Toolkit store & root slices (uiSlice, inboxSlice, realtimeSlice)
│   │   └── utils/                    # Pure reusable functions (formatters, pagination, debounce, cn)
│   │
│   ├── components/                   # Reusable UI & shared domain-agnostic components
│   │   ├── ui/                       # shadcn/ui primitives
│   │   ├── motion/                   # Reusable Framer Motion wrappers (FadeIn, SlidePanel, AnimatedList)
│   │   ├── data-table/               # Reusable paginated DataTable + PaginationControls
│   │   ├── forms/                    # Reusable Zod-bound form fields & submit buttons
│   │   └── feedback/                 # EmptyState, ErrorBoundary, LoadingSkeleton, PlanLimitBanner
│   │
│   └── modules/                      # Self-contained domain modules
│       ├── auth/                     # Login/Register forms, Social buttons (Google, FB, IG), Role guard UI
│       ├── inbox/                    # Thread list, Message stream, Takeover/Handback bar, Internal notes
│       ├── channels/                 # Channel connect cards, status badges, token/webhook status
│       ├── catalog/                  # Product/Category CRUD, image uploader, Active/Inactive toggle
│       ├── knowledge-base/           # KB editor, FAQ/Policy list, sync status
│       ├── ai-settings/              # BN/EN tone config, quota progress bar, upsell trigger
│       ├── billing/                  # Plan cards (Starter/Pro/Biz), gateway checkout, invoice table
│       ├── team/                     # Invite member modal, role selector, member table
│       └── super-admin/              # Tenant table, plan config editor, platform metrics, audit viewer
│
├── middleware.ts                     # Route protection & Role-Based access enforcement
├── FRONTEND_SPEC.md
└── TODO.md
```

---

## 3. Authentication, Social Login & RBAC Specification

### 3.1 Better Auth & Social Providers
- **Auth Engine:** Better Auth (`better-auth`) mounted at `/api/auth/[...all]`.
- **Login Methods:**
  - Email + Password (Zod-validated).
  - Social OAuth Providers: **Google**, **Facebook**, and **Instagram** (via Meta/Instagram OAuth configuration).
- **Session Security:**
  - HTTP-only secure cookies.
  - Server-derived `userId`, `role`, and `tenantId` — **never** accepted from client query/body parameters.

### 3.2 Role-Based Authentication & Routing (`RBAC`)
Three system roles aligned with the OmniAI SRS:

| Role | Identifier | Allowed Routes | Default Landing Route |
| :--- | :--- | :--- | :--- |
| **Platform Owner** | `SUPER_ADMIN` | `/super-admin/*` | `/super-admin/tenants` |
| **Business Admin / Owner** | `ADMIN` | `/inbox`, `/channels`, `/catalog`, `/knowledge-base`, `/ai-settings`, `/team`, `/billing` | `/inbox` |
| **Support Agent** | `AGENT` | `/inbox` (Unified Inbox, Takeover, Notes only) | `/inbox` |

- **Middleware Enforcement (`middleware.ts`):**
  - Unauthenticated users -> redirect to `/login` (with `callbackUrl`).
  - Authenticated users accessing unauthorized role routes -> redirect to their role's default landing route or `/403`.
- **Component-Level Guard (`<RoleGate allowedRoles={[...]} />`):**
  - Reusable functional wrapper to conditionally render admin-only actions (e.g., Billing, AI Settings, Channel Disconnect).

---

## 4. State Management, Data Fetching & Pagination

### 4.1 TanStack Query (Server State)
- **Query Keys Factory:** Each module defines a typed query key factory (e.g., `catalogKeys.list(filters)`).
- **Zod Runtime Parsing:** API responses are validated through Zod schemas in each module's `api.ts` before entering the query cache.
- **Standardized Pagination Pattern:**
  - **Table/List Pagination (Catalog, KB, Team, Invoices, Tenants, Audit Logs):**
    - URL-synced query params (`?page=1&limit=20&search=...&status=...`) validated by Zod.
    - Shared `PaginatedResponseSchema<T>` (`items`, `total`, `page`, `limit`, `totalPages`).
    - Reusable `<DataTablePagination />` component with page size selector and prev/next/page-jump controls.
  - **Cursor/Infinite Pagination (Unified Inbox Threads & Messages):**
    - `useInfiniteQuery` for scrolling older conversation messages and loading thread lists smoothly.

### 4.2 Redux Toolkit (Client & Realtime State)
Used strictly for cross-component client state that does not belong in server cache:
- `uiSlice`: Sidebar collapsed state, active modals/drawers, theme/language preference (`EN` / `BN`).
- `inboxSlice`: Selected `conversationId`, draft message text, composing lock indicator, channel/mode filters (`ALL`, `AI`, `HUMAN`, `ESCALATED`).
- `realtimeSlice`: Socket.IO connection status, active agents viewing each thread (presence), typing indicators.

---

## 5. Key Dashboard Modules & Functional Requirements

1. **Unified Inbox (`/inbox`):**
   - Split-pane layout: Filterable/paginated thread list (WhatsApp / Messenger / Instagram badges) + live message stream + customer/catalog side panel.
   - **Takeover / Handback Control:** One-click "Take Ownership" (`HUMAN` lock) that immediately pauses AI, broadcasts lock state via Socket.IO, and enables reply + internal notes; authorized "Handback to AI" button to resume `AI` mode.
   - **Visual Match Card:** Displays customer-uploaded images alongside matched catalog product (Name, Price, Stock, URL) or escalation alert.
2. **Channels (`/channels`):** Connect/disconnect WhatsApp Business, Facebook Pages, and Instagram DM accounts; display webhook & token health.
3. **Product Catalog (`/catalog`):** Paginated table & grid view, `Active`/`Inactive` toggle (only active items are searchable by Vision AI), Cloudinary/Object Storage image upload, Zod-validated forms.
4. **Knowledge Base (`/knowledge-base`):** Manage approved FAQs and policies used for tenant-scoped RAG vector search.
5. **AI Settings (`/ai-settings`):** Configure `BN`/`EN` tone and custom instructions, view monthly AI quota usage bar, and surface upgrade prompts when near/at limit.
6. **Billing & Plans (`/billing`):** Compare `Starter` / `Pro` / `Biz` plans (Monthly/Yearly), initiate checkout via SSLCommerz/MFS or international provider, view paginated payment history, and download PDF invoices.
7. **Super Admin (`/super-admin/*`):** Tenant & subscription management, global plan limits/pricing editor, platform health metrics, and audited support access logs.

---

## 6. UI/UX, Performance, Responsiveness, SEO & Security Standards

### 6.1 Skeletons & Loading Animations
- Every async view, table, card grid, and inbox thread must render a tailored **Skeleton Loader** (`<DataTableSkeleton />`, `<InboxSkeleton />`, `<CardGridSkeleton />`, and Next.js `loading.tsx` files) during initial load or route transitions.
- Smooth shimmer/pulse animations paired with Framer Motion `<FadeIn>` when resolved data replaces skeletons.

### 6.2 Responsive Design (Mobile, Tablet, Desktop)
- **Mobile (`< 768px`):** Collapsible slide-out navigation drawer, single-pane Unified Inbox (toggle between Thread List and Active Chat), stacked cards, horizontal-scroll-safe tables.
- **Tablet (`768px – 1024px`):** Compact icon/collapsible sidebar, 2-column grids, responsive split views.
- **Desktop (`>= 1024px`):** Full sidebar + 3-pane Unified Inbox (Threads | Chat | Customer & Vision Match Panel).

### 6.3 Performance, Optimization & SEO
- **SEO-Friendly:** App Router `metadata` / `generateMetadata` on all pages, OpenGraph/Twitter meta tags, `robots.ts`, and `sitemap.ts` for public/auth routes, with `noindex` on private dashboard/admin routes.
- **Super Fast & Butter-Smooth:**
  - Server Components by default; `'use client'` pushed down to leaf interactive components.
  - Code-splitting via `next/dynamic` for heavy modals, charts, and editors.
  - `next/image` for all product and media assets.
  - GPU-composited Framer Motion animations (`opacity`, `transform`) with `<MotionConfig reducedMotion="user">`.

### 6.4 High Security Controls
- **HTTP Security Headers (`next.config.ts`):** `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
- **Zero-Trust Client Hygiene:** Never expose secrets in `NEXT_PUBLIC_*`, never trust client `tenantId` or `role`, sanitize/validate all inputs & API responses with Zod, and use HTTP-only cookies via Better Auth.

## 7. International SaaS Public Experience & Conversion Architecture

To meet international SaaS standards (benchmarked against Intercom Fin, Zendesk AI, and Crisp), the public site (`(public)/`) includes:

1. **Home Page (`/`):**
   - **Outcome-Led Hero + Auto-Playing 6-Slide Image Carousel (`HeroImageCarousel`):** Value proposition, dual CTAs (`Start Free Trial` + `Book a Demo`), and a 6-slide auto-playing/swipeable glassmorphic carousel with clickable bottom markers.
   - **Social Proof & Metrics Bar (`SocialProofBar`):** Partner/industry logos + key KPIs (`78%+` Auto-Resolution, `< 2.1s` Response, `EN/BN` Native, `100%` Tenant Isolation).
   - **Interactive Live AI Sandbox (`LiveAiPlayground`):** Embedded chat playground where visitors test Bengali price queries, Instagram photo matching, and Human Takeover (`HUMAN` lock) live.
   - **Slideable Framer Motion Workflow Showcase (`FeatureSlider`):** Interactive drag/click carousel detailing Ingestion, Bilingual RAG & Vision Match, Human Takeover, and Metering/Billing.
   - **Bento Capabilities Grid (`CapabilitiesBento`):** Modular glassmorphic cards covering Autonomous Resolution, Vision Catalog Match, Server-Side Human Lock, and Zero-Hallucination Guardrails.
   - **Industry Use-Case Tabs (`IndustryUseCases`):** Interactive vertical tabs (E-Commerce, Electronics, Clinics, Multi-Brand Agencies).
   - **Legacy Helpdesks vs. OmniAI Comparison (`ComparisonSection`):** Side-by-side capability matrix.
   - **Interactive ROI Calculator (`RoiCalculator`):** Slider for monthly conversation volume calculating agent hours saved and estimated cost savings.
   - **Customer Testimonials (`TestimonialsSection`):** Real-world impact cards with resolution badges.
   - **Zero-Trust Security & Guardrails Band (`SecurityGuardrails`):** Explains AES encryption at rest, server-derived `tenantId`, and confidence-gate escalation.
   - **FAQ Accordion (`FaqSection`) & Final CTA:** Interactive Framer Motion FAQ + conversion CTA.
2. **About Us (`/about`):** Mission, architectural pillars, operational metrics, and security commitments.
3. **Pricing (`/pricing`):** `Starter` / `Pro` / `Biz` plans with `Monthly`/`Yearly` toggle, full **Feature Comparison Matrix**, and billing FAQ (SSLCommerz/MFS + International).
4. **Contact (`/contact`):** Multi-region support details + Zod-validated inquiry form.
5. **Global Dark / Light Mode:** `next-themes` (`attribute="class"`, `enableSystem`) with `<ThemeToggle />` across public and dashboard headers.
