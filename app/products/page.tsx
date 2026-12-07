import { Suspense } from "react";
import Link from "next/link";
import ProductsContent from "../components/shop/products-content";

type ProductsPageProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const { category } = await searchParams;

  const pageTitle = category || "All Products";

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
          </li>

          <li aria-hidden="true">/</li>

          <li>
            <Link href="/products" className="hover:text-primary">
              Products
            </Link>
          </li>

          {category && (
            <>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-gray-800">
                {category}
              </li>
            </>
          )}
        </ol>
      </nav>

      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold sm:text-3xl">{pageTitle}</h1>

        <p className="mt-2 text-sm text-gray-500">
          Explore our collection of toys
        </p>
      </div>

      <Suspense
        fallback={<p className="py-10 text-center">Loading products...</p>}
      >
        <ProductsContent key={category ?? "all"} category={category} />
      </Suspense>
    </div>
  );
}
