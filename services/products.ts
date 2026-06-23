import { categories, products } from "@/lib/mock-data";

export function getCategories() {
  return categories;
}

export function getProducts(categorySlug?: string) {
  if (!categorySlug) {
    return products;
  }

  const category = categories.find((item) => item.slug === categorySlug);

  if (!category) {
    return products;
  }

  return products.filter((product) => product.categoryId === category.id);
}

export function getFeaturedProducts() {
  return products.filter((product) => product.isFeatured);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategoryBySlug(slug?: string) {
  if (!slug) {
    return undefined;
  }

  return categories.find((category) => category.slug === slug);
}

export function getCategoryById(id: string) {
  return categories.find((category) => category.id === id);
}

export function getRelatedProducts(productId: string, categoryId: string) {
  return products
    .filter((product) => product.categoryId === categoryId && product.id !== productId)
    .slice(0, 3);
}
