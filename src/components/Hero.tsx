"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { ShieldCheck, Truck, Clock } from "lucide-react";
import { STORE } from "@/lib/store-info";

const iconMap = {
  shield: ShieldCheck,
  truck: Truck,
  clock: Clock,
};

export default function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: 0.05 },
    },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  return (
    <section className="border-b border-border bg-gradient-to-b from-blue-50/80 via-background to-background dark:from-blue-950/30">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-6xl px-4 py-14 sm:py-20"
      >
        <motion.div variants={item} className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {STORE.name}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Your trusted neighbourhood{" "}
            <span className="text-primary">pharmacy</span> &amp; healthcare.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Reliable healthcare solutions delivered to your doorstep. Browse our
            certified medical catalog from the brands you trust.
          </p>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap gap-3"
        >
          <a
            href="#products"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            Shop products
          </a>
          <a
            href="#about"
            className="rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:bg-accent"
          >
            Learn about us
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 grid gap-4 sm:grid-cols-3"
        >
          {STORE.features.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={feature.title}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {feature.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {feature.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
