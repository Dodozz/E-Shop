import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Checkout simulado para generar un pedido mock.",
};

export default function CheckoutPage() {
  return (
    <section className="bg-warm-canvas px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Checkout" title="Datos para el pedido">
          <p>
            Este flujo no procesa pagos reales. Solo genera un pedido y una venta
            simulada para validar la experiencia e-commerce.
          </p>
        </SectionHeading>
        <div className="mt-10">
          <CheckoutForm />
        </div>
      </div>
    </section>
  );
}
