import { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  MedusaError,
  ProductStatus,
} from "@medusajs/framework/utils"
import {
  createInventoryLevelsWorkflow,
  createProductsWorkflow,
} from "@medusajs/medusa/core-flows"

/**
 * Development only: adds 8 sample womenswear products (INR, sizes S-XL, no
 * images) so the storefront design can be previewed before the real catalogue
 * is imported. All handles start with "sample-"; delete them before launch.
 *
 * Run: cd apps/backend && npx medusa exec ./src/scripts/seed-sample-products.ts
 */
const SAMPLES = [
  { title: "Rose Mul Cotton Anarkali Kurta", category: "kurtis", price: 1499 },
  { title: "Ivory Chikankari Straight Kurta", category: "kurtis", price: 1899 },
  { title: "Plum Tiered Maxi Dress", category: "dresses", price: 2299 },
  { title: "Sage Linen Shirt Dress", category: "dresses", price: 1799 },
  { title: "Blush Puff-Sleeve Tunic Top", category: "tops", price: 999 },
  { title: "Indigo Block Print Co-ord Set", category: "co-ord-sets", price: 2499 },
  { title: "Gold Zari Festive Kurta Set", category: "ethnic", price: 3299 },
  { title: "Off-White Palazzo Pants", category: "bottoms", price: 899 },
]

const SIZES = ["S", "M", "L", "XL"]

export default async function seedSampleProducts({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  const { data: existing } = await query.graph({
    entity: "product",
    fields: ["id"],
    filters: { handle: SAMPLES.map((s) => slug(s.title)) },
  })
  if (existing.length) {
    logger.info("Sample products already exist, skipping.")
    return
  }

  const [{ data: categories }, { data: options }, { data: profiles }, { data: channels }, { data: locations }] =
    await Promise.all([
      query.graph({ entity: "product_category", fields: ["id", "handle"] }),
      query.graph({ entity: "product_option", fields: ["id", "title"] }),
      query.graph({ entity: "shipping_profile", fields: ["id"] }),
      query.graph({ entity: "sales_channel", fields: ["id"] }),
      query.graph({ entity: "stock_location", fields: ["id"] }),
    ])

  const sizeOption = options.find((o) => o.title === "Size")
  if (!sizeOption) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      "Size option not found. Run db:migrate first."
    )
  }

  const { result: products } = await createProductsWorkflow(container).run({
    input: {
      products: SAMPLES.map((s) => {
        const handle = slug(s.title)
        const code = handle.replace("sample-", "").slice(0, 18).toUpperCase()
        return {
          title: s.title,
          handle,
          description:
            "Sample product for design preview. Soft, breathable fabric with a relaxed fit. Replace with real catalogue data.",
          status: ProductStatus.PUBLISHED,
          weight: 400,
          category_ids: categories
            .filter((c) => c.handle === s.category)
            .map((c) => c.id),
          shipping_profile_id: profiles[0].id,
          options: [{ id: sizeOption.id }],
          variants: SIZES.map((size) => ({
            title: size,
            sku: `${code}-${size}`,
            options: { Size: size },
            prices: [{ amount: s.price, currency_code: "inr" }],
          })),
          sales_channels: channels.map((c) => ({ id: c.id })),
        }
      }),
    },
  })

  const { data: inventoryItems } = await query.graph({
    entity: "product_variant",
    fields: ["inventory_items.inventory_item_id"],
    filters: { product_id: products.map((p) => p.id) },
  })

  await createInventoryLevelsWorkflow(container).run({
    input: {
      inventory_levels: inventoryItems
        .flatMap((v) => v.inventory_items ?? [])
        .map((i) => ({
          inventory_item_id: i!.inventory_item_id,
          location_id: locations[0].id,
          stocked_quantity: 25,
        })),
    },
  })

  logger.info(`Created ${products.length} sample products.`)
}

function slug(title: string) {
  return (
    "sample-" +
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  )
}
