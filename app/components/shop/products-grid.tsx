import type { Product } from "../../types/product";
import ProductCard from "../ui/product-card";

type ViewMode = "grid" | "list";

type ProductsGridProps = {
  products: Product[];
  viewMode: ViewMode;
};

export default function ProductsGrid({
  products,
  viewMode,
}: ProductsGridProps) {
  return (
    <div
      className={
        viewMode === "grid"
          ? "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
          : "flex flex-col gap-6"
      }
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} viewMode={viewMode} />
      ))}
    </div>
  );
}
