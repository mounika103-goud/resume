import React from "react";
import { ArrowUp } from "lucide-react";
import { CONTACT, PROFILE } from "../data/portfolio";

export default function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative overflow-x-clip border-t border-white/5 bg-[#090E1A] pb-24 pt-12 sm:pb-12 sm:pt-16">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="select-none overflow-hidden text-center">
          <p className="footer-wordmark font-display text-[clamp(2.4rem,9.2vw,8rem)] font-bold uppercase leading-[0.92] tracking-[-0.035em]">
            {PROFILE.fullName}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-6 sm:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7C8EA6]">
            {CONTACT.footerMeta}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#111B2E] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E2E8F0] transition-colors hover:border-[#3B82F6]/55 hover:text-[#60A5FA]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
