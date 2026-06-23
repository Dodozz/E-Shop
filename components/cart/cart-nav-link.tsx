"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/hooks/use-cart";

export function CartNavLink() {
  const { itemCount, isHydrated } = useCart();
  const visibleCount = isHydrated ? itemCount : 0;

  return (
    <Link
      href="/carrito"
      aria-label={
        visibleCount === 1
          ? "Carrito con 1 producto"
          : `Carrito con ${visibleCount} productos`
      }
      className="relative inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-stone transition hover:bg-mist hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage sm:px-4"
    >
      <ShoppingCart aria-hidden="true" className="size-4" strokeWidth={2} />
      <span>Carrito</span>
      {visibleCount > 0 ? (
        <span className="grid min-w-5 place-items-center rounded-full bg-sage px-1.5 text-xs font-semibold text-soft-ivory">
          {visibleCount}
        </span>
      ) : null}
    </Link>
  );
}
