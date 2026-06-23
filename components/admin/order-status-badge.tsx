import { Badge } from "@/components/ui/badge";
import { getOrderStatusLabel, getOrderStatusTone } from "@/services/orders";
import type { OrderStatus } from "@/types/order";

type OrderStatusBadgeProps = {
  status: OrderStatus;
};

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return <Badge tone={getOrderStatusTone(status)}>{getOrderStatusLabel(status)}</Badge>;
}
