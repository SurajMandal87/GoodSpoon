"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  children?: ReactNode;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : "text-left"}`}
    >
      {subtitle && (
        <span className="inline-block text-accent-orange text-sm uppercase tracking-[0.2em] font-poppins font-medium mb-3">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-white mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-white/60 max-w-2xl mx-auto font-poppins text-base md:text-lg font-light">
          {description}
        </p>
      )}
      <div className="mt-4 flex items-center justify-center gap-2">
        <span className="h-[1px] w-12 bg-accent-orange/50" />
        <span className="h-2 w-2 rounded-full bg-accent-orange" />
        <span className="h-[1px] w-12 bg-accent-orange/50" />
      </div>
    </motion.div>
  );
}
