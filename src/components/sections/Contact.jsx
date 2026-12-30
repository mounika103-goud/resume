import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Mail, Phone, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../ui/BrandIcons";
import { CONTACT, PROFILE } from "../../data/portfolio";
import { ParticleSphere } from "../ui/ParticleSphere";
import { DebugTag } from "../ui/DebugOverlay";

export default function Contact({ debugMode }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (botcheck) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: CONTACT.web3formsAccessKey,
          subject: `Portfolio Inquiry from ${name}${org ? ` (${org})` : ""}`,
          from_name: "Srinadh Pandula Portfolio",
          name,
          email,
          company: org || "Not specified",
          message,
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setOrg("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMsg(
          result.message || "Could not send message right now. Please try email directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please email me directly using the link above.");
    }
  }

  const socialButtons = [
    {
      label: "Email",
      href: PROFILE.emailHref,
      icon: Mail,
      active: true,
    },
    {
      label: "Phone",
      href: PROFILE.phoneHref,
      icon: Phone,
      active: true,
    },
    {
      label: "LinkedIn",
      href: PROFILE.socials.linkedin,
      icon: LinkedInIcon,
      active: Boolean(PROFILE.socials.linkedin),
    },
    {
      label: "GitHub",
      href: PROFILE.socials.github,
      icon: GitHubIcon,
      active: Boolean(PROFILE.socials.github),
    },
  ];

  return (
    <section
      id="contact"
      data-debug-box="contact"
      className="relative border-t border-white/5 pt-20 pb-12 sm:pt-28 sm:pb-16"
    >
      <DebugTag
        label="section#contact · sphere"
        active={debugMode}
        className="absolute right-6 top-6"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left side: CTA + Socials + Web3Forms visitor form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#60A5FA]">
            {CONTACT.eyebrow}
          </p>
          <h2 className="font-display text-4xl font-bold uppercase leading-[0.96] tracking-[-0.03em] text-[#F1F5F9] sm:text-5xl lg:text-6xl">
            {CONTACT.headingTop}
            <br />
            <span className="text-[#60A5FA]">{CONTACT.headingAccent}</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
            {CONTACT.subtitle}
          </p>

          {/* Direct contact links */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {socialButtons.map((btn) => {
              const Icon = btn.icon;
              if (!btn.active) {
                return (
                  <span
                    key={btn.label}
                    title={`TODO: Add ${btn.label} URL in src/data/portfolio.js`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-white/15 bg-[#111B2E] text-[#64748B]"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                );
              }
              return (
                <a
                  key={btn.label}
                  href={btn.href}
                  aria-label={btn.label}
                  target={btn.href.startsWith("http") ? "_blank" : undefined}
                  rel={btn.href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-[#131F35] text-[#E2E8F0] transition-all hover:-translate-y-0.5 hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/15 hover:text-[#38BDF8]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}

            <div className="ml-1 flex flex-col font-mono text-[11px] text-[#94A3B8]">
              <a
                href={PROFILE.emailHref}
                className="transition-colors hover:text-[#F1F5F9]"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="transition-colors hover:text-[#F1F5F9]"
              >
                {PROFILE.phone}
              </a>
            </div>
          </div>

          {/* Live Web3Forms contact form */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl border border-white/10 bg-[#0F172A] p-5 sm:p-6"
          >
            <p className="mb-4 text-sm font-semibold text-[#F1F5F9]">
              {CONTACT.formTitle}
            </p>

            {/* Hidden honeypot for spam protection */}
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              className="hidden"
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-[#7C8EA6]">
                  Your name
                </span>
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Sharma"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#17233B] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]/60"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-[#7C8EA6]">
                  Your email
                </span>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#17233B] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]/60"
                />
              </label>
            </div>

            <label className="mt-3 block">
              <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-[#7C8EA6]">
                Company or team (optional)
              </span>
              <input
                type="text"
                name="company"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="Platform Engineering"
                className="w-full rounded-xl border border-white/10 bg-[#17233B] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]/60"
              />
            </label>

            <label className="mt-3 block">
              <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-[#7C8EA6]">
                Message
              </span>
              <textarea
                rows={3}
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or cloud challenge..."
                required
                className="w-full resize-none rounded-xl border border-white/10 bg-[#17233B] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]/60"
              />
            </label>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-full bg-ember-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-ember transition-transform hover:scale-[1.03] disabled:opacity-65 disabled:hover:scale-100"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Say hi</span>
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </button>

              {status === "success" && (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Message sent — I&apos;ll reply soon!
                </span>
              )}

              {status === "error" && (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errorMsg}</span>
                </span>
              )}
            </div>
          </form>
        </motion.div>

        {/* Right side: Interactive 3D Particle Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center lg:col-span-5"
        >
          <ParticleSphere className="w-full max-w-[360px]" />
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
            Hyderabad · Cloud &amp; Observability
          </p>
        </motion.div>
      </div>
    </section>
  );
}
