# wt-food-playful: Food, Menu & Ordering, "Playful Illustrated"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base). It covers the **Food, Menu & Ordering** family in the **Playful Illustrated** style: warm cream surfaces, bouncy rounded corners, hand-drawn SVG doodles, Lottie rising steam and sprinkles, and Framer Motion (`motion/react` via `LazyMotion`) spring micro-interactions.

Signature moment: **Illustrated hand-drawn menu with Lottie steam, sprinkles, and bouncy add-to-cart**.

The demo is a fictional artisan bakery in Bengaluru (**Sugar & Crumb Bakehouse**, INR prices). Client sites and other niches are made by editing only `content/*.json`, `data/*.json`, `public/images/`, and the theme tokens.

Frontend only. Forms, cart drawer, and table reservations are UI-only with mock responses (`src/lib/forms.ts`, WhatsApp order message builder in `CartDrawer`).

## Niches this template suits

- **Food & Beverage:** Restaurants, cafes and coffee shops, bakeries, cloud kitchens, caterers, food trucks, juice and beverage shops, pet cafes.
- **Catalogue & Counter-Order Retail:** Event rental companies, mobile shops, computer stores, hardware stores, paint shops, tyre dealers, automobile spare-parts dealers, water purifier services, printing presses, wholesale distributors, fertiliser shops, seed suppliers, food and farm produce suppliers.

## Switching the colour preset and font pairing

- **Colour:** `content/site.json` → `theme.colorPreset`:
  - `"berry"` (default): Berry Jam & Buttercream (bakeries, dessert cafes, patisseries)
  - `"matcha"`: Matcha & Honey (cafes, juice bars, organic produce, pet cafes)
  - `"citrus"`: Sunny Tangerine & Cocoa (food trucks, caterers, local retail & supply stores)
  Presets live in `COLOR_PRESETS` in `src/theme/tokens.ts` and `COLOR_PRESET_NAMES` in `src/theme/presets.ts`.
- **Fonts:** change the one import in `src/theme/fonts.ts`:
  - `./font-pairings/playful` (default): **Fredoka** headings + **Nunito** body.
  - `./font-pairings/editorial`: **Fraunces** headings + **Plus Jakarta Sans** body.

## Sections

Every section is a component in `src/components/sections/` that takes data and copy as props; none reads data itself. Each page lists its sections, in order, in `content/site.json` → `pages.<page>.sections`. `SectionList` (`src/components/sections/registry.tsx`) renders them and alternates `default` / `surface` backgrounds automatically.

### Shared sections (allowed on every page)

| Key | Component | Props (besides `tone`, `id`) | Data |
| --- | --- | --- | --- |
| `trustBadges` | `TrustBadges` | `copy`, `badges` | `data/trust-badges.json` |
| `featuredMenu` | `FeaturedMenuSection` | `copy`, `items`, `ui`, `closeLabel`, `viewFullHref?` | `data/menu.json` (`featured: true`) |
| `offersBand` | `OffersSection` | `copy?`, `offers`, `ui` | `data/offers.json` |
| `storyPreview` | `StoryPreviewSection` | `story` | `site.json` → `blocks.storyPreview` |
| `stats` | `StatsBand` | `stats`, `title` | `data/stats.json` |
| `testimonials` | `Testimonials` | `testimonials`, `sampleLabel` | `data/testimonials.json` |
| `galleryPreview` | `GalleryGrid` | `items`, `closeLabel` | `data/gallery.json` |
| `locationsPreview` | `LocationsSection` | `copy?`, `locations`, `ui` | `data/locations.json` |
| `faq` | `FaqList` | `faqs`, `headingLevel?` | `data/faqs.json` |
| `cta` | `CtaBand` | `title`, `subtitle`, `primary`, `secondary?`, `externalLabel` | `site.json` → `blocks.cta` |

### Page-only sections

| Page (`pages.…`) | Keys | Component |
| --- | --- | --- |
| `home` | `hero` | `HeroPlayful` (`hero`, `partners`, `externalLabel`) |
| `menu` | `menuBrowser` | `MenuBrowserSection` (`menu`, `ui`, `partners`, `externalLabel`, `closeLabel`) |
| `offers` | `offersGrid` | `OffersSection` (`offers`, `ui`) |
| `reserve` | `reserveForm` | `ReserveSection` (`reserveCopy`, `formErrors`, `endpoint`, `perksTitle`, `perks`) |
| `story` | `storyContent`, `values`, `team` | Story layout, `ValuesGrid`, `TeamGrid` |
| `gallery` | `galleryGrid` | `GalleryGrid` |
| `locations` | `locationsGrid`, `map` | `LocationsSection`, `MapSection` |
| `contact` | `contactMain`, `map` | `ContactForm` + `ContactDetails`, `MapSection` |
| `qrMenu` | `qrMenuSheet` | `QrMenuSection` (`businessName`, `tagline`, `menuUrl`, `menu`, `ui`) |
| `faq` | `faqList` | `FaqList` |

## Family UI blocks (`src/components/features/`)

- `DietaryMarker`: Indian FSSAI veg (green dot), non-veg (triangle), eggless markers.
- `MenuBadges`: Bestseller, Spicy, New, Baker's Pick, Low Sugar badges.
- `MenuItemCard` & `MenuItemModal`: Quick-view modal with variants, allergens, notes, and bouncy add-to-cart with Lottie sprinkles (`HeavyEffect`).
- `CartProvider`, `CartHeaderButton`, `CartDrawer`: Slide-over bag with Delivery/Pickup toggle and WhatsApp order message builder.
- `OpenStatusBanner`: Live IST open/closed status banner computed from `site.contact.hours`.
- `DeliveryPickupToggle` & `DeliveryPartnerButtons`: Delivery/Pickup segmented toggle and Swiggy/Zomato buttons.
- `ReserveForm`: Table reservation form with mock booking reference (`R-XXXXX`).
- `QrMenuCard`: Printable QR code card (`qrcode`) with optional table number and print button.

## JSON files to edit when adapting to a new niche

| File | What to change |
| --- | --- |
| `content/site.json` | `business`, `contact`, `deliveryPartners`, `nav`, `footer`, `seo`, `theme.colorPreset`, `features`, `blocks`, `pages` (copy + section order), `ui` |
| `content/legal.json` | Privacy, terms, refund, shipping templates (`{{placeholders}}`) |
| `data/menu.json` | `categories` and `items` (slug, name, category, price, unit, dietary, tags, description, allergens, variants, image, featured, available) |
| `data/offers.json` | Promo cards, coupon codes, validity, minimum order |
| `data/locations.json` | Branch addresses, opening hours, geo coordinates, seating, features |
| `data/trust-badges.json` | Trust row badges |
| `data/stats.json` | Oven / business stats (`sample: true` until real) |
| `data/team.json` | Team profiles (`sample: true` until real) |
| `data/testimonials.json` | Customer reviews (`sample: true` until real) |
| `data/faqs.json` | Frequently asked questions |
| `data/gallery.json` | Gallery images & captions |
| `public/images/` | WebP photos (`pnpm images`, <= 200 KB each) |

## Commands

```bash
pnpm dev          # local dev server
pnpm validate     # validate all JSON against zod schemas + cross-file checks
pnpm check        # validate + lint + typecheck
pnpm build        # validate + static export to out/
pnpm preview      # serve out/ locally
pnpm images       # convert public/images/*.jpg|png to optimised WebP
```
