"use client";

import { BarChart3, Boxes, ClipboardList, LogOut, Store } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAdminAuth } from "@/hooks/use-admin-auth";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/pedidos", label: "Pedidos", icon: ClipboardList },
  { href: "/admin/productos", label: "Productos", icon: Boxes },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, logout } = useAdminAuth();

  function handleLogout() {
    logout();
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-svh bg-warm-canvas">
      <header className="border-b border-line bg-charcoal text-soft-ivory">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-md bg-soft-ivory/10">
              <Store aria-hidden="true" className="size-5" strokeWidth={2} />
            </span>
            <span className="font-semibold">Admin E-Shop</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-soft-ivory/70 sm:block">
              {session?.name}
            </span>
            <Button
              variant="ghost"
              className="min-h-10 px-3 text-soft-ivory hover:bg-soft-ivory/10 hover:text-soft-ivory"
              onClick={handleLogout}
            >
              <LogOut aria-hidden="true" className="size-4" strokeWidth={2} />
              Salir
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[15rem_1fr] lg:px-8">
        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <nav
            aria-label="Navegacion admin"
            className="flex gap-2 overflow-x-auto rounded-lg border border-line bg-soft-ivory p-2 shadow-sm lg:flex-col lg:overflow-visible"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage ${
                    isActive
                      ? "bg-charcoal text-soft-ivory"
                      : "text-stone hover:bg-mist hover:text-charcoal"
                  }`}
                >
                  <item.icon aria-hidden="true" className="size-4" strokeWidth={2} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
