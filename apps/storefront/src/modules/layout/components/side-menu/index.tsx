"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { BarsThree, XMark } from "@medusajs/icons"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Fragment } from "react"

export type MenuCategory = {
  name: string
  handle: string
}

type SideMenuProps = {
  categories: MenuCategory[]
}

const secondaryLinks = [
  { name: "My Account", href: "/account" },
  { name: "Track Order", href: "/account/orders" },
  { name: "Shipping", href: "/shipping" },
  { name: "Returns & Exchange", href: "/returns" },
  { name: "Contact Us", href: "/contact" },
]

const SideMenu = ({ categories }: SideMenuProps) => {
  return (
    <Popover className="h-full flex">
      {({ open, close }) => (
        <>
          <Popover.Button
            data-testid="nav-menu-button"
            aria-label="Open menu"
            className="relative h-full flex items-center text-brand-ink focus:outline-none"
          >
            <BarsThree />
          </Popover.Button>

          {open && (
            <div
              className="fixed inset-0 z-[50] bg-brand-ink/30"
              onClick={close}
              data-testid="side-menu-backdrop"
            />
          )}

          <Transition
            show={open}
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 -translate-x-4"
            enterTo="opacity-100 translate-x-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-x-0"
            leaveTo="opacity-0 -translate-x-4"
          >
            <PopoverPanel className="fixed inset-y-0 left-0 z-[51] w-[86%] max-w-sm bg-brand-ivory shadow-xl">
              <div
                data-testid="nav-menu-popup"
                className="flex flex-col h-full overflow-y-auto"
              >
                <div className="flex items-center justify-between h-16 px-6 border-b border-brand-line">
                  <span className="font-display text-2xl tracking-[0.2em] text-brand-plum">
                    MORIMASA
                  </span>
                  <button
                    data-testid="close-menu-button"
                    onClick={close}
                    aria-label="Close menu"
                    className="text-brand-ink"
                  >
                    <XMark />
                  </button>
                </div>

                <nav className="px-6 py-8">
                  <p className="eyebrow mb-4">Shop</p>
                  <ul className="flex flex-col gap-4">
                    <li>
                      <LocalizedClientLink
                        href="/store"
                        onClick={close}
                        className="font-display text-2xl text-brand-ink"
                        data-testid="store-link"
                      >
                        New Arrivals
                      </LocalizedClientLink>
                    </li>
                    {categories.map((c) => (
                      <li key={c.handle}>
                        <LocalizedClientLink
                          href={`/categories/${c.handle}`}
                          onClick={close}
                          className="font-display text-2xl text-brand-ink"
                        >
                          {c.name}
                        </LocalizedClientLink>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-auto px-6 py-8 border-t border-brand-line bg-brand-cream">
                  <ul className="flex flex-col gap-3 text-sm text-brand-muted">
                    {secondaryLinks.map((l) => (
                      <li key={l.href}>
                        <LocalizedClientLink
                          href={l.href}
                          onClick={close}
                          className="hover:text-brand-plum"
                        >
                          {l.name}
                        </LocalizedClientLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </PopoverPanel>
          </Transition>
        </>
      )}
    </Popover>
  )
}

export default SideMenu
