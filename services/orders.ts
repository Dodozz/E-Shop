import type {
  CartLine,
  DeliveryMethod,
  Order,
  OrderRecord,
  OrderStatus,
  PaymentMethod,
  Sale,
} from "@/types/order";
import type { CheckoutFormValues } from "@/lib/validations/checkout";

export const ORDERS_STORAGE_KEY = "eshop.orders.v1";

export const ORDER_STATUS_OPTIONS: Array<{
  value: OrderStatus;
  label: string;
}> = [
  { value: "new", label: "Nuevo" },
  { value: "preparing", label: "En preparacion" },
  { value: "shipped", label: "Enviado" },
  { value: "delivered", label: "Entregado" },
  { value: "cancelled", label: "Cancelado" },
];

export function calculateShippingCents(
  deliveryMethod: DeliveryMethod,
  subtotalCents: number,
) {
  if (deliveryMethod === "store_pickup" || subtotalCents === 0) {
    return 0;
  }

  return 12000;
}

export function getPaymentMethodLabel(paymentMethod: PaymentMethod) {
  const labels: Record<PaymentMethod, string> = {
    simulated_card: "Tarjeta simulada",
    cash_on_delivery: "Pago contra entrega",
  };

  return labels[paymentMethod];
}

export function getDeliveryMethodLabel(deliveryMethod: DeliveryMethod) {
  const labels: Record<DeliveryMethod, string> = {
    local_delivery: "Envio local",
    store_pickup: "Recoger en tienda",
  };

  return labels[deliveryMethod];
}

export function getOrderStatusLabel(status: OrderStatus) {
  return ORDER_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;
}

export function getOrderStatusTone(status: OrderStatus) {
  if (status === "cancelled") {
    return "clay";
  }

  if (status === "delivered" || status === "preparing" || status === "shipped") {
    return "sage";
  }

  return "neutral";
}

export function createOrderRecord(
  values: CheckoutFormValues,
  cartLines: CartLine[],
): OrderRecord {
  const now = new Date();
  const subtotalCents = cartLines.reduce((total, line) => total + line.subtotalCents, 0);
  const shippingCents = calculateShippingCents(values.deliveryMethod, subtotalCents);
  const totalCents = subtotalCents + shippingCents;
  const id = crypto.randomUUID();
  const orderNumber = `ESH-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.floor(Math.random() * 9000 + 1000)}`;

  const order: Order = {
    id,
    orderNumber,
    customer: {
      name: values.name,
      email: values.email,
      phone: values.phone,
      address: values.address,
    },
    items: cartLines.map((line) => ({
      id: crypto.randomUUID(),
      productId: line.product.id,
      productName: line.product.name,
      quantity: line.quantity,
      unitPriceCents: line.product.priceCents,
      subtotalCents: line.subtotalCents,
    })),
    subtotalCents,
    shippingCents,
    totalCents,
    paymentMethod: values.paymentMethod,
    deliveryMethod: values.deliveryMethod,
    deliveryAddress: values.address,
    notes: values.notes?.trim() || undefined,
    status: "new",
    createdAt: now.toISOString(),
  };

  const sale: Sale = {
    id: crypto.randomUUID(),
    orderId: id,
    totalCents,
    paymentStatus: "simulated",
    createdAt: now.toISOString(),
  };

  return { order, sale };
}

export function getStoredOrderRecords(): OrderRecord[] {
  if (typeof window === "undefined") {
    return [];
  }

  const rawValue = window.localStorage.getItem(ORDERS_STORAGE_KEY);

  if (!rawValue) {
    return [];
  }

  try {
    const parsedValue = JSON.parse(rawValue);
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch {
    return [];
  }
}

export function saveOrderRecord(orderRecord: OrderRecord) {
  const existingRecords = getStoredOrderRecords();
  saveOrderRecords([orderRecord, ...existingRecords]);
}

export function saveOrderRecords(orderRecords: OrderRecord[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orderRecords));
}

export function getStoredOrderRecordByNumber(orderNumber: string) {
  return getStoredOrderRecords().find(
    (record) => record.order.orderNumber === orderNumber,
  );
}
