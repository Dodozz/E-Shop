"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils/format";
import { useCart } from "@/hooks/use-cart";
import type { CartLine } from "@/types/order";

type CartLineItemProps = {
  line: CartLine;
};

export function CartLineItem({ line }: CartLineItemProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <article className="grid gap-4 rounded-lg border border-line bg-soft-ivory p-4 shadow-sm sm:grid-cols-[7rem_1fr]">
      <Link
        href={`/producto/${line.product.slug}`}
        className="relative aspect-square overflow-hidden rounded-md bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
      >
        <Image
          src={line.product.images[0]?.src}
          alt={line.product.images[0]?.alt ?? line.product.name}
          fill
          sizes="7rem"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link
            href={`/producto/${line.product.slug}`}
            className="text-lg font-semibold text-charcoal transition hover:text-moss"
          >
            {line.product.name}
          </Link>
          <p className="mt-2 text-sm leading-6 text-stone">{line.product.description}</p>
          <p className="mt-3 text-sm font-semibold text-moss">
            {formatCurrency(line.product.priceCents)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <div className="inline-flex items-center rounded-md border border-line bg-warm-canvas">
            <button
              type="button"
              aria-label="Reducir cantidad"
              className="grid size-10 place-items-center text-charcoal transition hover:text-moss disabled:opacity-40"
              disabled={line.quantity <= 1}
              onClick={() => updateQuantity(line.product.id, line.quantity - 1)}
            >
              <Minus aria-hidden="true" className="size-4" strokeWidth={2} />
            </button>
            <span className="min-w-10 text-center text-sm font-semibold text-charcoal">
              {line.quantity}
            </span>
            <button
              type="button"
              aria-label="Aumentar cantidad"
              className="grid size-10 place-items-center text-charcoal transition hover:text-moss disabled:opacity-40"
              disabled={line.quantity >= line.product.stock}
              onClick={() => updateQuantity(line.product.id, line.quantity + 1)}
            >
              <Plus aria-hidden="true" className="size-4" strokeWidth={2} />
            </button>
          </div>

          <button
            type="button"
            aria-label="Eliminar producto"
            className="grid size-10 place-items-center rounded-md border border-clay/30 bg-clay/10 text-clay transition hover:bg-clay hover:text-soft-ivory"
            onClick={() => removeItem(line.product.id)}
          >
            <Trash2 aria-hidden="true" className="size-4" strokeWidth={2} />
          </button>

          <p className="min-w-24 text-right text-sm font-semibold text-charcoal">
            {formatCurrency(line.subtotalCents)}
          </p>
        </div>
      </div>
    </article>
  );
}
