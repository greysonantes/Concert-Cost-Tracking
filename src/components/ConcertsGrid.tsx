"use client";

import { motion } from "motion/react";
import type { Concert } from "@/lib/types";
import { ConcertCard } from "./ConcertCard";

export function ConcertsGrid({ concerts }: { concerts: Concert[] }) {
  return (
    <motion.section
      className="grid gap-4 md:grid-cols-2"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.07 } },
      }}
    >
      {concerts.map((concert) => (
        <motion.article
          key={concert.id}
          variants={{
            hidden: { opacity: 0, y: 14 },
            show: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <ConcertCard concert={concert} />
        </motion.article>
      ))}
    </motion.section>
  );
}
