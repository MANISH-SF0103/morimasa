import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

// TODO before launch: replace these dev-only Unsplash photos with Morimasa's own.
const IMAGES = {
  main: "https://images.unsplash.com/photo-1746372283841-dbb3838f9935?w=1100&h=1375&fit=crop&crop=top&q=80&fm=jpg",
  detail:
    "https://images.unsplash.com/photo-1727430228383-aa1fb59db8bf?w=700&h=875&fit=crop&crop=top&q=80&fm=jpg",
}

/** "New Arrivals" feature: large editorial photo with the season's story. */
export default function FeatureBanner() {
  return (
    <section className="content-container py-16 small:py-24">
      <div className="grid small:grid-cols-12 gap-10 small:gap-12 items-center">
        <div className="small:col-span-7 grid grid-cols-5 gap-4 small:gap-6 items-end">
          <div className="col-span-3 relative aspect-[4/5] overflow-hidden rounded-t-full">
            <Image
              src={IMAGES.main}
              alt="Woman in a blush bridal lehenga with zardozi embroidery"
              fill
              sizes="(max-width: 1024px) 60vw, 520px"
              className="object-cover object-top"
            />
          </div>
          <div className="col-span-2 relative aspect-[4/5] overflow-hidden mb-10 small:mb-16">
            <Image
              src={IMAGES.detail}
              alt="Woman in a peach Banarasi silk saree"
              fill
              sizes="(max-width: 1024px) 40vw, 340px"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="small:col-span-5 text-center small:text-left">
          <p className="eyebrow mb-4">New Arrivals</p>
          <h2 className="section-title">
            The festive lehenga
            <br className="hidden small:block" />
            <em className="font-normal text-brand-rose-deep"> &amp; saree edit</em>
          </h2>
          <p className="mt-6 text-brand-muted leading-relaxed max-w-md mx-auto small:mx-0">
            Banarasi silks, zari borders and hand embroidery, made for weddings,
            sangeets and every celebration in between.
          </p>
          <div className="mt-9 flex flex-col xsmall:flex-row gap-3 justify-center small:justify-start">
            <LocalizedClientLink href="/categories/lehengas" className="btn-primary">
              Shop The Collection
            </LocalizedClientLink>
            <LocalizedClientLink href="/categories/sarees" className="btn-outline">
              Shop Sarees
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </section>
  )
}
