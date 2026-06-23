import { prisma } from "@/lib/prisma";
import Header from "@/components/Header";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, discountPercent } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

// Product detail page — shows every field of one product.
export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
  });

  if (!product) notFound();

  const inStock = product.stockQuantity > 0;
  const discount = discountPercent(product.price, product.mrp);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Link
          href="/"
          className="text-sm text-primary hover:underline"
        >
          ← Back to all products
        </Link>

        <div className="mt-4 grid gap-6 rounded-xl border border-border bg-card p-4 shadow-sm sm:grid-cols-2 sm:p-6">
          {/* Image */}
          <div className="aspect-square w-full overflow-hidden rounded-lg bg-muted">
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                No image
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <span className="text-xs font-medium uppercase tracking-wide text-primary">
              {product.category}
            </span>
            <h1 className="mt-1 text-2xl font-bold text-foreground">
              {product.name}
            </h1>
            {product.brand && (
              <p className="mt-1 text-sm text-muted-foreground">
                by {product.brand}
              </p>
            )}

            <div className="mt-4 flex items-center gap-3">
              <span className="text-3xl font-bold text-foreground">
                {formatPrice(product.price)}
              </span>
              {discount && (
                <>
                  <span className="text-base text-muted-foreground line-through">
                    {formatPrice(product.mrp as number)}
                  </span>
                  <span className="rounded-md bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <Badge
                className={
                  inStock
                    ? "bg-emerald-600 hover:bg-emerald-600"
                    : ""
                }
                variant={inStock ? "default" : "destructive"}
              >
                {inStock ? `In stock (${product.stockQuantity})` : "Out of stock"}
              </Badge>
              {product.prescriptionRequired && (
                <Badge variant="outline" className="text-rose-600 dark:text-rose-400">
                  ℞ Prescription required
                </Badge>
              )}
            </div>

            {product.unit && (
              <p className="mt-3 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Pack:</span>{" "}
                {product.unit}
              </p>
            )}
            {product.expiryDate && (
              <p className="mt-1 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Expiry:</span>{" "}
                {new Date(product.expiryDate).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                })}
              </p>
            )}

            {product.description && (
              <div className="mt-5">
                <h2 className="text-sm font-semibold text-foreground">
                  Description
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
