"use client";

import Image from "next/image";
import { AdminPageHeading } from "@/components/admin/admin-page-heading";
import { AdminProtectedShell } from "@/components/admin/admin-protected-shell";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils/format";
import { getCategories, getCategoryById, getProducts } from "@/services/products";

export function AdminProductsOverview() {
  const products = getProducts();
  const categories = getCategories();

  return (
    <AdminProtectedShell>
      <AdminPageHeading
        eyebrow="Productos"
        title="Catalogo interno"
        description="Vista base de productos mock. La edicion completa queda para una fase futura con base de datos."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm">
          <p className="text-sm text-stone">Productos</p>
          <p className="mt-2 text-3xl font-semibold text-charcoal">{products.length}</p>
        </div>
        <div className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm">
          <p className="text-sm text-stone">Categorias</p>
          <p className="mt-2 text-3xl font-semibold text-charcoal">{categories.length}</p>
        </div>
        <div className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm">
          <p className="text-sm text-stone">Stock total</p>
          <p className="mt-2 text-3xl font-semibold text-charcoal">
            {products.reduce((total, product) => total + product.stock, 0)}
          </p>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-soft-ivory shadow-sm">
        <table className="w-full min-w-[58rem] text-left text-sm">
          <thead className="bg-warm-canvas text-xs uppercase text-stone">
            <tr>
              <th className="px-5 py-4 font-semibold">Producto</th>
              <th className="px-5 py-4 font-semibold">Categoria</th>
              <th className="px-5 py-4 text-right font-semibold">Precio</th>
              <th className="px-5 py-4 text-right font-semibold">Stock</th>
              <th className="px-5 py-4 font-semibold">Estado</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const category = getCategoryById(product.categoryId);

              return (
                <tr key={product.id} className="border-t border-line">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative size-14 overflow-hidden rounded-md bg-mist">
                        <Image
                          src={product.images[0]?.src}
                          alt={product.images[0]?.alt ?? product.name}
                          fill
                          sizes="3.5rem"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-charcoal">{product.name}</p>
                        <p className="mt-1 text-xs text-stone">{product.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-stone">{category?.name ?? "Sin categoria"}</td>
                  <td className="px-5 py-4 text-right font-semibold text-charcoal">
                    {formatCurrency(product.priceCents)}
                  </td>
                  <td className="px-5 py-4 text-right text-stone">{product.stock}</td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge tone={product.isAvailable ? "sage" : "clay"}>
                        {product.isAvailable ? "Disponible" : "Agotado"}
                      </Badge>
                      {product.isFeatured ? <Badge tone="neutral">Destacado</Badge> : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AdminProtectedShell>
  );
}
