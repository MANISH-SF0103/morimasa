import { Suspense } from "react"

import { listCategories } from "@lib/data/categories"
import { ShoppingBag, User } from "@medusajs/icons"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import AnnouncementBar from "@modules/layout/components/announcement-bar"
import CartButton from "@modules/layout/components/cart-button"
import Search from "@modules/layout/components/search"
import SideMenu, { MenuCategory } from "@modules/layout/components/side-menu"

export default async function Nav() {
  const productCategories = await listCategories({
    fields: "id,name,handle,parent_category_id,rank",
  }).catch(() => [])

  const categories: MenuCategory[] = (productCategories ?? [])
    .filter((c) => !c.parent_category_id)
    .map((c) => ({ name: c.name, handle: c.handle }))

  return (
    <div className="sticky top-0 inset-x-0 z-50">
      <AnnouncementBar />
      <header className="relative bg-brand-ivory/95 backdrop-blur border-b border-brand-line">
        <nav className="content-container grid grid-cols-[1fr_auto_1fr] items-center h-16 small:h-20 text-brand-ink">
          {/* Left: menu on mobile, category links on desktop */}
          <div className="flex items-center h-full">
            <div className="small:hidden h-full">
              <SideMenu categories={categories} />
            </div>
            <ul className="hidden small:flex items-center gap-x-7 text-[13px] uppercase tracking-[0.14em]">
              <li>
                <LocalizedClientLink
                  href="/store"
                  className="link-underline hover:text-brand-plum"
                  data-testid="nav-store-link-desktop"
                >
                  New In
                </LocalizedClientLink>
              </li>
              {categories.slice(0, 4).map((c) => (
                <li key={c.handle}>
                  <LocalizedClientLink
                    href={`/categories/${c.handle}`}
                    className="link-underline hover:text-brand-plum whitespace-nowrap"
                  >
                    {c.name.replace(/ & .*/, "")}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Centre: wordmark */}
          <LocalizedClientLink
            href="/"
            className="font-display text-2xl small:text-[2rem] tracking-[0.24em] text-brand-plum pl-[0.24em]"
            data-testid="nav-store-link"
            aria-label="Morimasa home"
          >
            MORIMASA
          </LocalizedClientLink>

          {/* Right: search, account, cart */}
          <div className="flex items-center justify-end gap-x-5 h-full">
            <Search />
            <LocalizedClientLink
              className="hidden small:flex hover:text-brand-plum"
              href="/account"
              data-testid="nav-account-link"
              aria-label="My account"
            >
              <User />
            </LocalizedClientLink>
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="flex hover:text-brand-plum"
                  href="/cart"
                  data-testid="nav-cart-link"
                  aria-label="Cart"
                >
                  <ShoppingBag />
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
