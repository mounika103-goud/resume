import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Cloud,
  Database,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { TOOLKIT } from "../../data/portfolio";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import { DebugTag } from "../ui/DebugOverlay";

const ICON_MAP = {
  cicd: GitBranch,
  containers: Layers,
  cloud: Cloud,
  observability: Activity,
  devsecops: ShieldCheck,
  iac: Wrench,
  scripting: Terminal,
  storage: Database,
};

export default function Skills({ debugMode }) {
  return (
    <section
      id="skills"
      data-debug-box="skills"
      className="relative border-t border-white/5 py-20 sm:py-28"
    >
      <DebugTag
        label="section#skills · bento grid"
        active={debugMode}
        className="absolute right-6 top-6"
      />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={TOOLKIT.eyebrow}
          heading={TOOLKIT.heading}
          headingAccent={TOOLKIT.headingAccent}
          subtitle={TOOLKIT.subtitle}
        />

        {/* Categorized dark bento grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {TOOLKIT.categories.map((cat, idx) => {
            const Icon = ICON_MAP[cat.id] || Layers;
            const spanClass =
              cat.span === "wide" ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={spanClass}
              >
                <TiltCard maxTilt={4} className="flex flex-col p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[10px] text-[#64748B]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-[#F1F5F9]">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                    {cat.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 pt-2">
                    {cat.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/8 bg-[#1A2742] px-2.5 py-1 font-mono text-[11px] text-[#E2E8F0] transition-colors hover:border-[#3B82F6]/40 hover:text-[#93C5FD]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
