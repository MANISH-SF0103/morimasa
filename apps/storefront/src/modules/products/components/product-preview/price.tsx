import { clx } from "@modules/common/components/ui"
import { VariantPrice } from "types/global"

export default async function PreviewPrice({ price }: { price: VariantPrice }) {
  if (!price) {
    return null
  }

  const onSale = price.price_type === "sale"

  return (
    <>
      <span
        className={clx("font-medium", onSale ? "text-brand-rose-deep" : "text-brand-ink")}
        data-testid="price"
      >
        {price.calculated_price}
      </span>
      {onSale && (
        <span
          className="line-through text-brand-muted text-xs"
          data-testid="original-price"
        >
          {price.original_price}
        </span>
      )}
    </>
  )
}
