import { listProductsWithSort } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import ProductPreview from "@modules/products/components/product-preview"
import { Pagination } from "@modules/store/components/pagination"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

const PRODUCT_LIMIT = 12

type PaginatedProductsParams = {
  limit: number
  collection_id?: string[]
  category_id?: string[]
  id?: string[]
  order?: string
}

export default async function PaginatedProducts({
  sortBy,
  page,
  collectionId,
  categoryId,
  productsIds,
  countryCode,
}: {
  sortBy?: SortOptions
  page: number
  collectionId?: string
  categoryId?: string
  productsIds?: string[]
  countryCode: string
}) {
  const queryParams: PaginatedProductsParams = {
    limit: PRODUCT_LIMIT,
  }

  if (collectionId) {
    queryParams["collection_id"] = [collectionId]
  }

  if (categoryId) {
    queryParams["category_id"] = [categoryId]
  }

  if (productsIds) {
    queryParams["id"] = productsIds
  }

  if (sortBy === "created_at") {
    queryParams["order"] = "created_at"
  }

  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  let {
    response: { products, count },
  } = await listProductsWithSort({
    page,
    queryParams,
    sortBy,
    countryCode,
  })

  const totalPages = Math.ceil(count / PRODUCT_LIMIT)

  // If no products, show a friendly message (keeps Server Component only)
  if (!products || products.length === 0) {
    return (
      <>
        <div className="py-12 content-container text-center text-amber-800/70">
          No products found.
        </div>
        {totalPages > 1 && (
          <Pagination data-testid="product-pagination" page={page} totalPages={totalPages} />
        )}
      </>
    )
  }

  return (
    <>
      {/* Responsive flex grid:
          - mobile: w-full (1 col)
          - md: w-1/2 (2 cols)
          - lg: w-1/3 (3 cols)
          - xl+: w-1/4 (4 cols)
          Uses -mx-4 / px-4 to create horizontal gutters.
      */}
      <ul
        className="flex flex-wrap sm:flex-col md:flex-row  -mx-4 py-8 content-container gap-y-8 relative"
        data-testid="products-list"
        aria-live="polite"
      >
        {products.map((p) => {
          return (
            <li
              key={p.id}
              className="px-4 mb-8 sm:w-full md:w-1/2 lg:w-1/3 xl:w-1/4"
            >
              <div className="h-full flex flex-col">
                {/* If ProductPreview is a client component that's fine - props must be serializable */}
                <ProductPreview product={p} region={region} />
              </div>
            </li>
          )
        })}
      </ul>

      {totalPages > 1 && (
        <Pagination data-testid="product-pagination" page={page} totalPages={totalPages} />
      )}
    </>
  )
}
