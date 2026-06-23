"use client";

import Link from "next/link";
import { AdminPageHeading } from "@/components/admin/admin-page-heading";
import { AdminProtectedShell } from "@/components/admin/admin-protected-shell";
import { OrderStatusBadge } from "@/components/admin/order-status-badge";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { ButtonLink } from "@/components/ui/button-link";
import { formatCurrency } from "@/lib/utils/format";
import {
  getDeliveryMethodLabel,
  getPaymentMethodLabel,
} from "@/services/orders";
import { useOrderRecords } from "@/hooks/use-order-records";

type AdminOrderDetailProps = {
  orderId: string;
};

export function AdminOrderDetail({ orderId }: AdminOrderDetailProps) {
  const { records, isHydrated, updateStatus } = useOrderRecords();
  const record = records.find((candidate) => candidate.order.id === orderId);

  return (
    <AdminProtectedShell>
      {!isHydrated ? (
        <div className="rounded-lg border border-line bg-soft-ivory p-6 text-stone">
          Cargando pedido...
        </div>
      ) : !record ? (
        <div>
          <AdminPageHeading
            eyebrow="Pedidos"
            title="Pedido no encontrado"
            description="Este pedido no existe en la persistencia local del navegador."
          />
          <ButtonLink href="/admin/pedidos">Volver a pedidos</ButtonLink>
        </div>
      ) : (
        <>
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <AdminPageHeading
              eyebrow="Detalle de pedido"
              title={record.order.orderNumber}
              description="Consulta cliente, productos, entrega, pago y estado operativo."
            />
            <div className="flex items-center gap-3">
              <OrderStatusBadge status={record.order.status} />
              <Link
                href="/admin/pedidos"
                className="text-sm font-semibold text-moss transition hover:text-charcoal"
              >
                Volver
              </Link>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1fr_22rem] xl:items-start">
            <div className="space-y-6">
              <section className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm">
                <h2 className="text-lg font-semibold text-charcoal">Productos comprados</h2>
                <div className="mt-5 space-y-3">
                  {record.order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-md border border-line bg-warm-canvas p-4"
                    >
                      <div>
                        <p className="font-semibold text-charcoal">{item.productName}</p>
                        <p className="mt-1 text-sm text-stone">
                          {item.quantity} x {formatCurrency(item.unitPriceCents)}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-charcoal">
                        {formatCurrency(item.subtotalCents)}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="grid gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm">
                  <h2 className="text-lg font-semibold text-charcoal">Cliente</h2>
                  <div className="mt-4 space-y-2 text-sm text-stone">
                    <p className="font-semibold text-charcoal">{record.order.customer.name}</p>
                    <p>{record.order.customer.email}</p>
                    <p>{record.order.customer.phone}</p>
                    <p>{record.order.customer.address}</p>
                  </div>
                </div>

                <div className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm">
                  <h2 className="text-lg font-semibold text-charcoal">Entrega y pago</h2>
                  <div className="mt-4 space-y-2 text-sm text-stone">
                    <p>
                      <span className="font-semibold text-charcoal">Entrega:</span>{" "}
                      {getDeliveryMethodLabel(record.order.deliveryMethod)}
                    </p>
                    <p>
                      <span className="font-semibold text-charcoal">Direccion:</span>{" "}
                      {record.order.deliveryAddress}
                    </p>
                    <p>
                      <span className="font-semibold text-charcoal">Pago:</span>{" "}
                      {getPaymentMethodLabel(record.order.paymentMethod)}
                    </p>
                    {record.order.notes ? (
                      <p>
                        <span className="font-semibold text-charcoal">Notas:</span>{" "}
                        {record.order.notes}
                      </p>
                    ) : null}
                  </div>
                </div>
              </section>
            </div>

            <aside className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm xl:sticky xl:top-24">
              <OrderStatusSelect
                status={record.order.status}
                onChange={(status) => updateStatus(record.order.id, status)}
              />

              <div className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex items-center justify-between gap-4 text-stone">
                  <span>Subtotal</span>
                  <span>{formatCurrency(record.order.subtotalCents)}</span>
                </div>
                <div className="flex items-center justify-between gap-4 text-stone">
                  <span>Envio</span>
                  <span>
                    {record.order.shippingCents === 0
                      ? "Sin costo"
                      : formatCurrency(record.order.shippingCents)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 text-base font-semibold text-charcoal">
                  <span>Total</span>
                  <span>{formatCurrency(record.order.totalCents)}</span>
                </div>
              </div>
            </aside>
          </div>
        </>
      )}
    </AdminProtectedShell>
  );
}
