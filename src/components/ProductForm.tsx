"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { CATEGORIES } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Shape used by the form. Dates are strings (yyyy-mm-dd) for the date input.
export type ProductFormValues = {
  id?: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  price: string;
  mrp: string;
  stockQuantity: string;
  unit: string;
  imageUrl: string;
  prescriptionRequired: boolean;
  expiryDate: string;
};

const empty: ProductFormValues = {
  name: "",
  category: CATEGORIES[0],
  brand: "",
  description: "",
  price: "",
  mrp: "",
  stockQuantity: "0",
  unit: "",
  imageUrl: "",
  prescriptionRequired: false,
  expiryDate: "",
};

// Reused by both the "Add product" and "Edit product" pages.
export default function ProductForm({
  initial,
  mode,
}: {
  initial?: ProductFormValues;
  mode: "create" | "edit";
}) {
  const router = useRouter();
  const [values, setValues] = useState<ProductFormValues>(initial ?? empty);
  const [errors, setErrors] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  function set<K extends keyof ProductFormValues>(
    key: K,
    value: ProductFormValues[K]
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  // Upload the chosen image, then store the returned URL in the form.
  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrors([]);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setErrors([data.error || "Upload failed."]);
        return;
      }
      set("imageUrl", data.url);
      toast.success("Image uploaded.");
    } catch {
      setErrors(["Image upload failed. Please try again."]);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors([]);
    setSaving(true);
    try {
      const url =
        mode === "create" ? "/api/products" : `/api/products/${values.id}`;
      const method = mode === "create" ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors || [data.error || "Could not save product."]);
        return;
      }

      toast.success(
        mode === "create" ? "Product created." : "Changes saved."
      );
      router.push("/admin");
      router.refresh();
    } catch {
      setErrors(["Something went wrong. Please try again."]);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      {errors.length > 0 && (
        <div className="mb-4 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          <ul className="list-inside list-disc">
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="name">
            Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            required
            className="mt-1.5"
          />
        </div>

        <div>
          <Label>
            Category <span className="text-destructive">*</span>
          </Label>
          <Select
            value={values.category}
            onValueChange={(v) => set("category", v)}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="brand">Brand / Manufacturer</Label>
          <Input
            id="brand"
            value={values.brand}
            onChange={(e) => set("brand", e.target.value)}
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="price">
            Selling price (₹) <span className="text-destructive">*</span>
          </Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            min="0"
            value={values.price}
            onChange={(e) => set("price", e.target.value)}
            required
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="mrp">MRP (₹)</Label>
          <Input
            id="mrp"
            type="number"
            step="0.01"
            min="0"
            value={values.mrp}
            onChange={(e) => set("mrp", e.target.value)}
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="stock">Stock quantity</Label>
          <Input
            id="stock"
            type="number"
            min="0"
            value={values.stockQuantity}
            onChange={(e) => set("stockQuantity", e.target.value)}
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="unit">Unit / Packaging</Label>
          <Input
            id="unit"
            value={values.unit}
            onChange={(e) => set("unit", e.target.value)}
            placeholder="e.g. 1 strip of 10 tablets"
            className="mt-1.5"
          />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={values.description}
            onChange={(e) => set("description", e.target.value)}
            rows={3}
            className="mt-1.5"
          />
        </div>

        {/* Image: upload a file OR paste a URL */}
        <div className="sm:col-span-2">
          <Label>Product image</Label>
          <div className="mt-1.5 flex flex-col gap-2 sm:flex-row sm:items-center">
            <Input
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="cursor-pointer"
            />
            <span className="text-xs text-muted-foreground">
              or paste a URL below
            </span>
          </div>
          <Input
            value={values.imageUrl}
            onChange={(e) => set("imageUrl", e.target.value)}
            placeholder="https://... (Cloudinary or any image URL)"
            className="mt-2"
          />
          {uploading && (
            <p className="mt-1 text-xs text-muted-foreground">
              Uploading image...
            </p>
          )}
          {values.imageUrl && !uploading && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={values.imageUrl}
              alt="Preview"
              className="mt-2 h-24 w-24 rounded-md border border-border object-cover"
            />
          )}
        </div>

        <div>
          <Label htmlFor="expiry">Expiry date (optional)</Label>
          <Input
            id="expiry"
            type="date"
            value={values.expiryDate}
            onChange={(e) => set("expiryDate", e.target.value)}
            className="mt-1.5"
          />
        </div>

        <div className="flex items-center gap-2 sm:mt-8">
          <Checkbox
            id="rx"
            checked={values.prescriptionRequired}
            onCheckedChange={(c) => set("prescriptionRequired", c === true)}
          />
          <Label htmlFor="rx" className="cursor-pointer">
            Prescription required
          </Label>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Button type="submit" disabled={saving || uploading}>
          {saving
            ? "Saving..."
            : mode === "create"
            ? "Create product"
            : "Save changes"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
