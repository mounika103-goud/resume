import React from "react";
import { motion } from "framer-motion";
import { JOURNEY } from "../../data/portfolio";
import { SectionHeading } from "../ui/SectionHeading";
import { DebugTag } from "../ui/DebugOverlay";

export default function Journey({ debugMode }) {
  // Dot positions along the rising SVG curve (percent x, svg y in 0..140 viewBox)
  const nodes = [
    { x: 8, y: 122 },
    { x: 29, y: 98 },
    { x: 50, y: 74 },
    { x: 71, y: 48 },
    { x: 92, y: 20 },
  ];

  return (
    <section
      id="journey"
      data-debug-box="journey"
      className="relative border-t border-white/5 py-20 sm:py-28"
    >
      <DebugTag
        label="section#journey · curve"
        active={debugMode}
        className="absolute right-6 top-6"
      />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={JOURNEY.eyebrow}
          heading={JOURNEY.heading}
          headingAccent={JOURNEY.headingAccent}
          subtitle={JOURNEY.subtitle}
        />

        {/* Rising glowing curve graphic on desktop */}
        <div className="relative mb-6 hidden lg:block">
          <svg
            viewBox="0 0 1000 140"
            className="h-32 w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="journeyCurve" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#93C5FD" stopOpacity="1" />
              </linearGradient>
              <filter id="journeyGlow" x="-20%" y="-40%" width="140%" height="180%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle horizontal baselines */}
            <line
              x1="0"
              y1="132"
              x2="1000"
              y2="132"
              stroke="rgba(226,232,240,0.06)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="72"
              x2="1000"
              y2="72"
              stroke="rgba(226,232,240,0.04)"
              strokeDasharray="4 6"
              strokeWidth="1"
            />

            {/* Animated rising curve */}
            <motion.path
              d="M 80 122 C 210 118, 220 100, 290 98 C 390 94, 430 78, 500 74 C 600 68, 640 52, 710 48 C 800 42, 850 26, 920 20"
              stroke="url(#journeyCurve)"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#journeyGlow)"
              initial={{ pathLength: 0, opacity: 0.4 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Milestone dots */}
            {nodes.map((pt, i) => (
              <g key={i}>
                <circle
                  cx={pt.x * 10}
                  cy={pt.y}
                  r="11"
                  fill="rgba(59,130,246,0.16)"
                />
                <circle
                  cx={pt.x * 10}
                  cy={pt.y}
                  r="5.5"
                  fill="#090E1A"
                  stroke="#60A5FA"
                  strokeWidth="2.5"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Non-overlapping milestone cards grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {JOURNEY.milestones.map((m, idx) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-white/8 bg-[#0F172A] p-5 transition-colors hover:border-[#3B82F6]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl font-bold leading-none tracking-[-0.02em] text-[#60A5FA]">
                    {m.phase}
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#1A2742] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#CBD5E1]">
                    {m.tag}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold leading-snug text-[#F1F5F9]">
                  {m.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                  {m.org}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#94A3B8]">
                  {m.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
