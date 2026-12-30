import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { GitHubIcon } from "../ui/BrandIcons";
import { PROJECTS } from "../../data/portfolio";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import { ProjectPreview } from "../ui/ProjectPreview";
import { DebugTag } from "../ui/DebugOverlay";

export default function Projects({ debugMode }) {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="work"
      data-debug-box="work"
      className="relative border-t border-white/5 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-72 w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12)_0%,transparent_70%)] blur-3xl"
      />
      <DebugTag
        label="section#work · BUILT + KPI"
        active={debugMode}
        className="absolute right-6 top-6"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={PROJECTS.eyebrow}
          heading={PROJECTS.heading}
          subtitle={PROJECTS.subtitle}
        />

        {/* 2x2 Project showcase grid matching video's BUILT. card cadence */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.items.map((project, idx) => (
            <motion.div
              key={project.id}
              id={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <TiltCard maxTilt={4.5} className="flex flex-col p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-xl"
                >
                  <ProjectPreview type={project.previewType} />
                </button>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#60A5FA]">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#1A2742] px-2.5 py-0.5 font-mono text-[10px] text-[#E2E8F0]">
                    {project.metricLabel}
                  </span>
                </div>

                <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[#F1F5F9] sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/8 bg-[#17233B] px-2 py-0.5 font-mono text-[10px] text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ember-gradient px-4 py-1.5 text-xs font-semibold text-white shadow-ember transition-transform hover:scale-[1.03]"
                  >
                    <span>Case details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/12 px-3 py-1.5 font-mono text-[10px] text-[#CBD5E1] transition-colors hover:border-[#3B82F6]/50 hover:text-[#F1F5F9]"
                      >
                        <GitHubIcon className="h-3 w-3" />
                        Repo
                      </a>
                    ) : (
                      <DebugTag label="TODO: repoUrl" active={debugMode} />
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/12 px-3 py-1.5 font-mono text-[10px] text-[#CBD5E1] transition-colors hover:border-[#3B82F6]/50 hover:text-[#F1F5F9]"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Compact KPI / Metric strip directly below project cards (matching reference video!) */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROJECTS.kpis.map((kpi, idx) => (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#0F172A] p-5 transition-colors hover:border-[#3B82F6]/35"
            >
              <div>
                <div className="font-display text-3xl font-bold leading-none tracking-[-0.03em] text-[#60A5FA] sm:text-4xl">
                  {kpi.value}
                </div>
                <h4 className="mt-3 text-sm font-bold text-[#F1F5F9]">
                  {kpi.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                  {kpi.description}
                </p>
              </div>
              <a
                href={`#${kpi.targetId}`}
                className="mt-4 inline-flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#18243C] px-3 py-1 font-mono text-[10px] text-[#E2E8F0] transition-colors hover:border-[#3B82F6]/45 hover:text-[#60A5FA]"
              >
                {kpi.ctaLabel}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0F172A] p-6 shadow-card-dark sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 rounded-full border border-white/10 bg-[#1A2742] p-2 text-[#CBD5E1] transition-colors hover:border-[#3B82F6]/50 hover:text-[#F1F5F9]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#60A5FA]">
                {selected.category}
              </p>
              <h3
                id="modal-project-title"
                className="mt-2 pr-8 text-2xl font-bold text-[#F1F5F9] sm:text-3xl"
              >
                {selected.title}
              </h3>

              <div className="mt-5">
                <ProjectPreview type={selected.previewType} />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1]">
                {selected.summary}
              </p>

              <ul className="mt-4 space-y-2.5">
                {selected.details.map((line) => (
                  <li key={line} className="flex gap-2.5 text-sm text-[#94A3B8]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-[#1A2742] px-2.5 py-1 font-mono text-[11px] text-[#E2E8F0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {!selected.repoUrl && !selected.demoUrl && (
                <p className="mt-5 rounded-xl border border-white/8 bg-[#16223A] px-3.5 py-2.5 font-mono text-[11px] text-[#94A3B8]">
                  External repo/demo URLs are not listed on the resume yet — add them in{" "}
                  <span className="text-[#93C5FD]">src/data/portfolio.js</span> when ready.
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
