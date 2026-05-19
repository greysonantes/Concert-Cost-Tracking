"use client";

import { motion } from "motion/react";
import { AuthForm } from "./AuthForm";

export function LoginAuthCard() {
  return (
    <motion.section
      className="w-full max-w-md"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <AuthForm />
    </motion.section>
  );
}
