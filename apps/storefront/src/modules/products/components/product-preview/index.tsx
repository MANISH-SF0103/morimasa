import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  const discount =
    cheapestPrice?.price_type === "sale"
      ? Number(cheapestPrice.percentage_diff)
      : 0

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block"
    >
      <div data-testid="product-wrapper">
        <div className="relative">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            alt={product.title}
            size="full"
            isFeatured={isFeatured}
            hoverSwap
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-brand-plum text-white text-[10px] uppercase tracking-[0.16em] px-2.5 py-1">
              {discount}% off
            </span>
          )}
        </div>
        <div className="mt-3 small:mt-4 flex flex-col gap-1">
          <p
            className="text-[13px] small:text-sm text-brand-ink leading-snug line-clamp-2"
            data-testid="product-title"
          >
            {product.title}
          </p>
          <div className="flex items-baseline gap-x-2 text-sm">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
