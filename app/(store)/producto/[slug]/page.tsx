import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { AddToCartPanel } from "@/components/products/add-to-cart-panel";
import { ProductGrid } from "@/components/products/product-grid";
import { formatCurrency } from "@/lib/utils/format";
import { products } from "@/lib/mock-data";
import {
  getCategoryById,
  getProductBySlug,
  getRelatedProducts,
} from "@/services/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Producto no encontrado",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryById(product.categoryId);
  const relatedProducts = getRelatedProducts(product.id, product.categoryId);

  return (
    <>
      <section className="bg-soft-ivory px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-mist">
            <Image
              src={product.images[0]?.src}
              alt={product.images[0]?.alt ?? product.name}
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="flex flex-wrap gap-2">
              {category ? <Badge tone="neutral">{category.name}</Badge> : null}
              {product.isFeatured ? <Badge tone="sage">Destacado</Badge> : null}
              <Badge tone={product.isAvailable ? "sage" : "clay"}>
                {product.isAvailable ? "Disponible" : "Agotado"}
              </Badge>
            </div>

            <h1 className="mt-5 text-4xl font-semibold leading-tight text-charcoal md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 text-lg leading-8 text-stone">{product.description}</p>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <p className="text-3xl font-semibold text-charcoal">
                {formatCurrency(product.priceCents)}
              </p>
              {product.compareAtPriceCents ? (
                <p className="pb-1 text-sm font-medium text-stone line-through">
                  {formatCurrency(product.compareAtPriceCents)}
                </p>
              ) : null}
            </div>

            <p className="mt-3 text-sm text-stone">{product.stock} unidades disponibles</p>

            <div className="mt-8">
              <AddToCartPanel product={product} />
            </div>

            <div className="mt-6">
              <ButtonLink href="/catalogo" variant="ghost">
                Volver al catalogo
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 ? (
        <section className="bg-warm-canvas px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Tambien podria gustarte"
              title="Mas piezas de la misma categoria"
            />
            <div className="mt-10">
              <ProductGrid products={relatedProducts} />
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
