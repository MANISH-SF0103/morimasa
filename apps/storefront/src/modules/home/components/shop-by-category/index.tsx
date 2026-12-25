import { listCategories } from "@lib/data/categories"
import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

// Soft tones so tiles still look intentional before photography is uploaded
const tones = [
  "from-[#EFD9D2] to-[#E2B9AF]",
  "from-[#F1E6D6] to-[#DCC3A0]",
  "from-[#E9DDE6] to-[#C9A9BF]",
  "from-[#E4E6DA] to-[#BFC4A8]",
  "from-[#F2DCD5] to-[#D9A196]",
  "from-[#E7E0D8] to-[#C8B8A8]",
]

export default async function ShopByCategory({
  region,
}: {
  region: HttpTypes.StoreRegion
}) {
  const categories = await listCategories({
    fields: "id,name,handle,parent_category_id",
  }).catch(() => [])

  const topLevel = (categories ?? [])
    .filter((c) => !c.parent_category_id)
    .slice(0, 6)

  if (!topLevel.length) {
    return null
  }

  // The store API does not return products with categories, so take the
  // tile photo from the category's first product.
  const images = await Promise.all(
    topLevel.map((c) =>
      listProducts({
        regionId: region.id,
        queryParams: {
          category_id: [c.id],
          limit: 1,
          fields: "thumbnail",
        },
      })
        .then(({ response }) => response.products[0]?.thumbnail ?? null)
        .catch(() => null)
    )
  )

  return (
    <section className="content-container py-16 small:py-24">
      <div className="text-center mb-10 small:mb-14">
        <p className="eyebrow mb-3">Explore</p>
        <h2 className="section-title">Shop by Category</h2>
      </div>

      <ul className="-mx-6 px-6 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 no-scrollbar xsmall:mx-0 xsmall:px-0 xsmall:grid xsmall:grid-cols-3 small:grid-cols-6 xsmall:gap-x-6 xsmall:gap-y-10 xsmall:overflow-visible">
        {topLevel.map((c, i) => {
          const image = images[i]

          return (
            <li key={c.id} className="shrink-0 w-[42%] xsmall:w-auto snap-start">
              <LocalizedClientLink
                href={`/categories/${c.handle}`}
                className="group block"
              >
                <div
                  className={`relative aspect-[3/4] rounded-t-full overflow-hidden bg-gradient-to-b ${
                    tones[i % tones.length]
                  }`}
                >
                  {image ? (
                    <Image
                      src={image}
                      alt={c.name}
                      fill
                      sizes="(max-width: 512px) 42vw, (max-width: 1024px) 33vw, 240px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="absolute inset-0 flex items-center justify-center font-display italic text-5xl small:text-6xl text-white/70"
                    >
                      {c.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="mt-4 text-center">
                  <p className="font-display text-lg small:text-xl leading-tight text-brand-ink group-hover:text-brand-plum transition-colors">
                    {c.name}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-brand-muted">
                    Shop now
                  </p>
                </div>
              </LocalizedClientLink>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
