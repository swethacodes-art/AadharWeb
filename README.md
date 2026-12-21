# RailReserve — Railway Ticket Booking System Using Aadhaar

> **Academic Prototype Notice:** This project is a proposed academic prototype demonstrating a secure, privacy-first railway ticket booking workflow with identity assurance. It is **not** an official IRCTC or UIDAI application.

---

## What Has Been Built So Far (Phase 1)

Phase 1 implements the authentication, session security, profile management, and audit-logging foundation using **Next.js (App Router, TypeScript)**, **Tailwind CSS v4**, and **Prisma ORM with SQLite**.

### Features Completed
- **User Registration (`/register`)**: Full name, email, 10-digit Indian mobile number validation, live password-strength checklist, and Zod schema validation.
- **User Sign-In (`/login`)**: Email/password login with show/hide toggle, error handling, and one-click **Demo Passenger** / **Demo Admin** quick-fill buttons.
- **Password & Session Security**:
  - Salted `bcryptjs` password hashing (12 rounds) — passwords are never stored in plain text.
  - Signed JWT sessions stored in `HTTP-only`, `SameSite=Lax` cookies (`railreserve_session`).
  - Edge-safe JWT verification ([src/lib/session.ts](src/lib/session.ts)) separated from Node-only `bcryptjs`/`prisma` helpers ([src/lib/auth.ts](src/lib/auth.ts)).
  - Route protection and role-based access control (`PASSENGER`, `ADMIN`) via [src/middleware.ts](src/middleware.ts).
- **Protected Passenger Dashboard (`/dashboard`)**:
  - Displays account details, role badge, and current identity-verification status (ready for Phase 2).
  - **Saved Co-Passengers Manager** (`GET`/`POST`/`DELETE /api/profile/passengers`) to reduce repetitive data entry during bookings.
  - **Security Audit Log** showing recent account events (`REGISTER`, `LOGIN_SUCCESS`, `LOGIN_FAILED`, `LOGOUT`, `PASSENGER_ADDED`, `PASSENGER_REMOVED`).
- **Database Schema & Seeding**:
  - Models: `User`, `VerificationRecord`, `SavedPassenger`, `AuditLog` ([prisma/schema.prisma](prisma/schema.prisma)).
  - Seed script ([prisma/seed.ts](prisma/seed.ts)) populates two demo accounts and sample co-passengers.

### Demo Accounts (Seeded Locally)
| Role | Email | Password |
| :--- | :--- | :--- |
| **Passenger** | `passenger@railreserve.in` | `Passenger@123` |
| **Admin** | `admin@railreserve.in` | `Admin@123` |

---

## Privacy & Data Minimization Commitments
- Raw Aadhaar numbers, OTPs, and biometric data are **never** stored in the database.
- Identity verification (Phase 2) will persist only explicit consent metadata, a non-reversible provider reference token, and a masked identifier (e.g., `XXXX-XXXX-1234` or alternative ID last 4).
- Alternative ID verification (Passport, Voter ID, PAN, Driving License) will be supported so users are not silently excluded if Aadhaar verification is unavailable.

---

## Tech Stack
- **Frontend & Server:** Next.js 15 (App Router, TypeScript), React 19, Tailwind CSS v4, Lucide Icons
- **Validation & Security:** Zod, `bcryptjs`, `jose` (JWT)
- **Database & ORM:** SQLite (local dev) via Prisma ORM v6 (swappable to PostgreSQL for cloud deployment)
- **CI:** GitHub Actions (`.github/workflows/ci.yml`) runs type-check, Prisma generation, and `next build` on pushes and PRs to `main`

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Generate Prisma client, push SQLite schema, and seed demo accounts
npx prisma generate
npx prisma db push
npm run db:seed

# 4. Start the development server
npm run dev
```

Open `http://localhost:3000`.

### Production Build Check
```bash
npx prisma generate
npm run build
```

---

## Deployment Note (GitHub Pages vs. Full-Stack Hosting)

**GitHub Pages only serves static HTML/CSS/JS.** Because this app relies on server-side Next.js API routes (`/api/auth/*`, `/api/profile/passengers`), middleware, HTTP-only cookies, and a relational database (SQLite/Prisma), the full interactive app cannot run directly on GitHub Pages.

### Recommended Free Full-Stack Hosts
- **Vercel + Neon / Supabase (PostgreSQL):** Best fit for Next.js App Router. Switch Prisma `provider` from `sqlite` to `postgresql` and set `DATABASE_URL` and `JWT_SECRET` in the host's environment variables.
- **Render / Railway:** Supports running `next start` as a Node web service with a managed PostgreSQL database (or persistent disk for SQLite).

---

## Future Plans (Roadmap)

- **Phase 2 — Identity Verification Gateway (`src/lib/aadhaar/`)**
  - Pluggable `AadhaarProvider` adapter supporting real UIDAI / API Setu / KYC sandbox endpoints via `.env`, with a clearly labelled Academic Sandbox mode by default.
  - Explicit informed-consent screen, simulated OTP outcomes (`Success`, `Invalid OTP`, `Service Unavailable`), and **Alternative ID fallback** (Passport, Voter ID, PAN, Driving License).
- **Phase 3 — Train Search, Availability & Reservation Engine**
  - Seeded Indian Railways stations, trains, routes, schedules, and seat inventory.
  - Search by source, destination, date, class (`SL`, `3A`, `2A`, `1A`, `CC`), and quota (`GENERAL`, `TATKAL`, `LADIES`, `SENIOR_CITIZEN`).
  - Atomic booking transactions with dynamic fare calculation, `CONFIRMED` / `RAC` / `WAITLIST` allocation, and cancellation with refund-status tracking.
- **Phase 4 — Payment Sandbox, E-Ticket/PNR & Admin Portal**
  - Pluggable `PaymentProvider` (built-in UPI / Card / NetBanking sandbox + Razorpay test-mode `.env` hook).
  - 10-digit PNR generation, printable/PDF-ready e-ticket with QR code, and public `/pnr` status lookup.
  - Role-based `/admin` dashboard for trains/schedules/inventory CRUD, support ticket queue, and global audit log viewer.
