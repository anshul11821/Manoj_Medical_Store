"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import ProductCard, { type ProductCardData } from "@/components/ProductCard";

// Renders the product grid with a subtle, one-time staggered fade-in as it
// scrolls into view. Kept intentionally light so the grid stays fast to scan.
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

export default function ProductGrid({
  products,
}: {
  products: ProductCardData[];
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      variants={reduce ? undefined : container}
      initial={reduce ? undefined : "hidden"}
      whileInView={reduce ? undefined : "show"}
      viewport={{ once: true, margin: "-50px" }}
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </motion.div>
  );
}
