import { getCategories } from "@/services/products";
import type { Product } from "@/types/product";
import { ProductCard } from "./product-card";

type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  const categories = getCategories();

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          category={categories.find((category) => category.id === product.categoryId)}
          priority={index < 3}
        />
      ))}
    </div>
  );
}
