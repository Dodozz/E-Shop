import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const metadata: Metadata = {
  title: "Admin login",
  description: "Login simulado para el panel administrativo.",
};

export default function AdminLoginPage() {
  return <AdminLoginForm />;
}
