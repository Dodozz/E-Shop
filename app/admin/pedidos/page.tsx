import type { Metadata } from "next";
import { AdminOrdersList } from "@/components/admin/admin-orders-list";

export const metadata: Metadata = {
  title: "Admin pedidos",
  description: "Lista de pedidos del prototipo e-commerce.",
};

export default function AdminOrdersPage() {
  return <AdminOrdersList />;
}
