"use client";

import { motion, useReducedMotion } from "motion/react";

// A template re-mounts on every navigation, so this gives a smooth
// fade/slide-in page transition. Disabled when the user prefers reduced motion.
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  if (reduce) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
