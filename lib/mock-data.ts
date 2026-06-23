import type { Product, ProductCategory } from "@/types/product";

export const categories: ProductCategory[] = [
  {
    id: "cat-care",
    name: "Cuidado",
    slug: "cuidado",
    description: "Texturas suaves, aromas discretos y rituales cotidianos.",
  },
  {
    id: "cat-home",
    name: "Hogar",
    slug: "hogar",
    description: "Piezas calidas para espacios tranquilos y funcionales.",
  },
  {
    id: "cat-accessories",
    name: "Accesorios",
    slug: "accesorios",
    description: "Detalles utiles con materiales honestos y acabados limpios.",
  },
];

export const products: Product[] = [
  {
    id: "prod-body-oil",
    categoryId: "cat-care",
    name: "Aceite corporal calma",
    slug: "aceite-corporal-calma",
    description: "Mezcla ligera con acabado sedoso para rutinas de noche.",
    priceCents: 62000,
    compareAtPriceCents: 74000,
    images: [
      {
        src: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
        alt: "Frasco cosmetico ambar sobre fondo claro",
      },
    ],
    stock: 18,
    isAvailable: true,
    isFeatured: true,
    createdAt: "2026-06-01T00:00:00.000Z",
  },
  {
    id: "prod-ceramic-set",
    categoryId: "cat-home",
    name: "Set de ceramica niebla",
    slug: "set-ceramica-niebla",
    description: "Dos piezas de mesa con esmalte mate y silueta organica.",
    priceCents: 98000,
    images: [
      {
        src: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1200&q=85",
        alt: "Piezas de ceramica artesanal en tonos neutros",
      },
    ],
    stock: 9,
    isAvailable: true,
    isFeatured: true,
    createdAt: "2026-06-02T00:00:00.000Z",
  },
  {
    id: "prod-linen-tote",
    categoryId: "cat-accessories",
    name: "Bolsa de lino diario",
    slug: "bolsa-lino-diario",
    description: "Bolsa amplia de fibras naturales para mercado o viaje corto.",
    priceCents: 54000,
    images: [
      {
        src: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85",
        alt: "Bolsa de tela clara con asas sobre superficie neutral",
      },
    ],
    stock: 24,
    isAvailable: true,
    isFeatured: true,
    createdAt: "2026-06-03T00:00:00.000Z",
  },
  {
    id: "prod-candle",
    categoryId: "cat-home",
    name: "Vela cedro suave",
    slug: "vela-cedro-suave",
    description: "Cera vegetal con notas amaderadas y vaso reutilizable.",
    priceCents: 46000,
    images: [
      {
        src: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=85",
        alt: "Vela encendida sobre mesa de madera clara",
      },
    ],
    stock: 31,
    isAvailable: true,
    isFeatured: false,
    createdAt: "2026-06-04T00:00:00.000Z",
  },
  {
    id: "prod-hand-cream",
    categoryId: "cat-care",
    name: "Crema de manos botanica",
    slug: "crema-manos-botanica",
    description: "Hidratacion rapida con aroma herbal y empaque compacto.",
    priceCents: 36000,
    images: [
      {
        src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=85",
        alt: "Productos de cuidado personal acomodados en fondo claro",
      },
    ],
    stock: 42,
    isAvailable: true,
    isFeatured: false,
    createdAt: "2026-06-05T00:00:00.000Z",
  },
  {
    id: "prod-cotton-throw",
    categoryId: "cat-home",
    name: "Manta de algodon crudo",
    slug: "manta-algodon-crudo",
    description: "Tejido respirable para sala, cama o terraza cubierta.",
    priceCents: 118000,
    images: [
      {
        src: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=1200&q=85",
        alt: "Manta clara doblada en una habitacion luminosa",
      },
    ],
    stock: 7,
    isAvailable: true,
    isFeatured: false,
    createdAt: "2026-06-06T00:00:00.000Z",
  },
];
