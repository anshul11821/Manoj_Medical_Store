"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { formatPrice, discountPercent } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

export type ProductCardData = {
  id: string;
  name: string;
  category: string;
  brand?: string | null;
  description?: string | null;
  price: number;
  mrp: number | null;
  stockQuantity: number;
  imageUrl: string | null;
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function ProductCard({ product }: { product: ProductCardData }) {
  const reduce = useReducedMotion();
  const inStock = product.stockQuantity > 0;
  const discount = discountPercent(product.price, product.mrp);
  const isBestSeller = inStock && (discount !== null || product.stockQuantity >= 25);

  return (
    <motion.div
      variants={reduce ? undefined : cardVariants}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="h-full"
    >
      <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-md">
        <Link
          href={`/product/${product.id}`}
          className="relative aspect-[4/3] w-full overflow-hidden bg-muted"
        >
          {product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-muted-foreground">
              <span className="text-xs font-medium uppercase tracking-wider">
                No image
              </span>
            </div>
          )}

          {isBestSeller && (
            <Badge className="absolute left-3 top-3 bg-emerald-600 text-[10px] font-bold uppercase tracking-wide hover:bg-emerald-600">
              Best seller
            </Badge>
          )}

          {!inStock && (
            <Badge
              variant="destructive"
              className="absolute right-3 top-3 text-[10px]"
            >
              Out of stock
            </Badge>
          )}

          {discount && (
            <span className="absolute right-3 top-3 rounded-md bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white shadow">
              {discount}% OFF
            </span>
          )}
        </Link>

        <div className="flex flex-1 flex-col p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
              {product.category}
            </span>
            {product.brand && (
              <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-foreground">
                {product.brand}
              </span>
            )}
          </div>
          <Link href={`/product/${product.id}`}>
            <h3 className="mt-1 line-clamp-2 text-sm font-bold text-foreground transition hover:text-primary">
              {product.name}
            </h3>
          </Link>

          {product.description && (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {product.description}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-2 pt-4">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-foreground">
                {formatPrice(product.price)}
              </span>
              {discount && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(product.mrp as number)}
                </span>
              )}
            </div>
            <Link
              href={`/product/${product.id}`}
              className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-primary hover:text-primary"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
