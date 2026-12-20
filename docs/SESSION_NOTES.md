# Morimasa - session notes

Last updated: 2026-12-20

## Done so far

- Project plan: `docs/PROJECT_PLAN.md` (India, PhonePe, Shiprocket, launch 31 Dec 2026).
- Setup (commit `de0ccfc`): Medusa v2 backend (`apps/backend`) + Next.js 16 storefront (`apps/storefront`) in one npm/Turborepo monorepo.
  - Local Postgres database `morimasa`; no Redis (in-memory fallback).
  - India seed: INR region, prices include GST (5% default), "Standard Delivery" at Rs 79, free at Rs 999 and above, 6 categories, sizes XS to 3XL.
  - Admin login: `admin@morimasa.in` (change the temporary password).
- Design (commit `de3252f`): Morimasa brand theme (ivory/plum/rose, Cormorant Garamond + DM Sans), new header, side menu, footer, home sections, product cards, product page, size ordering, INR search index.
  - 8 dev-only `sample-*` products (delete before launch).
- 2026-12-20: ran the app locally (store and admin both load); first admin login. The admin password is not stored in the repo; change it in the admin if not done yet. Decided to postpone the PhonePe integration.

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
- Replace placeholder marketing copy (Winter Festive Edit, Up to 30% off, Made in India, artisans) and add a hero image.
- Confirm GST slabs with a CA (12% above Rs 2,500 is not configured yet).

## Known nits

- Shop page size filter lists sizes alphabetically (L, M, S, XL).
- 2 TypeScript errors in starter Algolia search files (not from our changes).
