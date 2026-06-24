"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import ProductCard, { type ProductCardData } from "@/components/ProductCard";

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
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </motion.div>
  );
}
