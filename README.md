# ChronoCart

Frontend e-commerce storefront for a luxury watch catalog, built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Zustand**, and **Three.js / React Three Fiber**.

## Features

- **Home (`/`)** — Editorial hero, featured collection, brand story, horizontal collection showcase, craftsmanship steps, and collector reviews.
- **Shop (`/shop`)** — Search, category filtering, max-price slider, sorting, and grid/wide view toggles synced with URL query parameters.
- **Product Detail (`/product/[id]`)** — Static-generated watch pages with image lightbox, interactive 360° 3D watch preview, full specifications, and computed review breakdown.
- **Cart (`/cart`) & Drawer** — Persistent Zustand cart (`localStorage`) with quantity controls and demo promo code (`CHRONO10`).
- **Checkout (`/checkout`)** — Multi-step simulated checkout flow (no real payments processed).
- **Account (`/account`)** — Saved wishlist synced via `localStorage`, plus demo sign-in, order history, and profile views (supports `?tab=wishlist`).
- **About (`/about`) & Contact (`/contact`)** — Atelier heritage timeline, watchmakers, showroom details, and a simulated inquiry form.

## Getting Started

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint

## Project Structure

```text
src/
├── app/          # Next.js App Router pages & root layout
├── components/   # UI primitives, layout, cart drawer, product, and home sections
├── data/         # Seed watch catalog and lookup helpers
├── hooks/        # Client hydration helper (useHasMounted)
├── lib/          # Class merging, currency/date formatters, motion variants
├── store/        # Persisted Zustand stores (cart, wishlist)
└── types/        # Shared TypeScript interfaces
```

## Notes

- All checkout, sign-in, newsletter, and contact submissions are simulated client-side.
- Product photography is loaded from Unsplash (`images.unsplash.com`, configured in `next.config.js`).
