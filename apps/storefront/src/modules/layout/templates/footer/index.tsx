import { BRAND } from "@lib/brand"
import { listCategories } from "@lib/data/categories"
import { Cash } from "@medusajs/icons"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const helpLinks = [
  { name: "Track your order", href: "/account/orders" },
  { name: "Shipping information", href: "/shipping" },
  { name: "Returns & exchange", href: "/returns" },
  { name: "Contact us", href: "/contact" },
]

const policyLinks = [
  { name: "Privacy policy", href: "/privacy" },
  { name: "Terms & conditions", href: "/terms" },
  { name: "Refund & cancellation", href: "/returns" },
  { name: "Shipping policy", href: "/shipping" },
]

// Logos in public/images/payments (from Wikimedia Commons). Show only the
// methods the live payment providers actually support.
const paymentMethods = [
  { name: "UPI", logo: "/images/payments/upi.svg" },
  { name: "PhonePe", logo: "/images/payments/phonepe.svg" },
  { name: "Visa", logo: "/images/payments/visa.svg" },
  { name: "Mastercard", logo: "/images/payments/mastercard.svg" },
  { name: "RuPay", logo: "/images/payments/rupay.svg" },
]

export default async function Footer() {
  const productCategories = await listCategories({
    fields: "id,name,handle,parent_category_id",
  }).catch(() => [])

  const categories = (productCategories ?? []).filter(
    (c) => !c.parent_category_id
  )

  return (
    <footer className="bg-brand-cream text-brand-ink">
      <div className="content-container pt-16 small:pt-20 pb-10">
        <div className="grid grid-cols-2 small:grid-cols-[1.4fr_1fr_1fr_1fr] gap-x-8 gap-y-12">
          {/* Brand */}
          <div className="col-span-2 small:col-span-1 max-w-sm">
            <LocalizedClientLink
              href="/"
              className="font-display text-3xl tracking-[0.24em] text-brand-plum"
            >
              MORIMASA
            </LocalizedClientLink>
            <p className="mt-4 text-sm text-brand-muted leading-relaxed">
              Kurtis, dresses, co-ord sets and festive wear designed for
              comfort and made to be loved. Delivering across India.
            </p>
            <ul className="mt-6 flex gap-x-5 text-xs uppercase tracking-[0.18em]">
              <li>
                <a href={BRAND.social.instagram} target="_blank" rel="noreferrer" className="hover:text-brand-plum">
                  Instagram
                </a>
              </li>
              <li>
                <a href={BRAND.social.facebook} target="_blank" rel="noreferrer" className="hover:text-brand-plum">
                  Facebook
                </a>
              </li>
              <li>
                <a href={BRAND.social.pinterest} target="_blank" rel="noreferrer" className="hover:text-brand-plum">
                  Pinterest
                </a>
              </li>
            </ul>
          </div>

          <FooterColumn title="Shop">
            <li>
              <LocalizedClientLink href="/store" className="hover:text-brand-plum">
                New arrivals
              </LocalizedClientLink>
            </li>
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <LocalizedClientLink
                  href={`/categories/${c.handle}`}
                  className="hover:text-brand-plum"
                  data-testid="category-link"
                >
                  {c.name}
                </LocalizedClientLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Help">
            {helpLinks.map((l) => (
              <li key={l.name}>
                <LocalizedClientLink href={l.href} className="hover:text-brand-plum">
                  {l.name}
                </LocalizedClientLink>
              </li>
            ))}
            <li className="pt-2 text-brand-muted">
              <a href={`mailto:${BRAND.supportEmail}`} className="hover:text-brand-plum">
                {BRAND.supportEmail}
              </a>
              <br />
              {BRAND.supportHours}
            </li>
          </FooterColumn>

          <FooterColumn title="Policies">
            {policyLinks.map((l) => (
              <li key={l.name}>
                <LocalizedClientLink href={l.href} className="hover:text-brand-plum">
                  {l.name}
                </LocalizedClientLink>
              </li>
            ))}
          </FooterColumn>
        </div>

        {/* Legal details required by the E-Commerce Rules 2020 */}
        <div className="mt-14 pt-8 border-t border-brand-line grid small:grid-cols-2 gap-6 text-xs text-brand-muted leading-relaxed">
          <div>
            <p className="text-brand-ink font-medium mb-1">Grievance Officer</p>
            <p>
              {BRAND.grievanceOfficer.name} ·{" "}
              <a href={`mailto:${BRAND.grievanceOfficer.email}`} className="hover:text-brand-plum">
                {BRAND.grievanceOfficer.email}
              </a>
            </p>
            <p className="mt-2">
              Sold by {BRAND.legalEntity} · {BRAND.registeredAddress} · GSTIN{" "}
              {BRAND.gstin}
            </p>
          </div>
          <div className="small:text-right">
            <p className="text-brand-ink font-medium mb-2">We accept</p>
            <ul className="flex flex-wrap small:justify-end gap-2">
              {paymentMethods.map((m) => (
                <li
                  key={m.name}
                  className="flex items-center justify-center w-[4.75rem] h-11 px-1.5 border border-brand-line bg-white"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.logo}
                    alt={m.name}
                    title={m.name}
                    loading="lazy"
                    className="max-h-7 max-w-full object-contain"
                  />
                </li>
              ))}
              <li
                title="Cash on Delivery"
                className="flex items-center justify-center gap-1 w-[4.75rem] h-11 px-1.5 border border-brand-line bg-white text-[11px] font-medium text-brand-ink"
              >
                <Cash className="text-brand-plum" />
                COD
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 text-xs text-brand-muted text-center">
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved. Prices
          inclusive of GST.
        </p>
      </div>
    </footer>
  )
}

const FooterColumn = ({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) => (
  <div>
    <p className="text-[11px] uppercase tracking-[0.2em] font-medium text-brand-ink mb-5">
      {title}
    </p>
    <ul className="flex flex-col gap-3 text-sm text-brand-ink/80">{children}</ul>
  </div>
)
