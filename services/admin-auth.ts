import type { AdminLoginFormValues } from "@/lib/validations/admin-login";

export const ADMIN_SESSION_STORAGE_KEY = "eshop.admin.session.v1";

export type AdminSession = {
  email: string;
  name: string;
  loggedInAt: string;
};

const DEMO_ADMIN = {
  email: "admin@eshop.local",
  password: "demo1234",
  name: "Admin Demo",
};

export function getDemoAdminCredentials() {
  return DEMO_ADMIN;
}

export function validateAdminCredentials(values: AdminLoginFormValues) {
  return (
    values.email.trim().toLowerCase() === DEMO_ADMIN.email &&
    values.password === DEMO_ADMIN.password
  );
}

export function createAdminSession(values: AdminLoginFormValues): AdminSession {
  return {
    email: values.email.trim().toLowerCase(),
    name: DEMO_ADMIN.name,
    loggedInAt: new Date().toISOString(),
  };
}

export function getStoredAdminSession(): AdminSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  const rawValue = window.localStorage.getItem(ADMIN_SESSION_STORAGE_KEY);

  if (!rawValue) {
    return null;
  }

  try {
    const parsedValue = JSON.parse(rawValue);

    if (
      typeof parsedValue?.email === "string" &&
      typeof parsedValue?.name === "string" &&
      typeof parsedValue?.loggedInAt === "string"
    ) {
      return parsedValue;
    }

    return null;
  } catch {
    return null;
  }
}

export function storeAdminSession(session: AdminSession) {
  window.localStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function clearStoredAdminSession() {
  window.localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
}
