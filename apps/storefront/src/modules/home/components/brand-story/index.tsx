import LocalizedClientLink from "@modules/common/components/localized-client-link"

const pillars = [
  { title: "Premium Quality", text: "Fabrics and finishes chosen to look good and last, at honest prices." },
  { title: "Every Size", text: "Sizes XS to 3XL, with detailed measurements on every piece." },
  { title: "Women-led", text: "Every purchase supports women-led skill development." },
]

export default function BrandStory() {
  return (
    <section className="bg-brand-plum text-white">
      <div className="content-container grid small:grid-cols-2 gap-12 small:gap-20 py-16 small:py-24 items-center">
        <div>
          <p className="text-[11px] uppercase tracking-brand text-brand-gold mb-4">
            Our Story
          </p>
          <h2 className="font-display text-3xl small:text-5xl leading-tight font-medium">
            Dressing women,
            <em className="font-normal text-brand-blush"> empowering lives</em>
            .
          </h2>
          <p className="mt-6 text-white/75 leading-relaxed max-w-lg">
            Morimasa makes trendy, premium quality women&apos;s wear for every
            body and every occasion. Behind each piece are women building their
            skills and livelihoods, and every order you place helps them grow.
          </p>
          <LocalizedClientLink
            href="/store"
            className="mt-9 inline-flex items-center justify-center px-8 h-12 border border-white/70 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-brand-plum transition-colors"
          >
            Discover the Collection
          </LocalizedClientLink>
        </div>

        <ul className="grid gap-8">
          {pillars.map((p, i) => (
            <li key={p.title} className="flex gap-6 border-t border-white/15 pt-6">
              <span className="font-display text-3xl text-brand-gold leading-none">
                0{i + 1}
              </span>
              <div>
                <p className="font-display text-2xl">{p.title}</p>
                <p className="mt-1 text-sm text-white/70">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
