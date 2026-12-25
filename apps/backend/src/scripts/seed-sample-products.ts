import { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  MedusaError,
  ProductStatus,
} from "@medusajs/framework/utils"
import {
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  deleteProductsWorkflow,
  updateProductCategoriesWorkflow,
  updateProductOptionsWorkflow,
} from "@medusajs/medusa/core-flows"

/**
 * Development only: a test catalogue of women's wear (INR) with real photos so
 * the storefront can be previewed before the real catalogue is imported.
 *
 * Photos are free-to-use images from Unsplash (Unsplash License), hot-linked
 * from images.unsplash.com. Every handle starts with "sample-"; delete these
 * products before launch.
 *
 * Re-running replaces all existing "sample-" products.
 *
 * Run: cd apps/backend && npx medusa exec ./src/scripts/seed-sample-products.ts
 */

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=1000&h=1250&fit=crop&crop=top&q=80&fm=jpg`

type Sample = {
  title: string
  category: string
  price: number
  images: string[]
  description: string
  festive?: boolean
  sizes?: string[]
}

const STANDARD_SIZES = ["S", "M", "L", "XL", "XXL"]
const FREE_SIZE = ["Free Size"]

/** Categories this catalogue needs, in the order they appear on the site. */
const CATEGORIES = [
  { handle: "kurtis", name: "Kurtis & Kurta Sets" },
  { handle: "suit-sets", name: "Suit Sets" },
  { handle: "sarees", name: "Sarees" },
  { handle: "lehengas", name: "Lehengas" },
  { handle: "co-ord-sets", name: "Co-ord Sets" },
  { handle: "dresses", name: "Dresses" },
  { handle: "tops", name: "Tops & Tunics" },
  { handle: "ethnic", name: "Ethnic & Festive" },
  { handle: "bottoms", name: "Bottoms" },
]

const SAMPLES: Sample[] = [
  // Kurtis & kurta sets
  {
    title: "Ivory Hand Block Print Kurta Set",
    category: "kurtis",
    price: 1699,
    images: [img("1745313452052-0e4e341f326c")],
    description:
      "Straight cotton kurta in ivory with hand block-printed florals, paired with matching straight pants. Light and breathable for everyday wear.",
  },
  {
    title: "Blush Floral Print Kurta Set",
    category: "kurtis",
    price: 1599,
    images: [img("1741847639057-b51a25d42892")],
    description:
      "Soft pink cotton kurta with an all-over floral print and V-neckline, with matching pants.",
  },
  {
    title: "Wine Chikankari Georgette Kurta",
    category: "kurtis",
    price: 2199,
    festive: true,
    images: [
      img("1708534419572-6e6614a53ca1"),
      img("1708534246055-d7b149acb731"),
      img("1708534246051-7f47b279e94b"),
    ],
    description:
      "Deep wine georgette kurta with hand chikankari embroidery on the yoke and sleeves. Comes with an inner slip.",
  },
  {
    title: "White Chikankari Cotton Kurta",
    category: "kurtis",
    price: 1499,
    images: [img("1667665970124-2273c6ef3489")],
    description:
      "Classic white cotton kurta with all-over chikankari work. A wardrobe staple for summer days.",
  },
  {
    title: "Mustard Yoke-Embroidered Tiered Anarkali",
    category: "kurtis",
    price: 1899,
    images: [img("1760287363878-1a09af715b80")],
    description:
      "Flared, tiered anarkali kurta in mustard with colourful thread embroidery on the yoke.",
  },
  {
    title: "Indigo Paisley Print Anarkali Kurta",
    category: "kurtis",
    price: 1799,
    images: [img("1760287364219-160c234ded00")],
    description:
      "Indigo cotton anarkali with a traditional paisley print and gathered waist.",
  },
  {
    title: "Dove Grey Embroidered Kurta with Dupatta",
    category: "kurtis",
    price: 2099,
    images: [img("1773439877855-cd193d949717")],
    description:
      "Dove grey straight kurta with black thread embroidery, paired with a contrast dupatta.",
  },

  // Suit sets (names and prices of the first three follow morimasa.in)
  {
    title: "Linen Resham Buta Work Banarasi Suit With Linen Dupatta",
    category: "suit-sets",
    price: 1869,
    festive: true,
    images: [
      img("1759840278381-bf7d5e332050"),
      img("1759840278862-ef629e9b0f64"),
    ],
    description:
      "Linen Banarasi suit with resham buta work, matching bottoms and a woven linen dupatta.",
  },
  {
    title: "Cotton Silk Embroidery Designer Work Banarasi Suit With Cotton Silk Dupatta",
    category: "suit-sets",
    price: 1239,
    festive: true,
    images: [img("1780247585190-343fbb738c67")],
    description:
      "Cotton silk suit with designer embroidery at the neckline and sleeves, with a cotton silk dupatta.",
  },
  {
    title: "Tissue Silk Zari Buta Work Banarasi Suit With Tissue Dupatta",
    category: "suit-sets",
    price: 1869,
    festive: true,
    images: [img("1790499401365-24d8268efe7f")],
    description:
      "Tissue silk Banarasi suit with zari buta work, matching bottoms and a tissue dupatta.",
  },
  {
    title: "Emerald Sharara Suit with Printed Kurta",
    category: "suit-sets",
    price: 2699,
    festive: true,
    images: [
      img("1597983073750-16f5ded1321f"),
      img("1597983073540-684a10b15ab1"),
    ],
    description:
      "Printed short kurta with an emerald gota-trim sharara and a matching dupatta.",
  },
  {
    title: "Coral Pink Suit with Dupatta",
    category: "suit-sets",
    price: 2299,
    images: [img("1776436817748-f8e10a7e75b0")],
    description:
      "Coral pink kurta and salwar set with a contrast dupatta. Easy, elegant and comfortable.",
  },
  {
    title: "Champagne Embroidered Anarkali Suit",
    category: "suit-sets",
    price: 3499,
    festive: true,
    images: [img("1571908599407-cdb918ed83bf")],
    description:
      "Floor-length champagne anarkali with fine embroidery and a sheer net dupatta.",
  },

  // Sarees
  {
    title: "Peach Banarasi Silk Saree",
    category: "sarees",
    price: 3999,
    festive: true,
    sizes: FREE_SIZE,
    images: [img("1727430228383-aa1fb59db8bf")],
    description:
      "Peach Banarasi silk saree with a rich zari border and pallu. Includes an unstitched blouse piece.",
  },
  {
    title: "Crimson Kanjeevaram Silk Saree",
    category: "sarees",
    price: 4499,
    festive: true,
    sizes: FREE_SIZE,
    images: [img("1618901185975-d59f7091bcfe")],
    description:
      "Crimson Kanjeevaram-style silk saree with a woven gold border. Includes a blouse piece.",
  },
  {
    title: "Sunshine Floral Georgette Saree",
    category: "sarees",
    price: 1799,
    sizes: FREE_SIZE,
    images: [img("1769275061202-cf3ef67d7279")],
    description:
      "Light georgette saree in a bright multicolour floral print. Easy to drape for day events.",
  },
  {
    title: "Sea Green Kanjeevaram Silk Saree",
    category: "sarees",
    price: 4299,
    festive: true,
    sizes: FREE_SIZE,
    images: [img("1679006831648-7c9ea12e5807")],
    description:
      "Sea green silk saree with a subtle woven texture and gold border. Includes a blouse piece.",
  },
  {
    title: "Rani Pink Paithani Silk Saree",
    category: "sarees",
    price: 3799,
    festive: true,
    sizes: FREE_SIZE,
    images: [
      img("1617627143750-d86bc21e42bb"),
      img("1619516388835-2b60acc4049e"),
    ],
    description:
      "Rani pink and orange silk saree with a contrast pallu and zari motifs.",
  },
  {
    title: "Royal Purple Zari Border Silk Saree",
    category: "sarees",
    price: 3599,
    festive: true,
    sizes: FREE_SIZE,
    images: [img("1610030469983-98e550d6193c")],
    description:
      "Royal purple silk saree with a broad gold zari border and woven pallu.",
  },
  {
    title: "Lavender Pattu Silk Saree",
    category: "sarees",
    price: 3899,
    festive: true,
    sizes: FREE_SIZE,
    images: [img("1641699862936-be9f49b1c38d")],
    description:
      "Lavender pattu silk saree with gold buttis and a contrast border.",
  },
  {
    title: "Black and Silver Banarasi Saree",
    category: "sarees",
    price: 3299,
    festive: true,
    sizes: FREE_SIZE,
    images: [img("1610030469668-8e9f641aaf27")],
    description:
      "Black Banarasi saree with silver zari weaving. Includes a blouse piece.",
  },
  {
    title: "Mint Green Tissue Silk Saree",
    category: "sarees",
    price: 2899,
    sizes: FREE_SIZE,
    images: [img("1609748340041-f5d61e061ebc")],
    description:
      "Pale mint tissue silk saree with delicate woven motifs and a contrast blouse.",
  },
  {
    title: "Kerala Kasavu Cotton Saree",
    category: "sarees",
    price: 2499,
    festive: true,
    sizes: FREE_SIZE,
    images: [img("1612595391900-29390866733a")],
    description:
      "Off-white Kerala kasavu cotton saree with a gold border, worn with a red blouse.",
  },

  // Lehengas
  {
    title: "Blush Bridal Zardozi Lehenga",
    category: "lehengas",
    price: 14999,
    festive: true,
    images: [img("1746372283841-dbb3838f9935")],
    description:
      "Blush bridal lehenga with zardozi and sequin embroidery, a contrast blouse and a red dupatta.",
  },
  {
    title: "Maroon Flared Lehenga with Dupatta",
    category: "lehengas",
    price: 6999,
    festive: true,
    images: [img("1668371679302-a8ec781e876e")],
    description:
      "Flowing maroon lehenga with a full flare, matching blouse and dupatta.",
  },
  {
    title: "Marigold Embroidered Lehenga Set",
    category: "lehengas",
    price: 8999,
    festive: true,
    images: [img("1767955694884-d4bf352c23c2")],
    description:
      "Marigold lehenga with maroon border embroidery, matching blouse and dupatta.",
  },
  {
    title: "Teal Ruffle Lehenga",
    category: "lehengas",
    price: 7499,
    festive: true,
    images: [img("1619715613791-89d35b51ff81")],
    description:
      "Teal lehenga with layered ruffles and an embellished blouse.",
  },
  {
    title: "Mauve Sequin Lehenga",
    category: "lehengas",
    price: 9499,
    festive: true,
    images: [img("1649930055986-ca57250a7fd4")],
    description:
      "Mauve lehenga with tonal sequin embroidery and a ruffled off-shoulder blouse.",
  },
  {
    title: "Ivory Gota Work Lehenga",
    category: "lehengas",
    price: 7999,
    festive: true,
    images: [img("1729146768775-3662af38016e")],
    description:
      "Ivory lehenga with gota and mirror work, a sweetheart blouse and a sheer dupatta.",
  },
  {
    title: "Mustard Flared Skirt with Crop Top",
    category: "lehengas",
    price: 4499,
    festive: true,
    images: [img("1574847872646-abff244bbd87")],
    description:
      "Mustard flared skirt with a white crop top and a light dupatta. Ideal for mehendi and haldi.",
  },
  {
    title: "White Embroidered Lehenga with Net Dupatta",
    category: "lehengas",
    price: 6499,
    festive: true,
    images: [img("1601571115502-83ca3095735b")],
    description:
      "White lehenga with fine embroidery and a sheer net dupatta with a scalloped border.",
  },
  {
    title: "Rose Pink Bridal Lehenga",
    category: "lehengas",
    price: 12999,
    festive: true,
    images: [img("1794893552686-6dcb717f20df")],
    description:
      "Rose pink bridal lehenga with all-over embroidery and a matching veil dupatta.",
  },
  {
    title: "Mint Pastel Lehenga",
    category: "lehengas",
    price: 6999,
    festive: true,
    images: [img("1706943262117-b35de4ba50b4")],
    description:
      "Mint pastel lehenga with a soft net skirt and a pale yellow dupatta.",
  },
  {
    title: "Cobalt Sequin Lehenga",
    category: "lehengas",
    price: 7499,
    festive: true,
    images: [img("1632745994322-ac4f4bb36792")],
    description:
      "Cobalt blue lehenga with all-over sequins and an elbow-sleeve blouse.",
  },
  {
    title: "Red Bridal Lehenga with Zari Work",
    category: "lehengas",
    price: 15999,
    festive: true,
    images: [
      img("1610047614256-023d7c028d0b"),
      img("1610047614222-d33c39abfab2"),
    ],
    description:
      "Traditional red bridal lehenga with heavy zari and zardozi work and a matching dupatta.",
  },

  // Co-ord sets
  {
    title: "Rose Floral Collared Co-ord Set",
    category: "co-ord-sets",
    price: 1899,
    images: [img("1762777777819-4d9aa5529368")],
    description:
      "Pink floral short kurta with a collar and tie neck, paired with matching straight pants.",
  },
  {
    title: "Scarlet Floral Co-ord Set",
    category: "co-ord-sets",
    price: 1999,
    images: [img("1764928947261-f5687e0faa4a")],
    description:
      "Scarlet floral print shirt-style top with relaxed matching pants.",
  },
  {
    title: "Garden Floral Shirt Co-ord Set",
    category: "co-ord-sets",
    price: 1999,
    images: [img("1767785829347-cc13bd969514")],
    description:
      "Shirt and pant co-ord in a dark garden floral print. Relaxed fit, soft rayon fabric.",
  },
  {
    title: "Ikat Print Mandarin Collar Co-ord Set",
    category: "co-ord-sets",
    price: 2199,
    images: [
      img("1765529374927-052599af9c82"),
      img("1769063382706-8156b3b33eac"),
    ],
    description:
      "Mandarin collar top and pants in a bold teal and orange ikat print.",
  },
  {
    title: "Lilac Floral Co-ord Set",
    category: "co-ord-sets",
    price: 1899,
    images: [img("1766556514213-f85d80bf856b")],
    description:
      "Lilac floral print co-ord with a collared top and straight pants.",
  },
  {
    title: "Navy Leaf Embroidered Co-ord Set",
    category: "co-ord-sets",
    price: 2499,
    images: [
      img("1768289222345-64b6b53bf78b"),
      img("1768289222318-fd35f29a8403"),
    ],
    description:
      "Navy tunic with large gold leaf embroidery and matching pants.",
  },
  {
    title: "Red Floral Shirt and Trouser Co-ord",
    category: "co-ord-sets",
    price: 2099,
    images: [img("1768289222847-85d000729b7d")],
    description:
      "Red floral long shirt with wide-leg trousers. Easy to dress up or down.",
  },
  {
    title: "Blue Floral Short Kurta Co-ord",
    category: "co-ord-sets",
    price: 1999,
    images: [img("1767785829225-2f6d286c4cf5")],
    description:
      "Blue floral short kurta with a high collar and matching pants.",
  },

  // Dresses
  {
    title: "Mustard Sleeveless Shirt Dress",
    category: "dresses",
    price: 1599,
    images: [img("1789111161016-795db6925e99")],
    description:
      "Sleeveless cotton shirt dress in mustard with a self-tie waist belt.",
  },
  {
    title: "Red Polka Dot Midi Dress",
    category: "dresses",
    price: 1399,
    images: [img("1786865573488-220ead0edf93")],
    description:
      "Fitted red midi dress with a white polka dot print and V-neckline.",
  },
  {
    title: "Ivory Tiered Flared Dress",
    category: "dresses",
    price: 1499,
    images: [img("1721990336298-90832e791b5a")],
    description:
      "Light ivory tiered dress with full sleeves and a twirl-ready flare.",
  },
  {
    title: "Navy Embroidered Velvet Gown",
    category: "dresses",
    price: 4999,
    festive: true,
    images: [img("1610202631408-fa6ba0f39ca3")],
    description:
      "Navy velvet gown with gold embroidery. Made for receptions and evening events.",
  },
  {
    title: "Tropical Print Kaftan Dress",
    category: "dresses",
    price: 1299,
    images: [img("1700158777421-2fd9263cec53")],
    description:
      "Loose kaftan dress in a bright tropical print. Perfect for holidays.",
  },

  // Tops & tunics
  {
    title: "Rust Oversized Shirt",
    category: "tops",
    price: 999,
    images: [img("1760551600405-54c70e6d7f42")],
    description:
      "Oversized rust shirt in a soft brushed fabric. Wear it open over a crop top.",
  },
  {
    title: "Black Zari Embroidered Jacket Top",
    category: "tops",
    price: 1999,
    festive: true,
    images: [img("1733731402537-1b4d678f1191")],
    description:
      "Black cropped jacket top with gold zari embroidery. Pair with dhoti pants or a skirt.",
  },
  {
    title: "Patchwork Print Tunic",
    category: "tops",
    price: 1299,
    images: [img("1622049605334-72e1e4432346")],
    description:
      "Colourful patchwork print tunic with full sleeves. Pair with a skirt or jeans.",
  },
]

export default async function seedSampleProducts({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  // 1. Remove earlier sample products
  const { data: existing } = await query.graph({
    entity: "product",
    fields: ["id", "handle"],
    filters: { handle: { $like: "sample-%" } },
  })
  if (existing.length) {
    await deleteProductsWorkflow(container).run({
      input: { ids: existing.map((p) => p.id) },
    })
    logger.info(`Deleted ${existing.length} old sample products.`)
  }

  // 2. Categories: create missing ones and set their order
  const { data: currentCategories } = await query.graph({
    entity: "product_category",
    fields: ["id", "handle"],
  })
  const missing = CATEGORIES.filter(
    (c) => !currentCategories.some((cc) => cc.handle === c.handle)
  )
  if (missing.length) {
    await createProductCategoriesWorkflow(container).run({
      input: {
        product_categories: missing.map((c) => ({
          name: c.name,
          handle: c.handle,
          is_active: true,
        })),
      },
    })
    logger.info(`Created categories: ${missing.map((c) => c.handle).join(", ")}`)
  }

  const { data: categories } = await query.graph({
    entity: "product_category",
    fields: ["id", "handle"],
  })
  for (const [rank, c] of CATEGORIES.entries()) {
    const category = categories.find((cc) => cc.handle === c.handle)
    if (category) {
      await updateProductCategoriesWorkflow(container).run({
        input: { selector: { id: category.id }, update: { rank } },
      })
    }
  }

  // 3. Make sure the shared Size option has a "Free Size" value (sarees)
  const { data: options } = await query.graph({
    entity: "product_option",
    fields: ["id", "title", "values.value"],
  })
  const sizeOption = options.find((o) => o.title === "Size")
  if (!sizeOption) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      "Size option not found. Run db:migrate first."
    )
  }
  const sizeValues = (sizeOption.values ?? []).map((v) => v!.value)
  if (!sizeValues.includes("Free Size")) {
    await updateProductOptionsWorkflow(container).run({
      input: {
        selector: { id: sizeOption.id },
        update: { values: [...sizeValues, "Free Size"] },
      },
    })
  }

  // 4. Products
  const [{ data: profiles }, { data: channels }, { data: locations }] =
    await Promise.all([
      query.graph({ entity: "shipping_profile", fields: ["id"] }),
      query.graph({ entity: "sales_channel", fields: ["id"] }),
      query.graph({ entity: "stock_location", fields: ["id"] }),
    ])

  const categoryIds = (handles: string[]) =>
    categories.filter((c) => handles.includes(c.handle)).map((c) => c.id)

  const { result: products } = await createProductsWorkflow(container).run({
    input: {
      products: SAMPLES.map((s) => {
        const handle = slug(s.title)
        const code = handle.replace("sample-", "").slice(0, 18).toUpperCase()
        const sizes = s.sizes ?? STANDARD_SIZES
        return {
          title: s.title,
          handle,
          description: s.description,
          status: ProductStatus.PUBLISHED,
          weight: sizes === FREE_SIZE ? 700 : 400,
          thumbnail: s.images[0],
          images: s.images.map((url) => ({ url })),
          category_ids: categoryIds(
            s.festive && s.category !== "ethnic"
              ? [s.category, "ethnic"]
              : [s.category]
          ),
          shipping_profile_id: profiles[0].id,
          options: [{ id: sizeOption.id }],
          variants: sizes.map((size) => ({
            title: size,
            sku: `${code}-${size.replace(/\s+/g, "").toUpperCase()}`,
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
