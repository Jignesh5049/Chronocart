# ChronoCart

An interactive luxury watch **portfolio concept** built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Zustand**, **Web Audio API**, and **Three.js / React Three Fiber**.

> Portfolio project only — checkout, sign-in, and commissions are simulated client-side.

## Standout Interactive Features

- **Live Flying Tourbillon Hero (`/`)** — Precision SVG watch displaying real local time with an authentic **28,800 vph (8 beats/sec)** sweeping second hand, oscillating balance wheel, 3D pointer tilt, **Night Lume** (Super-LumiNova mode), an optical **Watchmaker’s Loupe** magnifier, and optional **Web Audio synthesized escapement ticking** (no audio files required).
- **Calibre Lab (`/#calibre`)** — Scroll-linked and slider-controlled **6-layer isometric exploded view** of Calibre CC-T01 with animated gears, Côtes de Genève mainplate stripes, ruby jewel pivots, and layer-by-layer alloy/tolerance specs.
- **Bespoke Atelier (`/#atelier`)** — Live watch configurator across 4 case metals, 4 dial finishes, 4 straps, and 3 complications with a **3D flip to the sapphire exhibition caseback** displaying your custom curved engraving around a spinning gold rotor. Commissions add directly to the persistent cart.
- **Storefront Flows** — Searchable/filterable catalog (`/shop`), static-generated product detail pages with lightbox and 3D viewer (`/product/[id]`), persistent cart drawer & `/cart` (`CHRONO10` demo promo), simulated checkout (`/checkout`), and saved wishlist/demo account (`/account`).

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
├── app/          # App Router routes (/, /shop, /product/[id], /cart, /checkout, /account)
├── components/   # Live watch dial, Calibre Lab, Bespoke Atelier, UI, layout, product, cart
├── data/         # Seed watch catalog and lookup helpers
├── hooks/        # useHasMounted (hydration) & useEscapementAudio (Web Audio synthesizer)
├── lib/          # Class merging, currency/date formatters, motion variants
├── store/        # Persisted Zustand stores (cart, wishlist)
└── types/        # Shared TypeScript interfaces
```
