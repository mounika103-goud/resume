import React from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { CERTIFICATES } from "../../data/portfolio";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import { DebugTag } from "../ui/DebugOverlay";

export default function Certificates({ debugMode }) {
  return (
    <section
      id="certificates"
      data-debug-box="certificates"
      className="relative border-t border-white/5 py-20 sm:py-28"
    >
      <DebugTag
        label="section#certificates"
        active={debugMode}
        className="absolute right-6 top-6"
      />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={CERTIFICATES.eyebrow}
          heading={CERTIFICATES.heading}
          headingAccent={CERTIFICATES.headingAccent}
          subtitle={CERTIFICATES.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATES.items.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <TiltCard maxTilt={5} className="overflow-hidden p-5 sm:p-6">
                {/* Credential preview frame */}
                {cert.imageUrl ? (
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/8.6] flex-col justify-between overflow-hidden rounded-xl border border-[#3B82F6]/20 bg-gradient-to-br from-[#16233D] via-[#0F172A] to-[#0B1120] p-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#3B82F6]/18 blur-3xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#3B82F6]/50 to-transparent"
                    />

                    <div className="relative flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                        {cert.shortBadge}
                      </span>
                      <span className="font-mono text-[11px] text-[#94A3B8]">
                        {cert.date}
                      </span>
                    </div>

                    <div className="relative flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C8EA6]">
                          {cert.issuer}
                        </p>
                        <p className="mt-1.5 text-lg font-bold leading-snug text-[#F1F5F9] sm:text-xl">
                          {cert.title}
                        </p>
                      </div>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 text-[#60A5FA]">
                        <Award className="h-6 w-6" />
                      </div>
                    </div>

                    <DebugTag
                      label="TODO: certificate image/verifyUrl"
                      active={debugMode}
                      className="absolute bottom-3 left-3"
                    />
                  </div>
                )}

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#F1F5F9]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#60A5FA]">
                      {cert.issuer} · {cert.date}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {cert.summary}
                    </p>
                  </div>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Verify ${cert.title}`}
                      className="shrink-0 rounded-full border border-white/12 p-2.5 text-[#CBD5E1] transition-colors hover:border-[#3B82F6]/50 hover:text-[#F1F5F9]"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
