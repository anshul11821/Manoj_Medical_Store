import { prisma } from "@/lib/prisma";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import ProductSidebar from "@/components/ProductSidebar";
import ProductSort from "@/components/ProductSort";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import type { Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

const DEFAULT_MAX_PRICE = 500;

function getOrderBy(sort?: string): Prisma.ProductOrderByWithRelationInput {
  switch (sort) {
    case "price-low":
      return { price: "asc" };
    case "price-high":
      return { price: "desc" };
    case "name":
      return { name: "asc" };
    default:
      return { createdAt: "desc" };
  }
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: {
    search?: string;
    category?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    inStock?: string;
    sort?: string;
  };
}) {
  const search = searchParams.search?.trim();
  const category = searchParams.category?.trim();
  const brand = searchParams.brand?.trim();
  const inStockOnly = searchParams.inStock === "true";
  const minPrice = Number(searchParams.minPrice ?? 0);
  const maxPrice = Number(searchParams.maxPrice ?? DEFAULT_MAX_PRICE);
  const sort = searchParams.sort;

  const priceAgg = await prisma.product.aggregate({
    _max: { price: true },
  });
  const catalogMaxPrice = Math.ceil(
    (priceAgg._max.price ?? DEFAULT_MAX_PRICE) / 10
  ) * 10;

  const brandRows = await prisma.product.findMany({
    where: { brand: { not: null } },
    select: { brand: true },
    distinct: ["brand"],
    orderBy: { brand: "asc" },
  });
  const brands = brandRows
    .map((row) => row.brand)
    .filter((b): b is string => Boolean(b));

  const products = await prisma.product.findMany({
    where: {
      AND: [
        search
          ? {
              OR: [
                { name: { contains: search } },
                { brand: { contains: search } },
              ],
            }
          : {},
        category && category !== "All" ? { category } : {},
        brand && brand !== "All" ? { brand } : {},
        minPrice > 0 ? { price: { gte: minPrice } } : {},
        maxPrice < catalogMaxPrice ? { price: { lte: maxPrice } } : {},
        inStockOnly ? { stockQuantity: { gt: 0 } } : {},
      ],
    },
    orderBy: getOrderBy(sort),
  });

  return (
    <>
      <Header />
      <Hero />

      <main
        id="products"
        className="mx-auto max-w-6xl scroll-mt-16 px-4 py-12"
      >
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="w-full shrink-0 lg:w-64">
            <Suspense>
              <ProductSidebar maxPrice={catalogMaxPrice} brands={brands} />
            </Suspense>
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {products.length}
                </span>{" "}
                product{products.length === 1 ? "" : "s"}
                {category && category !== "All" ? ` in ${category}` : ""}
                {brand && brand !== "All" ? ` by ${brand}` : ""}
                {search ? ` matching “${search}”` : ""}
              </p>
              <Suspense>
                <ProductSort />
              </Suspense>
            </div>

            {products.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
                No products found. Try adjusting your filters or search.
              </div>
            ) : (
              <ProductGrid products={products} />
            )}
          </div>
        </div>
      </main>

      <AboutSection />
      <ContactSection />
      <Footer />
    </>
  );
}
