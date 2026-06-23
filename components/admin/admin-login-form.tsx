"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/form-field";
import {
  adminLoginSchema,
  type AdminLoginFormValues,
} from "@/lib/validations/admin-login";
import { getDemoAdminCredentials } from "@/services/admin-auth";
import { useAdminAuth } from "@/hooks/use-admin-auth";

export function AdminLoginForm() {
  const router = useRouter();
  const { login, session, isHydrated } = useAdminAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const demoCredentials = getDemoAdminCredentials();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminLoginFormValues>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      email: demoCredentials.email,
      password: demoCredentials.password,
    },
  });

  useEffect(() => {
    if (!isHydrated || !session) {
      return;
    }

    router.replace("/admin/dashboard");
  }, [isHydrated, router, session]);

  function onSubmit(values: AdminLoginFormValues) {
    setFormError(null);

    if (!login(values)) {
      setFormError("Credenciales admin invalidas para este prototipo.");
      return;
    }

    router.replace("/admin/dashboard");
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-md flex-col justify-center px-4 py-12">
      <div className="rounded-lg border border-line bg-soft-ivory p-6 shadow-sm">
        <span className="grid size-12 place-items-center rounded-md bg-charcoal text-soft-ivory">
          <LockKeyhole aria-hidden="true" className="size-6" strokeWidth={2} />
        </span>
        <p className="mt-6 text-xs font-semibold uppercase text-moss">
          Administracion
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-charcoal">
          Iniciar sesion
        </h1>
        <p className="mt-3 text-sm leading-6 text-stone">
          Acceso simulado para revisar pedidos, ventas y productos del prototipo.
        </p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <TextField
            id="email"
            label="Correo"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <TextField
            id="password"
            label="Contrasena"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password")}
          />

          {formError ? (
            <div className="rounded-md border border-clay/30 bg-clay/10 p-3 text-sm text-clay">
              {formError}
            </div>
          ) : null}

          <Button type="submit" className="w-full" disabled={isSubmitting || !isHydrated}>
            Entrar al panel
          </Button>
        </form>

        <div className="mt-5 rounded-md border border-line bg-warm-canvas p-3 text-xs leading-5 text-stone">
          Demo: {demoCredentials.email} / {demoCredentials.password}
        </div>
      </div>
    </div>
  );
}
