"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { ShieldCheck, Truck, Clock } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";

// Animated landing hero — the only place with "heavy" effects.
// Self-contained dark banner (looks premium in both light & dark mode):
//   - drifting gradient background
//   - soft spotlight glow
//   - faint grid
//   - gradient-animated store name + staggered entrance
// All motion is gated behind prefers-reduced-motion.
export default function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.05 },
    },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900">
      {/* Animated gradient wash */}
      {!reduce && (
        <div className="pointer-events-none absolute inset-0 animate-gradient-shift bg-[linear-gradient(120deg,rgba(37,99,235,0.25),rgba(14,165,233,0.15),rgba(2,6,23,0))] bg-[length:200%_200%]" />
      )}

      {/* Aceternity UI spotlight beam */}
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="white"
      />

      {/* Ambient glow */}
      <div className="pointer-events-none absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-[120px]" />

      {/* Faint grid */}
      <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:44px_44px]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:py-28"
      >
        <motion.span
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-sky-100 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Trusted neighbourhood pharmacy
        </motion.span>

        <motion.h1
          variants={item}
          className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl"
        >
          Manoj{" "}
          <AnimatedGradientText colorFrom="#7dd3fc" colorTo="#6ee7b7">
            Medical &amp; General
          </AnimatedGradientText>{" "}
          Store
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-5 max-w-xl text-base text-blue-100/80 sm:text-lg"
        >
          Medicines, personal care, groceries &amp; baby care — quality products
          for your family, all in one place.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#products"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-950 shadow-lg shadow-blue-900/30 transition hover:scale-[1.03] hover:bg-blue-50"
          >
            Shop products
          </a>
          <a
            href="/admin"
            className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
          >
            Admin panel
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-blue-100/70"
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" /> Genuine &amp; sealed products
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-4 w-4" /> Quick local delivery
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" /> Open 7 days a week
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
