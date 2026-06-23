"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AdminLoginFormValues } from "@/lib/validations/admin-login";
import {
  clearStoredAdminSession,
  createAdminSession,
  getStoredAdminSession,
  storeAdminSession,
  validateAdminCredentials,
  type AdminSession,
} from "@/services/admin-auth";

type AdminAuthContextValue = {
  session: AdminSession | null;
  isHydrated: boolean;
  login: (values: AdminLoginFormValues) => boolean;
  logout: () => void;
};

export const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(
  undefined,
);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let isMounted = true;

    queueMicrotask(() => {
      if (!isMounted) {
        return;
      }

      setSession(getStoredAdminSession());
      setIsHydrated(true);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback((values: AdminLoginFormValues) => {
    if (!validateAdminCredentials(values)) {
      return false;
    }

    const nextSession = createAdminSession(values);
    storeAdminSession(nextSession);
    setSession(nextSession);
    return true;
  }, []);

  const logout = useCallback(() => {
    clearStoredAdminSession();
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      session,
      isHydrated,
      login,
      logout,
    }),
    [session, isHydrated, login, logout],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}
