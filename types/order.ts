import type { Product } from "@/types/product";

export type CartItem = {
  productId: string;
  quantity: number;
};

export type CartLine = {
  product: Product;
  quantity: number;
  subtotalCents: number;
};

export type Customer = {
  name: string;
  email: string;
  phone: string;
  address: string;
};

export type DeliveryMethod = "local_delivery" | "store_pickup";

export type PaymentMethod = "simulated_card" | "cash_on_delivery";

export type OrderStatus = "new" | "preparing" | "shipped" | "delivered" | "cancelled";

export type PaymentStatus = "simulated" | "pending" | "failed" | "refunded";

export type OrderItem = {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPriceCents: number;
  subtotalCents: number;
};

export type Order = {
  id: string;
  orderNumber: string;
  customer: Customer;
  items: OrderItem[];
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  paymentMethod: PaymentMethod;
  deliveryMethod: DeliveryMethod;
  deliveryAddress: string;
  notes?: string;
  status: OrderStatus;
  createdAt: string;
};

export type Sale = {
  id: string;
  orderId: string;
  totalCents: number;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

export type OrderRecord = {
  order: Order;
  sale: Sale;
};
