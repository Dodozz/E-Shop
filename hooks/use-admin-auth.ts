"use client";

import { useContext } from "react";
import { AdminAuthContext } from "@/components/admin/admin-auth-provider";

export function useAdminAuth() {
  const value = useContext(AdminAuthContext);

  if (!value) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider.");
  }

  return value;
}
