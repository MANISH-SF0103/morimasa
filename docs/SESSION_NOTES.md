# Morimasa - session notes

Last updated: 2026-12-25

## Done so far

- Project plan: `docs/PROJECT_PLAN.md` (India, PhonePe, Shiprocket, launch 31 Dec 2026).
- Setup (commit `de0ccfc`): Medusa v2 backend (`apps/backend`) + Next.js 16 storefront (`apps/storefront`) in one npm/Turborepo monorepo.
  - Local Postgres database `morimasa`; no Redis (in-memory fallback).
  - India seed: INR region, prices include GST (5% default), "Standard Delivery" at Rs 79, free at Rs 999 and above, 6 categories, sizes XS to 3XL.
  - Admin login: `admin@morimasa.in` (change the temporary password).
- Design (commit `de3252f`): Morimasa brand theme (ivory/plum/rose, Cormorant Garamond + DM Sans), new header, side menu, footer, home sections, product cards, product page, size ordering, INR search index.
  - (The 8 image-less sample products were replaced on 2026-12-25, see below.)
- 2026-12-20: ran the app locally (store and admin both load); first admin login. The admin password is not stored in the repo; change it in the admin if not done yet. Decided to postpone the PhonePe integration.
- 2026-12-25: home page, test catalogue and footer logos.
  - Home page follows the layout and copy of the existing site morimasa.in (a WordPress theme demo with lorem ipsum in places): hero "Dressing Women, Empowering Lives", Latest Collection grid, New Arrivals feature (`feature-banner`), Shop by Category tiles, Special Offer block (`special-offer`), brand story about women-led skill development. Kept our own colours and fonts. Skipped morimasa.in's testimonials, blog and newsletter (placeholder or broken there).
  - Test catalogue: 51 `sample-*` products with real photos (Kurtis 7, Suit Sets 6, Sarees 10, Lehengas 12, Co-ord Sets 8, Dresses 5, Tops 3; festive pieces also in Ethnic & Festive). New categories: Suit Sets, Sarees, Lehengas; "Free Size" added to the Size option for sarees. Re-run with `cd apps/backend && npx medusa exec ./src/scripts/seed-sample-products.ts` (replaces all `sample-*` products).
  - Photos are free Unsplash images hot-linked from images.unsplash.com (dev only; also used in hero, feature banner and special offer, marked TODO).
  - Categories are now sorted by rank; category tiles take their photo from the category's first product (the store API does not return products with categories).
  - Footer "We accept" shows logos (UPI, PhonePe, Visa, Mastercard, RuPay from Wikimedia Commons, in `apps/storefront/public/images/payments/`) plus a COD tile.
  - After re-seeding products, the storefront may show old products from the Next.js fetch cache: stop the app, delete `apps/storefront/.next/dev/cache/fetch-cache`, start again.
  - An empty "Caps" category exists (created 2026-12-20, probably in the admin); left as is.

## How to start tomorrow

```
nvm use 24.24.0
cd E:\Projects\Morimasa\morimasa
npm run dev
```

- The default Node on this machine is 22.13, which is too old; run `nvm use 24.24.0` first.
- The backend takes about 2 minutes to start. If the store shows an error page before that, refresh once the backend log says "Server is ready on port: 9000".

- Store: http://localhost:8000/in
- Admin: http://localhost:9000/app

## Next up (waiting for go-ahead)

1. PhonePe payment provider (custom Medusa provider, test in PhonePe sandbox). Postponed on 2026-12-20; do later.
2. Shiprocket fulfillment provider (PIN-code serviceability, AWB, labels, tracking webhook).
3. Indian checkout: phone/OTP, PIN-code autofill, COD with OTP (Rs 3,000 limit).
4. GST invoice PDF, MSG91 SMS.

## Open items for the business side

- Start PhonePe merchant, Shiprocket KYC and SMS DLT registrations.
- Fill the TBD details in `apps/storefront/src/lib/brand.ts` (legal entity, address, GSTIN, phone, grievance officer).
- Replace the dev-only Unsplash photos (products, hero, banners) with Morimasa's own photography, and delete all `sample-*` products before launch.
- Confirm the sale copy ("Festive Sale up to 40% off", "Up to 30% off" on co-ord sets and kurtas) or replace it.
- Show only the payment logos the live payment setup supports.
- Confirm GST slabs with a CA (12% above Rs 2,500 is not configured yet).

## Known nits

- Shop page size filter lists sizes alphabetically (L, M, S, XL).
- 2 TypeScript errors in starter Algolia search files (not from our changes).
- Shop page: long product names can run into the price on the product card.
