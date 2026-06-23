import assert from "node:assert/strict";
import test from "node:test";
import { checkoutSchema } from "@/lib/validations/checkout";
import { products } from "@/lib/mock-data";
import {
  calculateShippingCents,
  createOrderRecord,
  getDeliveryMethodLabel,
  getOrderStatusLabel,
  getPaymentMethodLabel,
} from "@/services/orders";
import type { CartLine } from "@/types/order";

const sampleProduct = products[0];

const cartLines: CartLine[] = [
  {
    product: sampleProduct,
    quantity: 2,
    subtotalCents: sampleProduct.priceCents * 2,
  },
];

test("validates checkout payloads", () => {
  const result = checkoutSchema.safeParse({
    name: "Cliente Demo",
    email: "cliente@example.com",
    phone: "5551234567",
    address: "Calle Demo 123",
    deliveryMethod: "local_delivery",
    paymentMethod: "simulated_card",
    notes: "Tocar la puerta",
  });

  assert.equal(result.success, true);
});

test("rejects invalid checkout payloads", () => {
  const result = checkoutSchema.safeParse({
    name: "A",
    email: "correo-invalido",
    phone: "1",
    address: "x",
    deliveryMethod: "local_delivery",
    paymentMethod: "simulated_card",
  });

  assert.equal(result.success, false);
});

test("calculates shipping by delivery method", () => {
  assert.equal(calculateShippingCents("local_delivery", 10000), 12000);
  assert.equal(calculateShippingCents("store_pickup", 10000), 0);
  assert.equal(calculateShippingCents("local_delivery", 0), 0);
});

test("creates order and sale records from cart lines", () => {
  const values = checkoutSchema.parse({
    name: "Cliente Demo",
    email: "cliente@example.com",
    phone: "5551234567",
    address: "Calle Demo 123",
    deliveryMethod: "local_delivery",
    paymentMethod: "simulated_card",
    notes: "",
  });

  const record = createOrderRecord(values, cartLines);

  assert.match(record.order.orderNumber, /^ESH-\d{8}-\d{4}$/);
  assert.equal(record.order.items.length, 1);
  assert.equal(record.order.status, "new");
  assert.equal(record.order.subtotalCents, sampleProduct.priceCents * 2);
  assert.equal(record.order.shippingCents, 12000);
  assert.equal(record.sale.orderId, record.order.id);
  assert.equal(record.sale.paymentStatus, "simulated");
});

test("returns user-facing labels for order values", () => {
  assert.equal(getPaymentMethodLabel("simulated_card"), "Tarjeta simulada");
  assert.equal(getDeliveryMethodLabel("store_pickup"), "Recoger en tienda");
  assert.equal(getOrderStatusLabel("preparing"), "En preparacion");
});
