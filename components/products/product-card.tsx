import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils/format";
import type { Product, ProductCategory } from "@/types/product";

type ProductCardProps = {
  product: Product;
  category?: ProductCategory;
  priority?: boolean;
};

export function ProductCard({ product, category, priority = false }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-line bg-soft-ivory shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={`/producto/${product.slug}`}
        aria-label={`Ver producto ${product.name}`}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-mist">
          <Image
            src={product.images[0]?.src}
            alt={product.images[0]?.alt ?? product.name}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {category ? <Badge tone="neutral">{category.name}</Badge> : null}
            {product.isFeatured ? (
              <Badge tone="sage">
                <Sparkles aria-hidden="true" className="mr-1 size-3" />
                Destacado
              </Badge>
            ) : null}
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg font-semibold leading-snug text-charcoal">{product.name}</h3>
            <p className="shrink-0 text-sm font-semibold text-moss">
              {formatCurrency(product.priceCents)}
            </p>
          </div>
          <p className="mt-3 min-h-12 text-sm leading-6 text-stone">{product.description}</p>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
            <span className="text-xs font-medium text-stone">
              {product.stock} disponibles
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal transition group-hover:text-moss">
              Ver producto
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
