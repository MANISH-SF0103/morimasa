import { ArrowUturnLeft, Cash, ShieldCheck, TruckFast } from "@medusajs/icons"

const items = [
  {
    icon: TruckFast,
    title: "Free Shipping",
    text: "On all orders above ₹999",
  },
  {
    icon: Cash,
    title: "Cash on Delivery",
    text: "Pay when your order arrives",
  },
  {
    icon: ArrowUturnLeft,
    title: "Easy Returns",
    text: "7-day return & exchange",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    text: "UPI, cards & net banking",
  },
]

export default function TrustStrip() {
  return (
    <section className="border-y border-brand-line bg-brand-ivory">
      <ul className="content-container grid grid-cols-2 small:grid-cols-4 gap-y-6 py-7">
        {items.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="flex flex-col small:flex-row items-center small:justify-center gap-2 small:gap-4 text-center small:text-left"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-blush/70 text-brand-plum">
              <Icon />
            </span>
            <div>
              <p className="text-[13px] font-medium text-brand-ink">{title}</p>
              <p className="text-xs text-brand-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
