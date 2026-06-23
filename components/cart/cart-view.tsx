"use client";

import { ShoppingBag } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { OrderSummary } from "@/components/checkout/order-summary";
import { CartLineItem } from "@/components/cart/cart-line-item";
import { useCart } from "@/hooks/use-cart";

export function CartView() {
  const { lines, itemCount, subtotalCents, isHydrated } = useCart();

  if (!isHydrated) {
    return (
      <div className="rounded-lg border border-line bg-soft-ivory p-8 text-stone">
        Cargando carrito...
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="rounded-lg border border-line bg-soft-ivory p-8 text-center shadow-sm">
        <span className="mx-auto grid size-12 place-items-center rounded-md bg-mist text-moss">
          <ShoppingBag aria-hidden="true" className="size-6" strokeWidth={2} />
        </span>
        <h2 className="mt-5 text-2xl font-semibold text-charcoal">Tu carrito esta vacio</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-stone">
          Agrega productos desde el catalogo para simular una compra completa.
        </p>
        <ButtonLink href="/catalogo" className="mt-6">
          Ver catalogo
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="space-y-4">
        {lines.map((line) => (
          <CartLineItem key={line.product.id} line={line} />
        ))}
      </div>

      <div className="lg:sticky lg:top-24">
        <OrderSummary
          itemCount={itemCount}
          subtotalCents={subtotalCents}
          shippingCents={0}
          totalCents={subtotalCents}
        />
        <ButtonLink href="/checkout" className="mt-4 w-full">
          Continuar al checkout
        </ButtonLink>
      </div>
    </div>
  );
}
