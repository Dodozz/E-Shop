"use client";

import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils/format";
import {
  getDeliveryMethodLabel,
  getPaymentMethodLabel,
  getStoredOrderRecordByNumber,
} from "@/services/orders";
import type { OrderRecord } from "@/types/order";

type OrderConfirmationProps = {
  orderNumber: string;
};

export function OrderConfirmation({ orderNumber }: OrderConfirmationProps) {
  const [orderRecord, setOrderRecord] = useState<OrderRecord | null | undefined>();

  useEffect(() => {
    let isMounted = true;

    queueMicrotask(() => {
      if (!isMounted) {
        return;
      }

      setOrderRecord(getStoredOrderRecordByNumber(orderNumber) ?? null);
    });

    return () => {
      isMounted = false;
    };
  }, [orderNumber]);

  if (orderRecord === undefined) {
    return (
      <div className="rounded-lg border border-line bg-soft-ivory p-8 text-stone">
        Buscando pedido...
      </div>
    );
  }

  if (orderRecord === null) {
    return (
      <div className="rounded-lg border border-line bg-soft-ivory p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold text-charcoal">Pedido no encontrado</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-stone">
          Esta confirmacion vive en el navegador donde se genero el pedido.
        </p>
        <ButtonLink href="/catalogo" className="mt-6">
          Volver al catalogo
        </ButtonLink>
      </div>
    );
  }

  const { order } = orderRecord;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="rounded-lg border border-line bg-soft-ivory p-6 shadow-sm">
        <span className="grid size-12 place-items-center rounded-md bg-sage/10 text-moss">
          <CheckCircle2 aria-hidden="true" className="size-7" strokeWidth={2} />
        </span>
        <p className="mt-6 text-xs font-semibold uppercase text-moss">
          Pedido generado
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-charcoal">
          {order.orderNumber}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-stone">
          El pedido quedo registrado como venta simulada. En Fase 4 podra verse
          desde el panel administrativo.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-line bg-warm-canvas p-4">
            <p className="text-xs font-semibold uppercase text-stone">Cliente</p>
            <p className="mt-2 font-semibold text-charcoal">{order.customer.name}</p>
            <p className="mt-1 text-sm text-stone">{order.customer.email}</p>
            <p className="mt-1 text-sm text-stone">{order.customer.phone}</p>
          </div>
          <div className="rounded-md border border-line bg-warm-canvas p-4">
            <p className="text-xs font-semibold uppercase text-stone">Entrega</p>
            <p className="mt-2 font-semibold text-charcoal">
              {getDeliveryMethodLabel(order.deliveryMethod)}
            </p>
            <p className="mt-1 text-sm text-stone">{order.deliveryAddress}</p>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {order.items.map((item) => (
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
      </div>

      <aside className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm lg:sticky lg:top-24">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-charcoal">Resumen</h2>
          <Badge tone="sage">Nuevo</Badge>
        </div>
        <div className="mt-5 space-y-3 text-sm">
          <div className="flex items-center justify-between gap-4 text-stone">
            <span>Subtotal</span>
            <span>{formatCurrency(order.subtotalCents)}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-stone">
            <span>Envio</span>
            <span>
              {order.shippingCents === 0 ? "Sin costo" : formatCurrency(order.shippingCents)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 text-stone">
            <span>Pago</span>
            <span>{getPaymentMethodLabel(order.paymentMethod)}</span>
          </div>
          <div className="border-t border-line pt-4">
            <div className="flex items-center justify-between gap-4 text-base font-semibold text-charcoal">
              <span>Total</span>
              <span>{formatCurrency(order.totalCents)}</span>
            </div>
          </div>
        </div>
        <ButtonLink href="/catalogo" variant="secondary" className="mt-6 w-full">
          Seguir comprando
        </ButtonLink>
      </aside>
    </div>
  );
}
