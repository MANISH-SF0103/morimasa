import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function NewArrivals({
  region,
}: {
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      limit: 8,
      order: "-created_at",
      fields: "*variants.calculated_price",
    },
  }).catch(() => ({ response: { products: [] as HttpTypes.StoreProduct[] } }))

  if (!products.length) {
    return null
  }

  return (
    <section className="bg-brand-cream/60 py-16 small:py-24">
      <div className="content-container">
        <div className="flex flex-col small:flex-row small:items-end justify-between gap-4 mb-10 small:mb-14 text-center small:text-left">
          <div>
            <p className="eyebrow mb-3">Just Landed</p>
            <h2 className="section-title">Latest Collection</h2>
          </div>
          <LocalizedClientLink
            href="/store"
            className="self-center small:self-auto text-xs uppercase tracking-[0.2em] text-brand-plum link-underline"
          >
            View all
          </LocalizedClientLink>
        </div>

        <ul className="grid grid-cols-2 small:grid-cols-4 gap-x-4 gap-y-10 small:gap-x-6 small:gap-y-14">
          {products.map((product) => (
            <li key={product.id}>
              <ProductPreview product={product} region={region} isFeatured />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
