"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";

import ProductsSidebar from "./products-sidebar";
import ProductsToolbar from "./products-toolbar";
import ProductsGrid from "./products-grid";
import Pagination from "./pagination";

import { products } from "../../lib/data/products";

type ProductsContentProps = {
  category?: string;
};

type SortOption = "default" | "low-high" | "high-low" | "rating";

const MIN_PRICE = 0;
const MAX_PRICE = 100;
const PRODUCTS_PER_PAGE = 6;

export default function ProductsContent({ category }: ProductsContentProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const sortParam = searchParams.get("sort");
  const pageParam = Number(searchParams.get("page"));
  const minPriceParam = searchParams.get("minPrice");
  const maxPriceParam = searchParams.get("maxPrice");
  const sortBy: SortOption =
    sortParam === "low-high" ||
    sortParam === "high-low" ||
    sortParam === "rating"
      ? sortParam
      : "default";

  const currentPage =
    Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const minPrice = minPriceParam === null ? MIN_PRICE : Number(minPriceParam);

  const maxPrice = maxPriceParam === null ? MAX_PRICE : Number(maxPriceParam);

  const validMinPrice =
    Number.isFinite(minPrice) && minPrice >= MIN_PRICE && minPrice <= MAX_PRICE
      ? minPrice
      : MIN_PRICE;

  const validMaxPrice =
    Number.isFinite(maxPrice) &&
    maxPrice >= validMinPrice &&
    maxPrice <= MAX_PRICE
      ? maxPrice
      : MAX_PRICE;

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = !category || product.category === category;

    const matchesPrice =
      product.price >= validMinPrice && product.price <= validMaxPrice;

    return matchesCategory && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "low-high":
        return a.price - b.price;
      case "high-low":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const currentProducts = sortedProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE,
  );

  const handlePriceChange = (min: number, max: number) => {
    const params = new URLSearchParams(searchParams.toString());

    if (min === MIN_PRICE) {
      params.delete("minPrice");
    } else {
      params.set("minPrice", String(min));
    }

    if (max === MAX_PRICE) {
      params.delete("maxPrice");
    } else {
      params.set("maxPrice", String(max));
    }

    // Reset pagination when price changes
    params.delete("page");

    const queryString = params.toString();

    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const handleSortChange = (value: SortOption) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "default") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }

    // Reset pagination when sorting changes
    params.delete("page");
    const queryString = params.toString();

    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };
  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());

    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }

    const queryString = params.toString();

    router.push(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };
  const closeFilter = () => setIsFilterOpen(false);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block">
        <ProductsSidebar
          minPrice={validMinPrice}
          maxPrice={validMaxPrice}
          onPriceChange={handlePriceChange}
        />
      </aside>

      <section aria-label="Product results" className="min-w-0">
        {/* Mobile Filter Button */}
        <div className="mb-4 lg:hidden">
          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-sm font-semibold"
          >
            <SlidersHorizontal size={18} />
            Filter
          </button>
        </div>

        <ProductsToolbar
          count={sortedProducts.length}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          viewMode={viewMode}
          onViewChange={setViewMode}
        />

        {sortedProducts.length > 0 ? (
          <>
            <ProductsGrid products={currentProducts} viewMode={viewMode} />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <p className="py-10 text-center text-gray-500">No products found.</p>
        )}
      </section>

      {/* Mobile Filter Drawer */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Overlay */}
          <button
            type="button"
            aria-label="Close filters"
            onClick={closeFilter}
            className="absolute inset-0 h-full w-full bg-black/50"
          />

          {/* Drawer */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Product filters"
            className="absolute left-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-5 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold">Filters</h2>

              <button
                type="button"
                onClick={closeFilter}
                aria-label="Close filters"
                className="rounded-full p-2 hover:bg-gray-100"
              >
                <X size={22} />
              </button>
            </div>

            <ProductsSidebar
              minPrice={minPrice}
              maxPrice={maxPrice}
              onPriceChange={handlePriceChange}
              onCategorySelect={closeFilter}
            />
          </aside>
        </div>
      )}
    </div>
  );
}
