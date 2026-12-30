import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NAV_ITEMS } from "../data/portfolio";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setScrolled(y > 60);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 160) };
      });

      // If at very bottom, activate Contact
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 80) {
        setActive("contact");
        return;
      }

      const closest = offsets.reduce((a, b) => (b.top < a.top ? b : a), offsets[0]);
      if (closest) setActive(closest.id);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActive(id);
    }
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-3 sm:bottom-auto sm:top-5">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className={`pointer-events-auto flex items-center gap-0.5 rounded-full border p-1.5 backdrop-blur-xl transition-all duration-300 sm:gap-1 ${
          scrolled
            ? "border-white/15 bg-[#0F172A]/90 shadow-pill"
            : "border-white/10 bg-[#0F172A]/75 shadow-pill"
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`relative rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors sm:px-4 sm:py-2 sm:text-[13px] ${
                isActive ? "text-white font-semibold" : "text-[#CBD5E1] hover:text-[#F1F5F9]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-ember-gradient shadow-ember"
                />
              )}
              <span className="relative z-10 whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </motion.nav>
    </header>
  );
}
