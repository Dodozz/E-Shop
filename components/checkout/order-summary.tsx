import { formatCurrency } from "@/lib/utils/format";

type OrderSummaryProps = {
  itemCount: number;
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
};

export function OrderSummary({
  itemCount,
  subtotalCents,
  shippingCents,
  totalCents,
}: OrderSummaryProps) {
  return (
    <div className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-charcoal">Resumen</h2>
      <div className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between gap-4 text-stone">
          <span>{itemCount} productos</span>
          <span>{formatCurrency(subtotalCents)}</span>
        </div>
        <div className="flex items-center justify-between gap-4 text-stone">
          <span>Envio</span>
          <span>{shippingCents === 0 ? "Sin costo" : formatCurrency(shippingCents)}</span>
        </div>
        <div className="border-t border-line pt-4">
          <div className="flex items-center justify-between gap-4 text-base font-semibold text-charcoal">
            <span>Total</span>
            <span>{formatCurrency(totalCents)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
