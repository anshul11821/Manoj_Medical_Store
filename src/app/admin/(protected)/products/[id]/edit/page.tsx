import ProductForm, { ProductFormValues } from "@/components/ProductForm";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

// Edit an existing product.
export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
  });

  if (!product) notFound();

  // Convert the Prisma row into the string-based shape the form expects.
  const initial: ProductFormValues = {
    id: product.id,
    name: product.name,
    category: product.category,
    brand: product.brand ?? "",
    description: product.description ?? "",
    price: String(product.price),
    mrp: product.mrp != null ? String(product.mrp) : "",
    stockQuantity: String(product.stockQuantity),
    unit: product.unit ?? "",
    imageUrl: product.imageUrl ?? "",
    prescriptionRequired: product.prescriptionRequired,
    expiryDate: product.expiryDate
      ? new Date(product.expiryDate).toISOString().slice(0, 10)
      : "",
  };

  return (
    <div>
      <Link href="/admin" className="text-sm text-primary hover:underline">
        ← Back to products
      </Link>
      <h1 className="mt-2 text-2xl font-bold tracking-tight">Edit product</h1>
      <div className="mt-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-6">
        <ProductForm mode="edit" initial={initial} />
      </div>
    </div>
  );
}
