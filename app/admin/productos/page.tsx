import type { Metadata } from "next";
import { AdminProductsOverview } from "@/components/admin/admin-products-overview";

export const metadata: Metadata = {
  title: "Admin productos",
  description: "Vista base de productos del prototipo e-commerce.",
};

export default function AdminProductsPage() {
  return <AdminProductsOverview />;
}
