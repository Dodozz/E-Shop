"use client";

import { Minus, Plus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import type { Product } from "@/types/product";

type AddToCartPanelProps = {
  product: Product;
};

export function AddToCartPanel({ product }: AddToCartPanelProps) {
  const [quantity, setQuantity] = useState(1);
  const [wasAdded, setWasAdded] = useState(false);
  const { addItem } = useCart();

  function handleAddToCart() {
    addItem(product, quantity);
    setWasAdded(true);
  }

  return (
    <div className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-charcoal">Cantidad</p>
        <div className="inline-flex items-center rounded-md border border-line bg-warm-canvas">
          <button
            type="button"
            aria-label="Reducir cantidad"
            className="grid size-11 place-items-center text-charcoal transition hover:text-moss disabled:opacity-40"
            disabled={quantity <= 1}
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
          >
            <Minus aria-hidden="true" className="size-4" strokeWidth={2} />
          </button>
          <span className="min-w-10 text-center text-sm font-semibold text-charcoal">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Aumentar cantidad"
            className="grid size-11 place-items-center text-charcoal transition hover:text-moss disabled:opacity-40"
            disabled={quantity >= product.stock}
            onClick={() => setQuantity((current) => Math.min(product.stock, current + 1))}
          >
            <Plus aria-hidden="true" className="size-4" strokeWidth={2} />
          </button>
        </div>
      </div>

      <Button className="mt-5 w-full" onClick={handleAddToCart}>
        <ShoppingCart aria-hidden="true" className="size-4" strokeWidth={2} />
        Agregar al carrito
      </Button>

      {wasAdded ? (
        <div className="mt-4 rounded-md border border-sage/30 bg-sage/10 p-3 text-sm text-moss">
          Producto agregado.{" "}
          <Link href="/carrito" className="font-semibold underline underline-offset-4">
            Ver carrito
          </Link>
        </div>
      ) : null}
    </div>
  );
}
