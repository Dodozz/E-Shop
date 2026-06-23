"use client";

import { BadgeDollarSign, ClipboardList, PackageCheck } from "lucide-react";
import Link from "next/link";
import { AdminPageHeading } from "@/components/admin/admin-page-heading";
import { AdminProtectedShell } from "@/components/admin/admin-protected-shell";
import { MetricCard } from "@/components/admin/metric-card";
import { OrderStatusBadge } from "@/components/admin/order-status-badge";
import { formatCurrency } from "@/lib/utils/format";
import { useOrderRecords } from "@/hooks/use-order-records";

export function AdminDashboard() {
  const { records, isHydrated } = useOrderRecords();

  const totalSalesCents = records.reduce(
    (total, record) => total + record.sale.totalCents,
    0,
  );
  const productsSold = records.reduce(
    (total, record) =>
      total +
      record.order.items.reduce((itemTotal, item) => itemTotal + item.quantity, 0),
    0,
  );
  const recentOrders = records.slice(0, 5);

  return (
    <AdminProtectedShell>
      <AdminPageHeading
        eyebrow="Ventas"
        title="Dashboard administrativo"
        description="Metricas basicas calculadas desde los pedidos generados en el checkout simulado."
      />

      {!isHydrated ? (
        <div className="rounded-lg border border-line bg-soft-ivory p-6 text-stone">
          Cargando ventas...
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard
              label="Total de ventas"
              value={formatCurrency(totalSalesCents)}
              icon={BadgeDollarSign}
            />
            <MetricCard
              label="Pedidos"
              value={String(records.length)}
              icon={ClipboardList}
            />
            <MetricCard
              label="Productos vendidos"
              value={String(productsSold)}
              icon={PackageCheck}
            />
          </div>

          <section className="mt-8 rounded-lg border border-line bg-soft-ivory p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-charcoal">Pedidos recientes</h2>
              <Link
                href="/admin/pedidos"
                className="text-sm font-semibold text-moss transition hover:text-charcoal"
              >
                Ver todos
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <p className="mt-5 text-sm leading-6 text-stone">
                Aun no hay pedidos. Genera una compra desde el checkout para ver
                informacion aqui.
              </p>
            ) : (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[44rem] text-left text-sm">
                  <thead className="text-xs uppercase text-stone">
                    <tr className="border-b border-line">
                      <th className="py-3 pr-4 font-semibold">Pedido</th>
                      <th className="py-3 pr-4 font-semibold">Cliente</th>
                      <th className="py-3 pr-4 font-semibold">Estado</th>
                      <th className="py-3 pr-4 text-right font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((record) => (
                      <tr key={record.order.id} className="border-b border-line/70">
                        <td className="py-4 pr-4">
                          <Link
                            href={`/admin/pedidos/${record.order.id}`}
                            className="font-semibold text-charcoal transition hover:text-moss"
                          >
                            {record.order.orderNumber}
                          </Link>
                        </td>
                        <td className="py-4 pr-4 text-stone">{record.order.customer.name}</td>
                        <td className="py-4 pr-4">
                          <OrderStatusBadge status={record.order.status} />
                        </td>
                        <td className="py-4 pr-4 text-right font-semibold text-charcoal">
                          {formatCurrency(record.order.totalCents)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </AdminProtectedShell>
  );
}
