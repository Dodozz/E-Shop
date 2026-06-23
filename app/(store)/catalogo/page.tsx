import type { Metadata } from "next";
import { CategoryNav } from "@/components/products/category-nav";
import { ProductGrid } from "@/components/products/product-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCategories, getCategoryBySlug, getProducts } from "@/services/products";

export const metadata: Metadata = {
  title: "Catalogo",
  description: "Catalogo visual con productos mock y filtros por categoria.",
};

type CatalogPageProps = {
  searchParams?: Promise<{
    categoria?: string;
  }>;
};

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;
  const activeCategory = params?.categoria;
  const categories = getCategories();
  const products = getProducts(activeCategory);
  const category = getCategoryBySlug(activeCategory);

  return (
    <>
      <section className="border-b border-line bg-soft-ivory px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Catalogo"
            title={category ? category.name : "Todos los productos"}
          >
            <p>
              {category
                ? category.description
                : "Seleccion mock de productos para probar jerarquia visual, filtros y tarjetas reutilizables."}
            </p>
          </SectionHeading>
          <CategoryNav categories={categories} activeCategory={activeCategory} />
        </div>
      </section>

      <section className="bg-warm-canvas px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-stone">
              {products.length} productos
            </p>
            <p className="hidden text-sm text-stone sm:block">MXN</p>
          </div>
          <ProductGrid products={products} />
        </div>
      </section>
    </>
  );
}
