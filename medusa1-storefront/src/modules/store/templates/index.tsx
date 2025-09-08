import { Suspense } from "react"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { Filter } from "lucide-react";
import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Hero Banner with floating elements */}
      <div className="relative overflow-hidden bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-200/15 rounded-full blur-3xl animate-pulse [animation-delay:2s]"></div>
        </div>

        {/* Floating decorative shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-4 h-4 bg-amber-400 rotate-45 animate-float"></div>
          <div className="absolute top-40 right-32 w-6 h-6 bg-orange-400 rounded-full animate-float [animation-delay:1s]"></div>
          <div className="absolute bottom-32 left-1/3 w-3 h-3 bg-amber-500 rotate-45 animate-float [animation-delay:3s]"></div>
        </div>

        <div className="relative z-10 px-4 py-20 text-center max-w-4xl mx-auto">
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-amber-200/50 text-amber-800 rounded-full text-sm font-medium backdrop-blur-sm">
              Premium Collection
            </span>
          </div>

          <h1
            className="text-5xl md:text-7xl font-extralight text-amber-900 mb-8 tracking-tight"
            data-testid="store-page-title"
          >
            Discover
            <span className="block text-amber-700 font-light">Excellence</span>
          </h1>

          <p className="text-xl text-amber-800/80 max-w-2xl mx-auto leading-relaxed mb-8">
            Immerse yourself in our handpicked selection of extraordinary products,
            each piece telling its own story of craftsmanship and quality.
          </p>

          {/* Stats or highlights */}
          <div className="flex justify-center items-center space-x-8 text-amber-700">
            <div className="text-center">
              <div className="text-2xl font-light">500+</div>
              <div className="text-sm opacity-80">Products</div>
            </div>
            <div className="w-px h-8 bg-amber-400"></div>
            <div className="text-center">
              <div className="text-2xl font-light">Premium</div>
              <div className="text-sm opacity-80">Quality</div>
            </div>
            <div className="w-px h-8 bg-amber-400"></div>
            <div className="text-center">
              <div className="text-2xl font-light">Curated</div>
              <div className="text-sm opacity-80">Selection</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative mt-1 z-20">
        <div className="max-w-[1/4] mx-auto px-4 flex justify-end">
          {/* Filters Bar - Horizontal Layout */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-amber-200/50 mb-8 overflow-hidden">
            <div className="px-8 py-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-light text-amber-900">
                  Filter & Refine
                </h2>
              </div>
              <div className="border-t border-amber-200/50">
                <RefinementList sortBy={sort} />
              </div>
            </div>
          </div>

        </div>
        <div>
          {/* Products Grid Container */}
          <div
            className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl border border-amber-200/50 overflow-hidden"
            data-testid="category-container"
          >
            {/* Products Header with enhanced design */}
            <div className="relative px-8 py-8 bg-gradient-to-r from-white/90 to-amber-50/90">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400"></div>

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-400 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" />
                      </svg>
                    </div>
                    <h2 className="text-3xl font-light text-amber-900">Our Collection</h2>
                  </div>
                  <p className="text-amber-800/70 text-lg">
                    Every piece carefully selected for discerning taste
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="hidden md:flex items-center space-x-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-200 to-orange-200 rounded-2xl opacity-60 rotate-12"></div>
                    <div className="w-8 h-8 bg-gradient-to-br from-amber-300 to-orange-300 rounded-xl opacity-80 -rotate-12"></div>
                    <div className="w-6 h-6 bg-gradient-to-br from-amber-400 to-orange-400 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="px-8 py-12">
              <Suspense
                fallback={
                  <div className="space-y-8">
                    {/* Enhanced loading animation */}
                    <div className="flex flex-col items-center justify-center py-16">
                      <div className="relative">
                        <div className="w-16 h-16 border-4 border-amber-200 rounded-full"></div>
                        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-amber-500 rounded-full border-t-transparent animate-spin"></div>
                      </div>
                      <p className="text-amber-700 mt-4 font-light">Loading our finest collection...</p>
                    </div>
                    <SkeletonProductGrid />
                  </div>
                }
              >
                {/* PaginatedProducts renders the responsive flex grid */}
                <PaginatedProducts sortBy={sort} page={pageNumber} countryCode={countryCode} />
              </Suspense>
            </div>

          </div>
        </div>
      </div>


      {/* Enhanced Footer Section */}
      <div className="mt-24 py-20 bg-gradient-to-t from-amber-100/50 to-transparent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-2xl"></div>
            <div className="relative bg-white/60 backdrop-blur-sm rounded-full px-8 py-4 border border-amber-200">
              <div className="flex items-center justify-center space-x-6 text-amber-800">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-sm font-medium">Handcrafted</span>
                </div>
                <div className="w-px h-4 bg-amber-400"></div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <span className="text-sm font-medium">Premium Quality</span>
                </div>
                <div className="w-px h-4 bg-amber-400"></div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-sm font-medium">Timeless Design</span>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-light text-amber-900 mb-4">
            Where Quality Meets Passion
          </h3>
          <p className="text-amber-800/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Each product in our collection represents a commitment to excellence,
            bringing you the finest materials and craftsmanship from around the world.
          </p>
        </div>
      </div>

    </div>
  )
}

export default StoreTemplate