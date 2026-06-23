import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Carrito",
  description: "Carrito de compras editable del prototipo e-commerce.",
};

export default function CartPage() {
  return (
    <section className="bg-warm-canvas px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Carrito" title="Revisa tu seleccion">
          <p>
            Ajusta cantidades o elimina productos antes de pasar al checkout
            simulado.
          </p>
        </SectionHeading>
        <div className="mt-10">
          <CartView />
        </div>
      </div>
    </section>
  );
}
