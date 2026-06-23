import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-charcoal text-soft-ivory">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <p className="text-lg font-semibold">E-Shop</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-soft-ivory/72">
            Seleccion curada de piezas para rutinas simples, espacios calidos y
            compras sin friccion.
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-3 md:justify-end">
          <Link
            href="/"
            className="rounded-md px-3 py-2 text-sm text-soft-ivory/72 transition hover:bg-soft-ivory/10 hover:text-soft-ivory"
          >
            Inicio
          </Link>
          <Link
            href="/catalogo"
            className="rounded-md px-3 py-2 text-sm text-soft-ivory/72 transition hover:bg-soft-ivory/10 hover:text-soft-ivory"
          >
            Catalogo
          </Link>
        </div>
      </div>
    </footer>
  );
}
