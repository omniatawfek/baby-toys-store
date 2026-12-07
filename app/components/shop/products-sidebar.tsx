import Link from "next/link";
import PriceFilter from "./price-filter";
import PopularProducts from "./popular-products";

type ProductsSidebarProps = {
  minPrice: number;
  maxPrice: number;
  onCategorySelect?: () => void;
  onPriceChange: (min: number, max: number) => void;
};

const categories = [
  "Playsets",
  "Control Toys",
  "Educational Toys",
  "Eco-Friendly Toys",
  "Stuffed Toys",
  "Type 1",
  "Type 2",
];

export default function ProductsSidebar({
  minPrice,
  maxPrice,
  onPriceChange,
  onCategorySelect,
}: ProductsSidebarProps) {
  return (
    <aside className="space-y-8">
      <section>
        <h2 className="mb-4 text-lg font-bold">Product Categories</h2>

        <ul className="space-y-3">
          <li>
            <Link
              href="/products"
              onClick={onCategorySelect}
              className="text-sm text-gray-600 hover:text-primary"
            >
              All Categories
            </Link>
          </li>

          {categories.map((category) => (
            <li key={category}>
              <Link
                onClick={onCategorySelect}
                href={`/products?category=${encodeURIComponent(category)}`}
                className="text-sm text-gray-600 transition-colors hover:text-primary"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <PriceFilter
        key={`${minPrice}-${maxPrice}`}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onPriceChange={onPriceChange}
      />

      <PopularProducts />
    </aside>
  );
}
