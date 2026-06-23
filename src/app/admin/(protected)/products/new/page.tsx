import ProductForm from "@/components/ProductForm";
import Link from "next/link";

// Add a new product.
export default function NewProductPage() {
  return (
    <div>
      <Link href="/admin" className="text-sm text-primary hover:underline">
        ← Back to products
      </Link>
      <h1 className="mt-2 text-2xl font-bold tracking-tight">Add product</h1>
      <div className="mt-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-6">
        <ProductForm mode="create" />
      </div>
    </div>
  );
}
