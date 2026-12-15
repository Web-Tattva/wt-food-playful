# wt-food-playful

Web Tattva foundation template for the **Food, Menu & Ordering** family in the **Playful Illustrated** style.

**Demo niche:** Sugar & Crumb Bakehouse — an artisan bakery & cafe in Indiranagar & Koramangala, Bengaluru (INR prices).

## Features

- **Pages:** Home (`/`), Menu (`/menu`), Offers (`/offers`), Reserve a Table (`/reserve`), Our Story (`/story`), Gallery (`/gallery`), Locations & Hours (`/locations`), Contact (`/contact`), Printable QR Menu (`/qr-menu`), FAQ (`/faq`), Legal (`/legal/[slug]`).
- **Interactive Menu & Ordering:** Sticky category tabs, Veg / Non-Veg / Eggless filters, Bestseller / Spicy / New tag filters, live search, item quick-view modal with size/variant picker & kitchen notes, and bouncy add-to-cart micro-animations.
- **WhatsApp Cart Drawer:** Global bag drawer with Delivery / Counter Pickup toggle, quantity controls, customer details, and formatted WhatsApp order builder (no online payment).
- **Food Family Blocks:** FSSAI dietary markers, Swiggy / Zomato partner buttons, live IST "Currently Closed" banner from opening hours, table reservation form (`R-XXXXX`), and printable QR-menu table tent generator.
- **Playful Illustrated Motion:** Hand-drawn SVG doodles, Lottie rising steam & sprinkles (`lottie-react`), and Framer Motion (`motion/react` `LazyMotion`) springs — all gated by `HeavyEffect` and disabled automatically when `features.lite`, `prefers-reduced-motion`, or `saveData` is active.
- **Theme Presets:** 3 colour presets (`berry`, `matcha`, `citrus`) and 2 font pairings (`playful`, `editorial`).

## Setup

```bash
pnpm install
pnpm dev
```

## Verification & Build

```bash
pnpm validate   # zod schema + cross-file content checks
pnpm lint       # ESLint
pnpm typecheck  # Next.js typegen + tsc --noEmit
pnpm build      # Static export to out/
pnpm preview    # Serve out/ locally
```

## Screenshots

Playwright / headless browser was not installed in this build environment, so `docs/screenshots/` (`desktop-home.png`, `mobile-menu.png`, `cart-drawer.png`) should be captured locally after running `pnpm build && pnpm preview`.
