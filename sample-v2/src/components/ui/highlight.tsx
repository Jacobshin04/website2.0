"use client";
import { motion } from "motion/react";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Highlight — Aceternity Hero Highlight, adapted for Berkeley gold.
 * Renders a horizontal background that swipes in from left on scroll-into-view.
 */
export const Highlight = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <motion.span
      initial={{ backgroundSize: "0% 100%" }}
      whileInView={{ backgroundSize: "100% 100%" }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: "linear", delay: 0.5 }}
      style={{
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
        display: "inline",
      }}
      className={cn(
        "relative inline px-2 py-0.5 rounded-md bg-gradient-to-r from-[#FDB515]/55 to-[#FDB515]/30",
        className
      )}
    >
      {children}
    </motion.span>
  );
};
