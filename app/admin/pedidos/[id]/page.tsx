import type { Metadata } from "next";
import { AdminOrderDetail } from "@/components/admin/admin-order-detail";

export const metadata: Metadata = {
  title: "Admin detalle de pedido",
  description: "Detalle de pedido y cambio de estado.",
};

type AdminOrderDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AdminOrderDetailPage({
  params,
}: AdminOrderDetailPageProps) {
  const { id } = await params;

  return <AdminOrderDetail orderId={id} />;
}
