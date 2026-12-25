import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

// TODO before launch: replace these dev-only Unsplash photos with Morimasa's
// own, and confirm the offer with the business.
const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1765529374927-052599af9c82?w=700&h=875&fit=crop&crop=top&q=80&fm=jpg",
    alt: "Woman in an ikat print co-ord set",
  },
  {
    src: "https://images.unsplash.com/photo-1762777777819-4d9aa5529368?w=700&h=875&fit=crop&crop=top&q=80&fm=jpg",
    alt: "Woman in a rose floral co-ord set",
  },
]

/** "Special Offer" block: sale headline between two photos. */
export default function SpecialOffer() {
  return (
    <section className="bg-brand-blush/50">
      <div className="content-container grid grid-cols-2 small:grid-cols-4 gap-4 small:gap-8 items-center py-14 small:py-20">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={IMAGES[0].src}
            alt={IMAGES[0].alt}
            fill
            sizes="(max-width: 1024px) 50vw, 320px"
            className="object-cover object-top"
          />
        </div>

        <div className="order-first col-span-2 small:order-none text-center px-2 small:px-6">
          <p className="eyebrow mb-4">Special Offer</p>
          <p className="font-display text-brand-plum leading-none">
            <span className="block text-2xl small:text-3xl">Up to</span>
            <span className="block text-[4.5rem] small:text-[7rem] font-medium">
              30% <span className="italic font-normal">off</span>
            </span>
          </p>
          <p className="mt-4 text-brand-muted max-w-sm mx-auto">
            On co-ord sets and everyday kurtas. While stocks last.
          </p>
          <LocalizedClientLink
            href="/categories/co-ord-sets"
            className="btn-primary mt-8"
          >
            Shop Now
          </LocalizedClientLink>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={IMAGES[1].src}
            alt={IMAGES[1].alt}
            fill
            sizes="(max-width: 1024px) 50vw, 320px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  )
}
