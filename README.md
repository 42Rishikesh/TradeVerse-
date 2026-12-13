# TradeVerse — Global B2B Import–Export Marketplace

TradeVerse is a full-stack B2B import–export marketplace built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Drizzle ORM**, and **SQLite**. It connects global buyers and verified suppliers through multi-criteria product discovery, Request for Quotation (RFQ) bidding, order checkout, direct messaging, and role-based dashboards.

---

## Key Features

- **Marketplace Discovery & Filtering**
  - Unified catalog search across products, suppliers, and companies.
  - Multi-faceted filtering by category, country/location, price range, minimum order quantity (MOQ), and supplier verification tier.
  - **TradeVerse Lens** visual product search (`/api/search/visual`) to discover matching catalog items from product images.
  - Multi-language UI translation and multi-currency display preferences.

- **RFQ Marketplace & Checkout**
  - Buyers can submit Requests for Quotation (RFQs) and compare incoming supplier quotes.
  - Integrated order checkout workflow with order tracking and downloadable invoice routes.
  - Wishlist management and unified header notifications/messaging alerts.

- **Role-Based Dashboards**
  - **Buyer Panel (`/buyer`)**: Manage saved products, active RFQs, orders, and procurement spend metrics.
  - **Supplier Panel (`/supplier`)**: Manage product listings, incoming buyer inquiries, order fulfillment, store profile, and analytics charts.
  - **Admin Panel (`/admin`)**: Platform-level moderation, analytics, and user/catalog oversight.
  - Supports single-role (`buyer`, `supplier`, `admin`) and dual-role (`both`) accounts with route-level protection.

- **Authentication & Verification**
  - Email or mobile sign-in with `bcryptjs` password hashing and HS256 JWT (`jose`) session cookies.
  - OTP verification flows for new account registration and password recovery.
  - Input validation across API endpoints using `zod`.

- **Trade Services**
  - Dedicated service guides and pages covering quality inspection, international certification, logistics & shipping, warehousing, customs clearance, and trade insurance.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework & UI** | Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS 4, Motion, Lucide React, Recharts |
| **State & Validation** | TanStack React Query 5, Zustand 5, Zod 4 |
| **Database & ORM** | SQLite (`better-sqlite3`), Drizzle ORM (`drizzle-kit`) |
| **Auth & Security** | `jose` (JWT), `bcryptjs`, Next.js proxy middleware |
| **Testing & Tooling** | Vitest, React Testing Library, Playwright, ESLint, Docker |

---

## Project Structure

```text
tradeverse/
├── src/
│   ├── app/
│   │   ├── (auth)/          # Login, Register, Forgot Password pages
│   │   ├── (dashboard)/     # Buyer, Supplier, Admin panels & Messages
│   │   ├── (public)/        # Home, Products, Suppliers, RFQs, Checkout, Trade Services
│   │   └── api/             # REST endpoints (auth, products, suppliers, rfqs, orders, search, admin)
│   ├── components/          # Reusable UI, layout, home, product, supplier & chart components
│   ├── lib/                 # Auth, OTP, Drizzle schema/seed, stores, filters, i18n, validations
│   └── proxy.ts             # Route protection & role-based access control
├── __tests__/               # Vitest unit & component test suites
├── e2e/                     # Playwright end-to-end tests
├── public/                  # Static assets & product/hero media
├── Dockerfile               # Container image configuration
└── docker-compose.yml       # Local container orchestration
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and set your own configuration values:

```bash
cp .env.example .env.local
```

Update `JWT_SECRET` and any optional environment variables in `.env.local` before starting the app.

### 3. Push Database Schema & Seed Data

```bash
npm run db:push
npm run db:seed
```

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the project |
| `npm run db:push` | Push Drizzle schema changes to SQLite |
| `npm run db:seed` | Seed initial catalog and sample marketplace data |
| `npm run test` | Run Vitest unit & component tests |
| `npm run test:e2e` | Run Playwright end-to-end tests |

---

## Docker

To run TradeVerse using Docker Compose:

```bash
docker compose up --build
```

The application will be available at [http://localhost:3000](http://localhost:3000).
