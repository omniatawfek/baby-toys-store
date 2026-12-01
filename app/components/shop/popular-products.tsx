import Image from "next/image";
import Link from "next/link";

import { products } from "../../lib/data/products";

export default function PopularProducts() {
  const popularProducts = products.slice(0, 3);

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold">Popular Products</h2>

      <div className="space-y-4">
        {popularProducts.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="flex items-center gap-3 group"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
              <Image
                src="/product.png"
                alt={product.name}
                fill
                sizes="64px"
                className="object-contain p-1 transition-transform group-hover:scale-105"
              />
            </div>

            <div className="min-w-0 space-y-1">
              <h3 className="line-clamp-2 text-sm font-medium text-gray-800 transition-colors group-hover:text-primary">
                {product.name}
              </h3>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-primary">
                  ${product.price.toFixed(2)}
                </span>

                {product.oldPrice && (
                  <span className="text-xs text-gray-400 line-through">
                    ${product.oldPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
