import Link from "next/link";
import type { ProductCategory } from "@/types/product";

type CategoryNavProps = {
  categories: ProductCategory[];
  activeCategory?: string;
};

export function CategoryNav({ categories, activeCategory }: CategoryNavProps) {
  const baseClass =
    "inline-flex min-h-10 items-center justify-center rounded-md border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage";

  return (
    <nav aria-label="Categorias" className="flex flex-wrap gap-2">
      <Link
        href="/catalogo"
        className={`${baseClass} ${
          !activeCategory
            ? "border-charcoal bg-charcoal text-soft-ivory"
            : "border-line bg-soft-ivory text-stone hover:border-sage hover:text-moss"
        }`}
      >
        Todo
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/catalogo?categoria=${category.slug}`}
          className={`${baseClass} ${
            activeCategory === category.slug
              ? "border-charcoal bg-charcoal text-soft-ivory"
              : "border-line bg-soft-ivory text-stone hover:border-sage hover:text-moss"
          }`}
        >
          {category.name}
        </Link>
      ))}
    </nav>
  );
}
