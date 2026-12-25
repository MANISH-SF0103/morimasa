import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

/**
 * Campaign photo for the hero (portrait, ~1200x1500). Set to null to show the
 * brand illustration instead.
 *
 * TODO before launch: replace this dev-only Unsplash photo with Morimasa's own
 * campaign photo, e.g. put it in apps/storefront/public/images/hero.jpg and
 * set "/images/hero.jpg".
 */
const HERO_IMAGE: string | null =
  "https://images.unsplash.com/photo-1767955694884-d4bf352c23c2?w=1200&h=1500&fit=crop&crop=top&q=80&fm=jpg"

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-brand-cream">
      {/* Soft decorative circles */}
      <div
        aria-hidden
        className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-brand-blush/60 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 right-0 w-[32rem] h-[32rem] rounded-full bg-white/50 blur-3xl"
      />

      <div className="content-container relative grid small:grid-cols-2 items-center gap-10 small:gap-16 py-12 small:py-20">
        {/* Copy */}
        <div className="order-2 small:order-1 text-center small:text-left">
          <p className="eyebrow mb-5">Premium women&apos;s wear, all sizes</p>
          <h1 className="font-display text-[2.75rem] leading-[1.05] small:text-[4.5rem] text-brand-ink font-medium">
            Dressing Women,
            <br />
            <em className="text-brand-rose-deep font-normal">
              Empowering Lives
            </em>
          </h1>
          <p className="mt-6 max-w-md mx-auto small:mx-0 text-brand-muted text-base leading-relaxed">
            Trendy, premium quality women&apos;s wear in every size. Every
            purchase supports women-led skill development.
          </p>
          <div className="mt-9 flex flex-col xsmall:flex-row gap-3 justify-center small:justify-start">
            <LocalizedClientLink href="/store" className="btn-primary">
              Shop The Collection
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/categories/ethnic"
              className="btn-outline"
            >
              Festive Edit
            </LocalizedClientLink>
          </div>
        </div>

        {/* Arch-framed visual */}
        <div className="order-1 small:order-2 flex justify-center small:justify-end">
          <div className="relative w-[78%] xsmall:w-[60%] small:w-[82%] max-w-[460px] aspect-[4/5]">
            <div
              aria-hidden
              className="absolute -inset-3 small:-inset-4 rounded-t-full border border-brand-gold/50"
            />
            <div className="absolute inset-0 rounded-t-full overflow-hidden bg-gradient-to-b from-brand-blush via-[#E8C6BD] to-brand-rose/70">
              {HERO_IMAGE ? (
                <Image
                  src={HERO_IMAGE}
                  alt="Woman in a marigold embroidered lehenga from the Morimasa festive edit"
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 460px"
                  className="object-cover object-top"
                />
              ) : (
                <HeroIllustration />
              )}
            </div>
            <div className="absolute -bottom-5 -left-4 small:-left-10 bg-brand-ivory px-5 py-3 shadow-[0_10px_30px_-12px_rgba(75,29,63,0.35)]">
              <p className="font-display text-xl text-brand-plum leading-none">
                Festive Sale
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-brand-muted mt-1">
                Up to 40% off
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Simple line-art motif used until real photography is available. */
const HeroIllustration = () => (
  <svg
    viewBox="0 0 400 500"
    className="absolute inset-0 w-full h-full"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden
  >
    <g fill="none" stroke="#FAF6F1" strokeOpacity="0.55" strokeWidth="1.2">
      {Array.from({ length: 9 }).map((_, i) => (
        <path
          key={i}
          d={`M${40 + i * 40} 520 C ${20 + i * 40} 380, ${120 + i * 30} 300, ${
            200
          } 160`}
        />
      ))}
      <circle cx="200" cy="150" r="56" />
      <circle cx="200" cy="150" r="80" strokeOpacity="0.3" />
    </g>
    <text
      x="200"
      y="168"
      textAnchor="middle"
      fontFamily="var(--font-display), serif"
      fontStyle="italic"
      fontSize="54"
      fill="#FAF6F1"
    >
      M
    </text>
  </svg>
)

export default Hero
