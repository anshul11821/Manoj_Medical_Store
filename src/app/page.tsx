import { prisma } from "@/lib/prisma";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import SearchFilter from "@/components/SearchFilter";
import { Suspense } from "react";

// Storefront home — server component that reads search/category from the URL
// and renders the matching products in a responsive grid.
export const dynamic = "force-dynamic"; // always reflect the latest products

export default async function HomePage({
  searchParams,
}: {
  searchParams: { search?: string; category?: string };
}) {
  const search = searchParams.search?.trim();
  const category = searchParams.category?.trim();

  const products = await prisma.product.findMany({
    where: {
      AND: [
        search ? { name: { contains: search } } : {},
        category && category !== "All" ? { category } : {},
      ],
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <Header />
      <Hero />

      <main id="products" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-10">
        <h2 className="mb-4 text-2xl font-bold tracking-tight">
          Browse products
        </h2>

        <Suspense>
          <SearchFilter />
        </Suspense>

        <p className="mt-4 text-sm text-muted-foreground">
          {products.length} product{products.length === 1 ? "" : "s"}
          {category && category !== "All" ? ` in ${category}` : ""}
          {search ? ` matching “${search}”` : ""}
        </p>

        {products.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-border p-10 text-center text-muted-foreground">
            No products found. Try a different search or category.
          </div>
        ) : (
          <div className="mt-4">
            <ProductGrid products={products} />
          </div>
        )}
      </main>

      <footer className="mt-10 border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Manoj Medical &amp; General Store
      </footer>
    </>
  );
}
