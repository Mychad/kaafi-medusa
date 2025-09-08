"use client"

import { Suspense } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import { Search } from "lucide-react"
import { StoreRegion } from "@medusajs/types"

interface NavProps {
  regions: StoreRegion[]
}

export default function Nav({ regions }: NavProps) {
  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      {/* Header / Navbar */}
      <header className="relative h-16 mx-auto border-b duration-200 bg-[#fcefbd] border-[#f5e8b8]">
        <nav className="content-container txt-xsmall-plus text-[#3b2f0b] flex items-center justify-between w-full h-full text-small-regular gap-x-4">
          
          {/* Left: Brand */}
          <div className="flex items-center h-full">
            <LocalizedClientLink
              href="/"
              className="inline-flex items-center gap-2 focus:outline-none"
              data-testid="nav-store-link"
            >
              <img
                src="/Kaafi.jpeg"
                width={100}
                height={40}
                alt="Kaafi Logo"
                className="h-10 w-auto transition-transform duration-300 ease-in-out hover:scale-105 hover:brightness-110 hover:drop-shadow-md rounded-sm"
              />
            </LocalizedClientLink>
          </div>

          {/* Center: Search bar (hidden below md) */}
          <div className="flex-1 px-4 max-w-2xl w-full sm:block hidden">
            <form role="search" action="/search" method="get" className="w-full">
              <label htmlFor="nav-search" className="sr-only">
                Search products, brands and categories
              </label>
              <div className="relative">
                <input
                  id="nav-search"
                  name="q"
                  type="search"
                  placeholder="Search products, brands, categories..."
                  className="w-full h-11 rounded-full border px-4 pr-12 text-sm placeholder:text-[#8f7940] bg-white/95 border-[#f2dca3] focus:outline-none focus:ring-2 focus:ring-[#ffd37a] focus:ring-offset-1 transition-shadow duration-150 shadow-sm"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-3 rounded-full txt-xsmall-plus hover:bg-[#fff3d6] transition-colors duration-150"
                >
                  <Search />
                </button>
              </div>
            </form>
          </div>

          {/* Right: Menu, Cart, Account */}
          <div className="flex items-center gap-x-4 h-full">
            {/* SideMenu */}
            <div className="h-full flex items-center">
              <div className="rounded-md px-2 py-1 hover:bg-[#fff3d6] text-[1.5em] transition-colors duration-150">
                <SideMenu regions={regions} />
              </div>
            </div>

            {/* Cart */}
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="flex items-center gap-2 px-3 py-1 rounded-md text-[1.5em] hover:bg-[#fff3d6] transition-colors duration-150"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  <span>Cart</span>
                  <span className="bg-white/80 px-2 py-0.5 rounded-full border border-[#f2dca3] text-sm">
                    0
                  </span>
                </LocalizedClientLink>
              }
            >
              <div className="flex items-center px-3 py-1 rounded-md text-[1.5em] hover:bg-[#fff3d6] transition-colors duration-150">
                <CartButton />
              </div>
            </Suspense>

            {/* Account */}
            <div className="hidden small:flex items-center">
              <LocalizedClientLink
                className="px-3 py-1 rounded-md hover:bg-[#fff3d6] text-[1.5em] transition-colors duration-150"
                href="/account"
                data-testid="nav-account-link"
              >
                Account
              </LocalizedClientLink>
            </div>
          </div>
        </nav>
      </header>
    </div>
  )
}
