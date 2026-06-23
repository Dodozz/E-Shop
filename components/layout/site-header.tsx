import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { CartNavLink } from "@/components/cart/cart-nav-link";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catalogo" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-soft-ivory/92 backdrop-blur">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="E-Shop inicio">
          <span className="grid size-10 place-items-center rounded-md bg-charcoal text-soft-ivory">
            <ShoppingBag aria-hidden="true" className="size-5" strokeWidth={2} />
          </span>
          <span className="text-base font-semibold text-charcoal">E-Shop</span>
        </Link>

        <nav aria-label="Navegacion principal" className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-stone transition hover:bg-mist hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage sm:px-4"
            >
              {item.label}
            </Link>
          ))}
          <CartNavLink />
        </nav>
      </div>
    </header>
  );
}
