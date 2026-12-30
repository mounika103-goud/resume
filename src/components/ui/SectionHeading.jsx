import React from "react";
import { motion } from "framer-motion";

export function SectionHeading({ eyebrow, heading, headingAccent, subtitle, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div>
        {eyebrow && (
          <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#60A5FA]">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-4xl font-bold uppercase leading-[0.96] tracking-[-0.03em] text-[#F1F5F9] sm:text-5xl lg:text-6xl">
          {heading}{" "}
          {headingAccent && (
            <span className="text-[#60A5FA]">{headingAccent}</span>
          )}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-md text-sm leading-relaxed text-[#94A3B8] sm:text-[15px] md:text-right">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
