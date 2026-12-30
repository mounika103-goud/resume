import React from "react";
import { motion } from "framer-motion";
import { Activity, Cloud, ShieldCheck, Workflow } from "lucide-react";
import { ABOUT, PROFILE } from "../../data/portfolio";
import { TiltCard } from "../ui/TiltCard";
import { DebugTag } from "../ui/DebugOverlay";

export default function About({ debugMode }) {
  return (
    <section
      id="about"
      data-debug-box="about"
      className="relative border-t border-white/5 py-20 sm:py-28"
    >
      <DebugTag label="section#about · 2-col" active={debugMode} className="absolute right-6 top-6" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left column: Heading + Key-Value metadata + Workspace visual slot */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#60A5FA]">
            {ABOUT.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#F1F5F9] sm:text-4xl">
            {ABOUT.heading}
          </h2>

          {/* Key-value editorial list */}
          <dl className="mt-8 divide-y divide-white/8 border-y border-white/8">
            {ABOUT.metadata.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <dt className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[#7C8EA6]">
                  {item.label}
                </dt>
                <dd className="text-sm font-medium text-[#F1F5F9] sm:text-right">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Workspace / Architecture visual slot */}
          <div className="mt-8">
            <TiltCard maxTilt={5} className="overflow-hidden">
              {PROFILE.workspaceImage ? (
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={PROFILE.workspaceImage}
                    alt="Workspace setup"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[16/10] flex-col justify-between bg-[#0C1322] p-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#3B82F6]/15 blur-3xl"
                  />
                  <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#7C8EA6]">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                      Operations Blueprint
                    </span>
                    <span>AWS · K8s</span>
                  </div>

                  <div className="relative grid grid-cols-2 gap-2.5">
                    {[
                      { icon: Cloud, label: "IaC", value: "Terraform & Ansible" },
                      { icon: Workflow, label: "CI/CD", value: "Jenkins & Bamboo" },
                      { icon: ShieldCheck, label: "Security", value: "Trivy & IAM" },
                      { icon: Activity, label: "Telemetry", value: "OTel · ELK · Grafana" },
                    ].map((cell) => {
                      const Icon = cell.icon;
                      return (
                        <div
                          key={cell.label}
                          className="rounded-xl border border-white/8 bg-[#152036]/90 p-3"
                        >
                          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#60A5FA]">
                            <Icon className="h-3.5 w-3.5" />
                            <span>{cell.label}</span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-[#E2E8F0]">
                            {cell.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <DebugTag
                    label="TODO: workspaceImage"
                    active={debugMode}
                    className="absolute bottom-3 right-3"
                  />
                </div>
              )}
            </TiltCard>
          </div>
        </motion.div>

        {/* Right column: Concise bold editorial story */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <p className="text-2xl font-semibold leading-[1.35] tracking-tight text-[#F1F5F9] sm:text-3xl lg:text-[2.15rem]">
            {ABOUT.lead.before}
            <span className="text-[#60A5FA]">{ABOUT.lead.highlight1}</span>
            {ABOUT.lead.middle}
            <span className="text-[#93C5FD]">{ABOUT.lead.highlight2}</span>
            {ABOUT.lead.after}
          </p>

          <p className="mt-7 max-w-2xl text-[15px] leading-[1.75] text-[#94A3B8] sm:text-base">
            {ABOUT.body}
          </p>

          {/* Compact 3-pill engagement strip */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {ABOUT.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/8 bg-[#111B2E] px-4 py-3.5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7C8EA6]">
                  {item.label}
                </p>
                <p className="mt-1 text-base font-bold text-[#F1F5F9]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
