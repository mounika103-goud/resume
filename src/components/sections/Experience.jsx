import React from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { EXPERIENCE } from "../../data/portfolio";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import { DebugTag } from "../ui/DebugOverlay";

export default function Experience({ debugMode }) {
  return (
    <section
      id="experience"
      data-debug-box="experience"
      className="relative border-t border-white/5 py-20 sm:py-28"
    >
      <DebugTag
        label="section#experience · cards"
        active={debugMode}
        className="absolute right-6 top-6"
      />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={EXPERIENCE.eyebrow}
          heading={EXPERIENCE.heading}
          headingAccent={EXPERIENCE.headingAccent}
          subtitle={EXPERIENCE.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EXPERIENCE.items.map((item, idx) => {
            const isPrimary = idx === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={isPrimary ? "lg:col-span-2" : ""}
              >
                <TiltCard maxTilt={3.5} className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/8 pb-5 sm:flex-row sm:items-start">
                    <div>
                      <div className="mb-2.5 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/35 bg-[#3B82F6]/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
                          <Briefcase className="h-3 w-3" />
                          {item.type}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#7C8EA6]">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-[#F1F5F9] sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#60A5FA]">
                        {item.company}
                      </p>
                      <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#94A3B8]">
                        {item.project}
                      </p>
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <span className="inline-block rounded-lg border border-white/10 bg-[#1A2742] px-3 py-1.5 font-mono text-[11px] text-[#CBD5E1]">
                        {item.period || item.periodLabel}
                      </span>
                      <DebugTag
                        label="TODO: dates"
                        active={debugMode && !item.period}
                        className="mt-2 inline-block"
                      />
                    </div>
                  </div>

                  {/* Impact bullets */}
                  <ul
                    className={`mt-6 grid grid-cols-1 gap-x-8 gap-y-4 ${
                      isPrimary ? "md:grid-cols-2" : ""
                    }`}
                  >
                    {item.impact.map((bullet) => (
                      <li key={bullet.title} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                        />
                        <div className="text-sm leading-relaxed text-[#CBD5E1]">
                          <span className="font-semibold text-[#F1F5F9]">
                            {bullet.title}:
                          </span>{" "}
                          {bullet.detail}
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Stack pills */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/8 pt-5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/8 bg-[#18243C] px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1] transition-colors hover:border-[#3B82F6]/35 hover:text-[#F1F5F9]"
                      >
                        {tech}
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
