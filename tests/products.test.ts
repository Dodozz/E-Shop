import assert from "node:assert/strict";
import test from "node:test";
import {
  getCategories,
  getCategoryBySlug,
  getFeaturedProducts,
  getProductBySlug,
  getProducts,
  getRelatedProducts,
} from "@/services/products";

test("filters products by category slug", () => {
  const homeProducts = getProducts("hogar");

  assert.equal(homeProducts.length, 3);
  assert.ok(homeProducts.every((product) => product.categoryId === "cat-home"));
});

test("falls back to all products when category slug is unknown", () => {
  assert.equal(getProducts("no-existe").length, getProducts().length);
});

test("finds products, categories and related products", () => {
  const product = getProductBySlug("aceite-corporal-calma");
  const category = getCategoryBySlug("cuidado");
  const relatedProducts = getRelatedProducts("prod-body-oil", "cat-care");

  assert.equal(product?.id, "prod-body-oil");
  assert.equal(category?.id, "cat-care");
  assert.ok(getCategories().length >= 3);
  assert.ok(getFeaturedProducts().length >= 3);
  assert.ok(relatedProducts.every((item) => item.categoryId === "cat-care"));
  assert.ok(relatedProducts.every((item) => item.id !== "prod-body-oil"));
});
