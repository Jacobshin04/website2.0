"use client";
import { motion } from "motion/react";
import { ReactNode } from "react";

/**
 * Lamp — light-mode-adapted version of Aceternity Lamp Effect.
 * A soft gold radial spotlight expanding from above into a heading.
 */
export function Lamp({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full overflow-hidden flex flex-col items-center pt-20 md:pt-28">
      {/* Soft gold cone of light from top */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0.4 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background:
            "radial-gradient(ellipse 60% 90% at 50% 0%, rgba(253,181,21,0.35), rgba(253,181,21,0.08) 40%, transparent 70%)",
        }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[44rem] max-w-full h-56 pointer-events-none"
      />
      {/* Thin gold light line */}
      <motion.div
        initial={{ opacity: 0, width: "0%" }}
        whileInView={{ opacity: 1, width: "60%" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative z-10 text-center px-6"
      >
        {children}
      </motion.div>
    </div>
  );
}
