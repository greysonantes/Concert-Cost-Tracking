"use client";

import { Music2, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function LoginHero() {
  return (
    <motion.section
      className="max-w-xl text-center lg:text-left"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-base-300/50 bg-base-100/80 px-4 py-2 text-sm shadow-sm backdrop-blur"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Sparkles className="h-4 w-4 text-primary" aria-hidden />
        Your concert memories, measured
      </motion.span>
      <h1 className="flex items-center justify-center gap-3 text-4xl font-extrabold tracking-tight lg:justify-start lg:text-5xl">
        <Music2 className="h-10 w-10 text-primary" aria-hidden />
        Concert Cost Tracker
      </h1>
      <p className="mt-4 text-lg text-base-content/80">
        Log every show you attend, track what you spent, rate how much fun you
        had, and see which concerts gave you the best bang for your buck.
      </p>
    </motion.section>
  );
}
