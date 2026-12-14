const messages = [
  "Free shipping on orders above ₹999",
  "Cash on Delivery available",
  "Easy 7-day returns & exchange",
]

export default function AnnouncementBar() {
  return (
    <div className="bg-brand-plum text-white/90 text-[11px] tracking-[0.18em] uppercase">
      <div className="content-container flex items-center justify-center h-8 overflow-hidden">
        {/* Mobile: one message. Desktop: all three. */}
        <p className="small:hidden truncate">{messages[0]}</p>
        <ul className="hidden small:flex items-center gap-x-10">
          {messages.map((m, i) => (
            <li key={m} className="flex items-center gap-x-10">
              {i > 0 && <span aria-hidden className="text-brand-gold">✦</span>}
              {m}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
