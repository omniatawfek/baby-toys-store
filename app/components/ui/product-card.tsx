import Image from "next/image";
import type { Product } from "../../types/product";
import Link from "next/link";

type ProductCardProps = {
  product: Product;
  viewMode: "grid" | "list";
};

export default function ProductCard({ product, viewMode }: ProductCardProps) {
  const isList = viewMode === "list";

  return (
    <article
      className={`group min-w-0 ${isList ? "flex gap-4 sm:gap-6" : "w-full"}`}
    >
      {/* Product Image */}
      <div
        className={`relative overflow-hidden rounded-lg ${
          isList
            ? "aspect-square w-28 shrink-0 sm:w-40"
            : "aspect-square w-full"
        }`}
      >
        <Link
          href={`/products/${product.id}`}
          className="absolute inset-0 z-10"
        >
          <Image
            src="/product.png"
            alt={product.name}
            fill
            sizes={
              isList
                ? "160px"
                : "(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
            }
            className="object-contain p-3 transition-transform duration-300 "
          />
        </Link>

        {product.isOnSale && (
          <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            Sale
          </span>
        )}
      </div>

      {/* Product Info */}
      <div
        className={`min-w-0 space-y-2 px-4 py-3 ${isList ? "flex-1" : "w-full"}`}
      >
        <h3 className="line-clamp-2 font-semibold text-gray-800">
          <Link
            href={`/products/${product.id}`}
            className="hover:text-primary transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        {/* Rating */}
        <div
          className="flex items-center gap-1"
          aria-label={`${product.rating} out of 5 stars`}
        >
          {Array.from({ length: product.rating }).map((_, index) => (
            <Image key={index} src="/star.png" alt="" width={14} height={14} />
          ))}
        </div>

        {/* Price */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>

          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
