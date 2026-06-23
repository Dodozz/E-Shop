"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { useAdminAuth } from "@/hooks/use-admin-auth";

export function AdminProtectedShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { session, isHydrated } = useAdminAuth();

  useEffect(() => {
    if (!isHydrated || session) {
      return;
    }

    router.replace("/admin/login");
  }, [isHydrated, router, session]);

  if (!isHydrated) {
    return (
      <div className="grid min-h-svh place-items-center bg-warm-canvas px-4 text-stone">
        Cargando sesion admin...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="grid min-h-svh place-items-center bg-warm-canvas px-4 text-stone">
        Redirigiendo al login...
      </div>
    );
  }

  return <AdminShell>{children}</AdminShell>;
}
