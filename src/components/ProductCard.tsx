"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { formatPrice, discountPercent } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

// Minimal shape this card needs (works for both Prisma rows and plain objects).
export type ProductCardData = {
  id: string;
  name: string;
  category: string;
  price: number;
  mrp: number | null;
  stockQuantity: number;
  imageUrl: string | null;
  prescriptionRequired: boolean;
};

// Variants are driven by the parent grid's stagger (ProductGrid).
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function ProductCard({ product }: { product: ProductCardData }) {
  const reduce = useReducedMotion();
  const inStock = product.stockQuantity > 0;
  const discount = discountPercent(product.price, product.mrp);

  return (
    <motion.div
      variants={reduce ? undefined : cardVariants}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="h-full"
    >
      <Link
        href={`/product/${product.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-500/10"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-muted">
          {product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
              No image
            </div>
          )}

          <Badge
            variant={inStock ? "default" : "destructive"}
            className={
              inStock
                ? "absolute left-2 top-2 bg-emerald-600 hover:bg-emerald-600"
                : "absolute left-2 top-2"
            }
          >
            {inStock ? "In stock" : "Out of stock"}
          </Badge>

          {discount && (
            <span className="absolute right-2 top-2 rounded-md bg-amber-500 px-2 py-0.5 text-xs font-bold text-white shadow">
              {discount}% OFF
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-3">
          <span className="text-xs font-medium uppercase tracking-wide text-primary">
            {product.category}
          </span>
          <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-foreground">
            {product.name}
          </h3>

          {product.prescriptionRequired && (
            <span className="mt-1 inline-block w-fit rounded bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-rose-600 dark:text-rose-400">
              ℞ Prescription required
            </span>
          )}

          <div className="mt-auto flex items-baseline gap-2 pt-3">
            <span className="text-base font-bold text-foreground">
              {formatPrice(product.price)}
            </span>
            {discount && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.mrp as number)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
