"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { ArrowRightMini } from "@medusajs/icons"
import { Text, clx, useToggleState } from "@medusajs/ui"
import { Fragment } from "react"
import { Search, X } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CountrySelect from "../country-select"
import { HttpTypes } from "@medusajs/types"

const SideMenuItems = {
  Home: "/",
  Store: "/store",
  Account: "/account",
}

const SideMenu = ({ regions }: { regions: HttpTypes.StoreRegion[] | null }) => {
  const toggleState = useToggleState()

  return (
    <div className="h-full">
      <Popover className="h-full flex">
        {({ open, close }) => (
          <>
            <Popover.Button
              data-testid="nav-menu-button"
              className="relative h-full flex items-center px-3 py-2 rounded-md hover:bg-[#fff3d6] transition-colors duration-150"
            >
              Menu
            </Popover.Button>

            <Transition
              show={open}
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="translate-x-full opacity-0"
              enterTo="translate-x-0 opacity-100"
              leave="transition ease-in duration-200"
              leaveFrom="translate-x-0 opacity-100"
              leaveTo="translate-x-full opacity-0"
            >
              <PopoverPanel
                className="flex flex-col absolute right-0 top-12 sm:w-1/3 2xl:w-1/4 sm:min-w-min h-[calc(100vh-4rem)] z-80 text-sm m-2"
              >
                <div className="flex flex-col h-full z-80 bg-[#fcefbd] border border-[#f5e8b8] rounded-2xl shadow-lg justify-between p-6">
                  
                  {/* Close Button */}
                  <div className="flex justify-end mb-6">
                    <button
                      data-testid="close-menu-button"
                      onClick={close}
                      className="p-2 text-[1.25em] rounded-full hover:bg-[#fff3d6] transition-colors duration-150"
                    >
                      <X className="w-8 h-8 text-[#3b2f0b]" />
                    </button>
                  </div>

                  {/* Search Bar */}
                  <div className="mb-6">
                    <form role="search" action="/search" method="get" className="w-full sm:hidden">
                      <label htmlFor="nav-search" className="sr-only">
                        Search products, brands and categories
                      </label>
                      <div className="relative">
                        <input
                          id="nav-search"
                          name="q"
                          type="search"
                          placeholder="Search products, brands, categories..."
                          className="w-full h-11 rounded-full border border-[#f2dca3] bg-white/95 px-4 pr-12 text-sm placeholder:text-[#8f7940] focus:outline-none focus:ring-2 focus:ring-[#ffd37a] focus:ring-offset-1 transition-shadow duration-150 shadow-sm"
                        />
                        <button
                          type="submit"
                          aria-label="Search"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center rounded-full hover:bg-[#fff3d6] transition-colors duration-150"
                        >
                          <Search className="w-4 h-4 text-[#3b2f0b]" />
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Menu Items */}
                  <ul className="flex flex-col gap-6 items-start mb-6">
                    {Object.entries(SideMenuItems).map(([name, href]) => (
                      <li key={name}>
                        <LocalizedClientLink
                          href={href}
                          className="text-2xl font-semibold text-[#3b2f0b] hover:text-[#8f7940] transition-colors duration-150"
                          onClick={close}
                          data-testid={`${name.toLowerCase()}-link`}
                        >
                          {name}
                        </LocalizedClientLink>
                      </li>
                    ))}
                  </ul>

                  {/* Footer with region selector */}
                  <div className="flex flex-col gap-y-6 mt-auto">
                    <div
                      className="flex justify-between items-center"
                      onMouseEnter={toggleState.open}
                      onMouseLeave={toggleState.close}
                    >
                      {regions && (
                        <CountrySelect
                          toggleState={toggleState}
                          regions={regions}
                        />
                      )}
                      <ArrowRightMini
                        className={clx(
                          "transition-transform duration-150 text-[#3b2f0b]",
                          toggleState.state ? "-rotate-90" : ""
                        )}
                      />
                    </div>
                    <Text className="text-xs text-[#8f7940]">
                      © {new Date().getFullYear()} Kaafi. All rights reserved.
                    </Text>
                  </div>
                </div>
              </PopoverPanel>
            </Transition>
          </>
        )}
      </Popover>
    </div>
  )
}

export default SideMenu
