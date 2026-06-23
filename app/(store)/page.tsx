import { ArrowRight, Leaf, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/products/product-grid";
import { getFeaturedProducts } from "@/services/products";

const values = [
  {
    icon: Leaf,
    title: "Materiales honestos",
    text: "Seleccion pensada para sentirse natural, duradera y facil de integrar.",
  },
  {
    icon: Truck,
    title: "Compra fluida",
    text: "Catalogo claro, precios visibles y una experiencia preparada para escalar.",
  },
  {
    icon: ShieldCheck,
    title: "Base confiable",
    text: "Componentes reutilizables y estructura lista para conectar datos reales.",
  },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-11rem)] items-end overflow-hidden bg-charcoal px-4 py-16 text-soft-ivory sm:px-6 lg:px-8">
        <Image
          src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1800&q=88"
          alt="Piezas de ceramica artesanal en tonos neutros"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(37,35,31,0.82),rgba(37,35,31,0.42)_48%,rgba(37,35,31,0.12))]" />
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase text-soft-ivory/72">
              Curaduria natural
            </p>
            <h1 className="mt-5 text-5xl font-semibold leading-none text-soft-ivory sm:text-6xl lg:text-7xl">
              E-Shop
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-soft-ivory/78 sm:text-lg">
              Una tienda sobria y calida para productos seleccionados con
              cuidado, lista para crecer hacia una experiencia de compra real.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/catalogo" icon={ArrowRight}>
                Ver catalogo
              </ButtonLink>
              <ButtonLink href="#destacados" variant="secondary">
                Destacados
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-soft-ivory px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {values.map((item) => (
            <div key={item.title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-md bg-mist text-moss">
                <item.icon aria-hidden="true" className="size-5" strokeWidth={2} />
              </span>
              <div>
                <h2 className="text-base font-semibold text-charcoal">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-stone">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="destacados" className="bg-warm-canvas px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Seleccion inicial"
              title="Piezas destacadas para presentar la marca"
            >
              <p>
                Productos mock con fotografia, categoria, disponibilidad y precio
                para validar la experiencia visual antes de conectar datos reales.
              </p>
            </SectionHeading>
            <ButtonLink href="/catalogo" variant="secondary" icon={ArrowRight}>
              Explorar todo
            </ButtonLink>
          </div>
          <div className="mt-10">
            <ProductGrid products={featuredProducts} />
          </div>
        </div>
      </section>
    </>
  );
}
