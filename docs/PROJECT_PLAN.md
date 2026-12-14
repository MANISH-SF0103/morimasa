# Morimasa — Ladies' Fashion E-Commerce Platform
## Project Plan

> **Status:** Draft v2.0 · **Date:** 15 Dec 2026 · **Target launch:** 31 Dec 2026 · **Owner:** _TBD_

### Confirmed decisions

| Item | Decision |
|---|---|
| Market | India only: INR pricing, GST invoices, Indian addresses and PIN codes |
| Build approach | Own platform: custom code that we host ourselves, with no Shopify-style platform fees |
| Launch catalogue | About 200 products (around 1,000–1,500 SKUs once each size and colour is counted) |
| Shipping | Shiprocket |
| Payments | PhonePe Payment Gateway |
| Launch date | End of December 2026 (**16 working days from today**) |

---

## ⚠️ 0. Timeline Reality Check — read first

Two weeks is very tight for a custom e-commerce build. It can be done **only if**:

1. **The launch scope is cut to essentials** (Section 2.1). Everything else moves to January (Section 2.2).
2. **We don't build commodity parts from scratch.** We use **Medusa.js**, an open-source commerce engine that we host and own fully. It gives us cart, orders, inventory, discounts and an admin dashboard on day one, so the team spends its time on the storefront and the PhonePe/Shiprocket integrations.
3. **The external dependencies start today.** These are outside our control:
   - **PhonePe PG merchant onboarding/KYC** can take **3–10 working days**. PhonePe also checks for a **live website showing Privacy Policy, Terms, Refund/Cancellation Policy, Shipping Policy and Contact page** before approving. We therefore put a policy site live by **17 Dec**.
   - **Shiprocket account and KYC:** usually 1–2 days, plus pickup address and courier setup.
   - **Domain, business documents (GSTIN, PAN, bank account, cancelled cheque)** must be ready now.
   - **Product photos and data for all 200 products** must be ready by **24 Dec**. This is the most common cause of launch slips.
4. **There's a team of at least 3 developers plus 1 designer and 1 catalogue person** working full-time through the holidays.

**Fallback plan:** if PhonePe isn't approved by 26 Dec, launch with **COD only** (through Shiprocket) and switch on online payments once approval arrives. If photos or data aren't ready, launch with the products that are and add the rest weekly.

---

## 1. Vision & Goals

A premium, boutique-feel online store for women's clothing that loads fast on phones and makes ordering easy.

- Go live by **31 Dec 2026** with 200 products, online payment through PhonePe, COD, and automated shipping through Shiprocket.
- Mobile-first: an expected **75%+ of traffic from phones**. LCP under 2.5 s on 4G.
- Ops team can manage products, orders and discounts without developers.

**Audience:** women aged 18–45 across India. Categories at launch (adjust to the actual range): **Kurtis & Kurta Sets, Dresses, Tops & Tunics, Co-ord Sets, Ethnic/Festive, Bottoms**.

---

## 2. Scope

### 2.1 Launch scope (31 Dec) — must have

**Storefront**
- Home page: hero banner, new arrivals, shop by category, a featured collection, trust badges (COD, easy returns, secure payment)
- Category pages with filters (size, colour, price, category) and sorting
- Basic search (product name, category and tags)
- Product page: image gallery with zoom, size and colour selection, stock status, **size chart**, fabric and care details, **PIN-code delivery check** (Shiprocket serviceability API)
- Cart (slide-out), coupon code
- **Checkout:** phone number with OTP login or guest checkout, address with PIN-code autofill (city and state), and **PhonePe** (UPI, cards, net banking) or **COD**
- Order confirmation page plus **email and SMS** confirmation
- Customer account: my orders, order tracking (Shiprocket tracking link), addresses
- Wishlist (stored on the device; synced to the account in phase 2)
- Static pages: About, Contact, FAQ, **Privacy Policy, Terms & Conditions, Shipping Policy, Return/Refund Policy** (required by PhonePe)
- WhatsApp chat button for support (a click-to-chat link)

**Admin (Medusa Admin + small customisations)**
- Products and variants, images, prices, stock
- Orders: view, confirm, cancel, refund (PhonePe refund API)
- **Push an order to Shiprocket**: create the shipment, assign a courier (AWB), generate the label, and receive status updates by webhook
- Discount codes (percentage or flat amount, minimum order value, expiry)
- Customers list
- **GST invoice** PDF for each order (HSN code, CGST/SGST/IGST split by state)

**Business rules for launch**
- COD allowed up to ₹3,000 (configurable). COD orders confirmed by an OTP sent to the customer's phone
- Free shipping above ₹999 (configurable); a flat fee below that
- Returns and exchanges handled **manually by the ops team** (customer raises a request through WhatsApp or email)

### 2.2 Phase 2 — January–February 2027

- Self-service returns and exchanges, plus Shiprocket reverse pickup
- Instant search with typo tolerance (Meilisearch)
- Product reviews with photos
- Headless CMS for banners and lookbooks (Sanity/Strapi)
- WhatsApp order notifications (Gupshup/Interakt)
- Abandoned-cart reminders
- Account-synced wishlist, back-in-stock alerts
- "Complete the look" and similar-product recommendations
- Loyalty points, referral codes, store credit
- PWA or mobile app
- Advanced reports dashboard

---

## 3. Design Direction

- **Style:** elegant, airy, editorial. Large portrait photos (4:5 ratio), generous whitespace.
- **Palette:** ivory base · dusty rose as the main colour · deep plum for text and buttons · muted gold accents.
- **Fonts:** Playfair Display or Cormorant for headings; Inter or DM Sans for body text.
- **Mobile:** add-to-cart button that stays visible while scrolling, filters in a drawer, large tap targets, quick checkout.
- **Speed over flair:** subtle hover effects only; no heavy animations.

Because of the timeline, design is done **directly as a component kit in code** (Tailwind) after a 1-day Figma pass on the key screens: Home, Category page, Product page, Cart and Checkout. There won't be a full Figma prototype.

---

## 4. Technology Stack

| Layer | Choice | Why |
|---|---|---|
| Storefront | **Next.js 15 (React, TypeScript) + Tailwind CSS** | Pages rendered on the server for SEO and speed, built-in image optimisation |
| Commerce engine | **Medusa.js v2** (self-hosted, open-source, MIT licence) | Cart, orders, inventory, discounts and admin come ready-made; we own the code |
| Database | **PostgreSQL** | Managed: AWS RDS (Mumbai) / Neon / Supabase |
| Cache / jobs | **Redis** | Sessions, event bus, background jobs |
| Payments | **PhonePe PG** (Standard Checkout API) | Custom Medusa payment provider: create payment, redirect, callback/webhook, status check, refunds |
| Shipping | **Shiprocket API** | Custom Medusa fulfillment provider: serviceability, rates, create order, AWB, label, tracking webhook |
| Images | **Cloudinary** or S3 + CloudFront | Automatic WebP/AVIF conversion and resizing |
| SMS / OTP | **MSG91** (DLT-registered templates) | OTP login, order SMS |
| Email | **Resend** / Amazon SES | Order emails, invoices |
| Hosting | **Vercel** (storefront) + **AWS Mumbai (ap-south-1)** or Railway/Render (Medusa, Postgres, Redis) | Servers close to Indian users |
| Analytics | GA4, Meta Pixel, Microsoft Clarity | Track the purchase funnel from day one for ads |
| Monitoring | Sentry, uptime check | Alerts on errors and downtime |
| Source / CI | GitHub + GitHub Actions | Preview deploys on every pull request |

> **Note on SMS:** Indian rules (TRAI DLT) require SMS sender IDs and templates to be registered, which takes 2–5 days. Start registration **today**. Until it's approved, use email OTP as a fallback.

---

## 5. Architecture

```
 Customer (mobile/desktop)
          │
          ▼
 ┌──────────────────────┐        ┌──────────────┐
 │ Next.js Storefront   │◄──────►│  Cloudinary  │ (images)
 │ (Vercel, CDN edge)   │        └──────────────┘
 └──────────┬───────────┘
            │ Store API
            ▼
 ┌──────────────────────┐   webhooks   ┌──────────────┐
 │ Medusa Backend       │◄────────────►│  PhonePe PG  │
 │ + Medusa Admin       │              └──────────────┘
 │ (AWS Mumbai)         │   API/webhook ┌──────────────┐
 │                      │◄────────────►│  Shiprocket  │
 └──┬─────────┬─────────┘              └──────────────┘
    │         │                        ┌──────────────┐
    ▼         ▼                        │ MSG91 / Email│
 Postgres   Redis  ───────────────────►└──────────────┘
```

### Order flow
1. Customer places an order and picks a payment method.
2. **PhonePe:** create the payment, redirect to PhonePe, return to our callback, **check the payment status on our server**, then mark the order as paid. The webhook is the source of truth; the system also re-checks the status of pending payments.
3. **COD:** the customer confirms with an OTP and the order is placed.
4. The ops team confirms the order in Admin, which creates the Shiprocket order, AWB and label.
5. Shiprocket's tracking webhooks update the order status (shipped, delivered, RTO), and the customer gets an SMS or email at each step.

### Data model (core)
`Product` → `Variant` (size, colour, SKU, MRP, sale price, stock, weight, HSN) · `Category` · `Collection` · `Customer` · `Address` · `Cart` · `Order` · `LineItem` · `Payment` (PhonePe transaction ID) · `Fulfillment` (Shiprocket order ID, AWB, courier) · `Discount` · `Invoice`

---

## 6. Non-Functional Requirements

- **Performance:** mobile Lighthouse score of 85+ at launch, 90+ by February. Images are lazy-loaded and served in modern formats.
- **SEO:** pages rendered on the server, clean URLs (`/kurtis/blue-floral-anarkali`), Product schema markup, sitemap.xml, robots.txt, Open Graph tags.
- **Security:** HTTPS, **PhonePe checksum/signature verification on every callback**, no card data stored (PhonePe hosts payment), API rate limiting, admin protected by strong passwords and limited by IP or 2FA, secrets kept in environment variables.
- **Compliance (India):**
  - GST invoices with HSN codes and a GSTIN
  - **DPDP Act 2023:** consent at signup, a privacy policy, and a way to request data deletion
  - Consumer Protection (E-Commerce) Rules 2020: show seller details, a grievance officer's name and contact, country of origin, and a return policy
  - Prices shown inclusive of GST, with MRP displayed
- **Reliability:** daily database backups, staging environment that mirrors production, rollback-ready deploys.

---

## 7. Day-by-Day Plan (15 Dec → 31 Dec 2026)

| Date | Engineering | Business / Ops (parallel) |
|---|---|---|
| **Mon 15 Dec** | Kick-off. Repos, CI, staging infrastructure (Vercel + AWS), Medusa installed, domain DNS | **Apply for PhonePe PG**, Shiprocket signup and KYC, start DLT/SMS registration, collect GSTIN, PAN and bank details |
| **Tue 16 Dec** | Design kit (colours, fonts, components), Next.js storefront scaffold, Medusa regions (India/INR) and tax setup | Write the policy pages (Privacy, Terms, Shipping, Returns, Contact), define the size chart |
| **Wed 17 Dec** | **Holding/policy site live on the domain** (needed for PhonePe review). Home and category page layouts | Product data template (CSV) shared with the catalogue team. Photography under way |
| **Thu 18 Dec** | Category page: filters, sorting, pagination. Product page: gallery, variants, size chart | Shiprocket pickup address, package dimensions, courier preferences |
| **Fri 19 Dec** | Cart, coupon codes. Phone OTP login (email fallback). Shiprocket PIN-code serviceability on product page and checkout | First 50 products' data and images ready |
| **Sat 20 Dec** | Checkout: address, PIN-code autofill, shipping charges, COD with OTP | — |
| **Mon 22 Dec** | **PhonePe payment provider** (sandbox): create payment, redirect, callback, status check, webhook | Follow up on PhonePe KYC |
| **Tue 23 Dec** | **Shiprocket fulfillment provider:** create order, AWB, label, tracking webhook. GST invoice PDF | Next 100 products ready |
| **Wed 24 Dec** | Account (orders, tracking, addresses), wishlist, order emails and SMS. Admin customisations | **All 200 products' data and images final** |
| **Thu 25 Dec** | Bulk product import to staging. Search. SEO (metadata, sitemap, schema) | Catalogue QA: prices, sizes, descriptions |
| **Fri 26 Dec** | **Feature freeze.** Analytics (GA4, Meta Pixel), Sentry, performance tuning | **PhonePe go/no-go** (if not approved, use the COD-only fallback) |
| **Sat 27 Dec** | **Full QA:** end-to-end orders (PhonePe sandbox and COD), real devices (Android Chrome, iPhone Safari), bug fixes | Ops team rehearses order handling in Admin |
| **Mon 29 Dec** | Production setup: switch PhonePe and Shiprocket to **live keys**. Load test. Security checks | **Real test orders:** ₹1 PhonePe payment and refund, 1 COD order shipped to a staff address |
| **Tue 30 Dec** | **Soft launch** (staff, friends and family). Hotfixes | Prepare social and Instagram launch posts |
| **Wed 31 Dec** | **🚀 Public launch** | Launch campaign, New Year sale coupon |
| **1–14 Jan** | **Hyper-care** (developers on call, daily fixes), then plan phase 2 | Monitor orders, RTO, customer queries |

> Sundays (21 and 28 Dec) are kept as buffer days and are used only if behind schedule.

---

## 8. Team

| Role | People | Focus |
|---|---|---|
| Project lead / Product owner | 1 | Daily stand-up, scope control, vendor follow-ups (PhonePe, Shiprocket) |
| UI designer (also builds the front end) | 1 | Design kit, key screens, visual QA |
| Frontend developer | 1–2 | Next.js storefront, checkout UX |
| Backend developer | 1 | Medusa, PhonePe and Shiprocket providers, invoices, notifications |
| QA (from 24 Dec) | 1 | Test cases, device testing, UAT |
| Catalogue / content | 1–2 | Photos, product data, copy, policies |

**Cadence:** 15-minute stand-up every day at 10:00, end-of-day demo on staging, one shared task board (Linear/Trello/Jira). Developers merge to staging several times a day.

---

## 9. Testing Checklist (Launch Gate)

- [ ] PhonePe: successful payment, failed payment, user cancels, user closes the browser midway (the status check fixes it), duplicate callback, full refund, partial refund
- [ ] COD: OTP, COD limit enforced, unserviceable PIN code blocked
- [ ] Shiprocket: order created, AWB assigned, label printed, tracking updates reach the customer
- [ ] Taxes: invoice shows the correct CGST+SGST (same state) or IGST (other state)
- [ ] Coupons: valid, expired, below minimum order value
- [ ] Stock: an out-of-stock variant can't be bought; stock goes down after an order
- [ ] Devices: Android Chrome (low-end phone), iPhone Safari, desktop Chrome and Edge
- [ ] Policies and grievance officer details visible in the footer
- [ ] Lighthouse mobile ≥ 85 on Home, Category page and Product page
- [ ] Backups configured, Sentry receiving errors, uptime alert working

---

## 10. Budget — Running Costs (approx., monthly at launch)

| Item | Estimate |
|---|---|
| Vercel Pro | ~₹1,700 |
| AWS Mumbai (Medusa server + managed Postgres + Redis) | ~₹5,000–10,000 |
| Cloudinary (free → Plus as it grows) | ₹0–8,000 |
| MSG91 SMS | ~₹0.20–0.25 per SMS |
| Email (Resend/SES) | ₹0–1,700 |
| Domain + business email | ~₹200–500 |
| **PhonePe PG fees** | Per transaction (UPI often 0%; cards/net banking ~1.5–2%). Confirm the rates in your agreement |
| **Shiprocket** | Per shipment (~₹35–80 per 0.5 kg depending on zone and plan) + COD charges |

One-time costs: development team, photography, launch marketing. Keep **15–20% contingency**.

---

## 11. Success Metrics (first 3 months)

| Metric | Target |
|---|---|
| Conversion rate | ≥ 1.5% (→ 2% by month 6) |
| Prepaid share of orders | ≥ 40% (encourage with a small prepaid discount) |
| COD RTO rate (parcels returned undelivered) | < 20% |
| Return/exchange rate | < 20% |
| Payment success rate (PhonePe) | ≥ 90% |
| Mobile page load (LCP) | < 2.5 s |

---

## 12. Risks & Mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| PhonePe approval not ready by launch | **High** | Apply on day 1, policy site live by 17 Dec, launch COD-only as the fallback |
| Product photos or data late | **High** | Hard deadline 24 Dec. Launch with ready products, add the rest weekly |
| SMS DLT registration delay | Medium | Email OTP fallback; WhatsApp click-to-chat for support |
| Holiday-season team availability | Medium | Confirm availability now; Sundays as buffer |
| Integration bugs in payments | Medium | Status check on our server plus a check for stuck pending payments; ₹1 live test before launch |
| High COD RTO | Medium | COD limit, OTP check, block repeat refusers, prepaid incentive |
| Sizing-related returns | Medium | Clear size chart, model's size and height on the product page |
| Scope creep | Medium | Anything not in Section 2.1 waits for January. No exceptions |

---

## 13. Action Items — Start Today (15 Dec)

1. **Apply for PhonePe Payment Gateway** (business.phonepe.com): GSTIN, PAN, bank account, business proof, website URL.
2. **Create the Shiprocket account**, complete KYC, add the pickup address.
3. **Start DLT registration** (through MSG91 or directly on a telecom operator's DLT portal) for the sender ID and SMS templates.
4. Confirm the **domain** and give the dev team DNS access.
5. Confirm the **team** and holiday availability through 31 Dec.
6. Share **brand assets** (logo, colours) if they exist. If not, the designer creates them on 16 Dec.
7. Kick off the **product photoshoot** and data collection using the CSV template.
8. Nominate a **grievance officer** (name and contact) for the website footer.
