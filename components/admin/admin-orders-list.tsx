"use client";

import Link from "next/link";
import { AdminPageHeading } from "@/components/admin/admin-page-heading";
import { AdminProtectedShell } from "@/components/admin/admin-protected-shell";
import { OrderStatusBadge } from "@/components/admin/order-status-badge";
import { ButtonLink } from "@/components/ui/button-link";
import { formatCurrency } from "@/lib/utils/format";
import { useOrderRecords } from "@/hooks/use-order-records";

export function AdminOrdersList() {
  const { records, isHydrated } = useOrderRecords();

  return (
    <AdminProtectedShell>
      <AdminPageHeading
        eyebrow="Pedidos"
        title="Lista de pedidos"
        description="Pedidos generados desde el checkout simulado. Cada pedido incluye cliente, productos, pago y entrega."
      />

      {!isHydrated ? (
        <div className="rounded-lg border border-line bg-soft-ivory p-6 text-stone">
          Cargando pedidos...
        </div>
      ) : records.length === 0 ? (
        <div className="rounded-lg border border-line bg-soft-ivory p-8 text-center shadow-sm">
          <h2 className="text-2xl font-semibold text-charcoal">No hay pedidos todavia</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-stone">
            Genera una compra desde el flujo publico para que aparezca aqui.
          </p>
          <ButtonLink href="/catalogo" className="mt-6">
            Ir al catalogo
          </ButtonLink>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-soft-ivory shadow-sm">
          <table className="w-full min-w-[56rem] text-left text-sm">
            <thead className="bg-warm-canvas text-xs uppercase text-stone">
              <tr>
                <th className="px-5 py-4 font-semibold">Pedido</th>
                <th className="px-5 py-4 font-semibold">Cliente</th>
                <th className="px-5 py-4 font-semibold">Fecha</th>
                <th className="px-5 py-4 font-semibold">Estado</th>
                <th className="px-5 py-4 text-right font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.order.id} className="border-t border-line">
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/pedidos/${record.order.id}`}
                      className="font-semibold text-charcoal transition hover:text-moss"
                    >
                      {record.order.orderNumber}
                    </Link>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-charcoal">{record.order.customer.name}</p>
                    <p className="mt-1 text-xs text-stone">{record.order.customer.email}</p>
                  </td>
                  <td className="px-5 py-4 text-stone">
                    {new Date(record.order.createdAt).toLocaleDateString("es-MX")}
                  </td>
                  <td className="px-5 py-4">
                    <OrderStatusBadge status={record.order.status} />
                  </td>
                  <td className="px-5 py-4 text-right font-semibold text-charcoal">
                    {formatCurrency(record.order.totalCents)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminProtectedShell>
  );
}
