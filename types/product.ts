export type ProductCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
};

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string;
  priceCents: number;
  compareAtPriceCents?: number;
  images: ProductImage[];
  stock: number;
  isAvailable: boolean;
  isFeatured: boolean;
  createdAt: string;
};
