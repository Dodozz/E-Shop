"use client";

import { ORDER_STATUS_OPTIONS } from "@/services/orders";
import type { OrderStatus } from "@/types/order";

type OrderStatusSelectProps = {
  status: OrderStatus;
  onChange: (status: OrderStatus) => void;
};

export function OrderStatusSelect({ status, onChange }: OrderStatusSelectProps) {
  return (
    <div>
      <label htmlFor="order-status" className="text-sm font-semibold text-charcoal">
        Estado del pedido
      </label>
      <select
        id="order-status"
        value={status}
        className="mt-2 min-h-11 w-full rounded-md border border-line bg-soft-ivory px-3 py-2 text-sm text-charcoal outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/20"
        onChange={(event) => onChange(event.target.value as OrderStatus)}
      >
        {ORDER_STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
