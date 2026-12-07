import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { products } from "../../lib/data/products";
import ProductActions from "@/app/components/shop/product-actions";

type ProductDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;

  const product = products.find((product) => product.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-500">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        {" / "}
        <Link href="/products" className="hover:text-primary">
          Products
        </Link>
        {" / "}
        <span className="text-gray-800">{product.name}</span>
      </nav>

      {/* Product Details */}
      <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-12">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden rounded-xl border border-gray-100">
          <Image
            src="/product.png"
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-6"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>

            {product.oldPrice && (
              <span className="text-base text-gray-400 line-through">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex items-center gap-1"
              aria-label={`${product.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Image
                  key={index}
                  src="/star.png"
                  alt=""
                  width={16}
                  height={16}
                  className={
                    index < product.rating ? "opacity-100" : "opacity-30"
                  }
                />
              ))}
            </div>

            <span className="text-xs text-gray-500">
              ({product.reviewCount} Reviews)
            </span>
          </div>

          {/* Description */}
          <p className="text-sm leading-6 text-gray-500">
            {product.description}
          </p>

          {/* Share */}
          <div className="mt-2 flex items-center gap-3">
            <ProductActions product={product} />
          </div>
        </div>
      </div>
    </main>
  );
}
