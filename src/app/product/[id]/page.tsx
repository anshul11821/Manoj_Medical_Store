import { prisma } from "@/lib/prisma";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, discountPercent } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-border py-3 last:border-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="text-sm text-foreground sm:text-right">{value}</dd>
    </div>
  );
}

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
          href="/#products"
          className="text-sm text-primary hover:underline"
        >
          ← Back to all products
        </Link>

        <div className="mt-4 grid gap-6 rounded-xl border border-border bg-card p-4 shadow-sm sm:grid-cols-2 sm:p-6">
          <div className="aspect-square w-full overflow-hidden rounded-lg bg-muted">
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                No image
              </div>
            )}
          </div>

          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                {product.category}
              </span>
              {product.brand && (
                <Badge variant="secondary" className="text-xs font-semibold">
                  {product.brand}
                </Badge>
              )}
            </div>

            <h1 className="mt-2 text-2xl font-bold text-foreground">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-foreground">
                {formatPrice(product.price)}
              </span>
              {product.mrp != null && (
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(product.mrp)}
                </span>
              )}
              {discount && (
                <span className="rounded-md bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">
                  {discount}% OFF
                </span>
              )}
            </div>

            <div className="mt-3">
              <Badge
                className={
                  inStock ? "bg-emerald-600 hover:bg-emerald-600" : ""
                }
                variant={inStock ? "default" : "destructive"}
              >
                {inStock
                  ? `In stock (${product.stockQuantity} available)`
                  : "Out of stock"}
              </Badge>
            </div>

            {product.description && (
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
            )}
          </div>
        </div>

        <section className="mt-6 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-6">
          <h2 className="text-lg font-semibold text-foreground">
            Product details
          </h2>
          <dl className="mt-2">
            <DetailRow label="Product name" value={product.name} />
            <DetailRow label="Category" value={product.category} />
            <DetailRow
              label="Brand / Manufacturer"
              value={product.brand ?? "—"}
            />
            <DetailRow label="Selling price" value={formatPrice(product.price)} />
            <DetailRow
              label="MRP"
              value={product.mrp != null ? formatPrice(product.mrp) : "—"}
            />
            {discount && (
              <DetailRow label="Discount" value={`${discount}% off`} />
            )}
            <DetailRow
              label="Stock"
              value={
                inStock
                  ? `${product.stockQuantity} unit${product.stockQuantity === 1 ? "" : "s"} available`
                  : "Out of stock"
              }
            />
            <DetailRow
              label="Unit / Packaging"
              value={product.unit ?? "—"}
            />
            <DetailRow
              label="Expiry date"
              value={
                product.expiryDate
                  ? new Date(product.expiryDate).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "—"
              }
            />
            <DetailRow
              label="Description"
              value={product.description ?? "—"}
            />
          </dl>
        </section>
      </main>
      <Footer />
    </>
  );
}
