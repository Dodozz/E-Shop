import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/checkout/order-confirmation";

export const metadata: Metadata = {
  title: "Confirmacion de pedido",
  description: "Confirmacion del pedido simulado.",
};

type ConfirmationPageProps = {
  params: Promise<{
    orderNumber: string;
  }>;
};

export default async function ConfirmationPage({ params }: ConfirmationPageProps) {
  const { orderNumber } = await params;

  return (
    <section className="bg-warm-canvas px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <OrderConfirmation orderNumber={decodeURIComponent(orderNumber)} />
      </div>
    </section>
  );
}
