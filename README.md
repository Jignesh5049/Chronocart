# ChronoCart

<p align="center">
	<strong>Luxury watch e-commerce frontend</strong><br />
	Built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Zustand.
</p>

<p align="center">
	<a href="#overview">Overview</a> •
	<a href="#tech-stack">Tech Stack</a> •
	<a href="#quick-start">Quick Start</a> •
	<a href="#environment-variables">Environment Variables</a> •
	<a href="#security">Security</a> •
	<a href="#deployment">Deployment</a>
</p>

---

## Overview

ChronoCart is a premium frontend experience for a watch catalog and shopping journey.
It focuses on cinematic visuals, smooth interactions, and a modular component architecture.

### Highlights

- Premium, responsive storefront UI
- Product listing and product detail flows
- Wishlist and cart state management with Zustand
- Motion-driven UX using Framer Motion
- Optimized media rendering with Next Image
- Ready-to-extend architecture for payments, analytics, and APIs

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 |
| UI Runtime | React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| State | Zustand |
| 3D Dependencies | Three.js, React Three Fiber, Drei |
| Linting | ESLint (Next config) |

---

## Project Architecture

```text
src/
	app/          # Route segments, pages, root layout
	components/   # Feature and shared UI components
	data/         # Local product data and content models
	lib/          # Utilities and helper functions
	store/        # Zustand stores (cart, wishlist)
	types/        # TypeScript domain contracts
```

### Design Principles

- Keep components focused and composable
- Keep domain types centralized in `src/types`
- Prefer pure helper functions in `src/lib`
- Keep UI state local unless shared cross-page
- Keep global/shared state in Zustand stores

---

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### Install

```bash
npm install
```

### Configure Environment

Linux/macOS:

```bash
cp .env.local.example .env.local
```

Windows PowerShell:

```powershell
Copy-Item .env.local.example .env.local
```

### Run Development Server

```bash
npm run dev
```

Open: `http://localhost:3000`

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run lint checks |

---

## Environment Variables

Reference file: `.env.local.example`

| Variable | Scope | Required | Description |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Client + Server | Yes | Canonical base URL |
| `NEXT_PUBLIC_SITE_NAME` | Client + Server | Yes | Brand/site name |
| `NEXT_PUBLIC_GA_ID` | Client + Server | No | Google Analytics ID |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Client + Server | No | Stripe publishable key |
| `STRIPE_SECRET_KEY` | Server only | No | Stripe secret key |

### Environment Rules

- Never commit real credentials.
- Any variable prefixed with `NEXT_PUBLIC_` is exposed to the browser.
- Server secrets must never be read in client components.

---

## Security

A static scan was run for common secret patterns:

- API keys, tokens, passwords
- private keys
- database/auth connection strings
- cloud/service secret patterns

### Result

- No hardcoded real credentials were found in source files.
- Placeholder examples exist only in `.env.local.example`.

### Recommended Hardening

1. Add CI secret scanning (for example, gitleaks/trufflehog).
2. Add branch protection requiring lint + build checks.
3. Add dependency audit in CI (`npm audit --production`).

---

## Quality Standards

Before merging changes:

1. `npm run lint`
2. `npm run build`
3. Verify responsive behavior on mobile + desktop
4. Verify cart/wishlist behavior for regressions

---

## Deployment

ChronoCart can be deployed on Vercel or any Node.js host that supports Next.js.

### Production Checklist

1. Set production environment variables.
2. Build with `npm run build`.
3. Start with `npm run start`.
4. Confirm metadata, canonical URLs, and social preview data.

---

## Contributing

### Branch Strategy

- `feature/<scope>` for new features
- `fix/<scope>` for bug fixes
- `chore/<scope>` for maintenance

### Commit Style (recommended)

- `feat: ...`
- `fix: ...`
- `chore: ...`
- `refactor: ...`
- `docs: ...`

---
