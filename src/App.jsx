import React, { useMemo, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Certificates from "./components/sections/Certificates";
import Journey from "./components/sections/Journey";
import Contact from "./components/sections/Contact";
import Footer from "./components/Footer";
import { DebugBanner } from "./components/ui/DebugOverlay";

export default function App() {
  // Optional inspector/wireframe overlays strictly behind ?debug=1
  const debugMode = useMemo(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("debug") === "1";
  }, []);

  // Optional 3D studio monitor frame mode for recording reels
  const [reelMode, setReelMode] = useState(false);

  const appContent = (
    <div
      className={`min-h-screen bg-[#090E1A] text-[#F1F5F9] ${
        debugMode ? "debug-active" : ""
      }`}
    >
      <Navbar />
      <main>
        <Hero
          debugMode={debugMode}
          reelMode={reelMode}
          onToggleReel={() => setReelMode((v) => !v)}
        />
        <About debugMode={debugMode} />
        <Experience debugMode={debugMode} />
        <Projects debugMode={debugMode} />
        <Skills debugMode={debugMode} />
        <Certificates debugMode={debugMode} />
        <Journey debugMode={debugMode} />
        <Contact debugMode={debugMode} />
      </main>
      <Footer />
      <DebugBanner
        active={debugMode}
        reelMode={reelMode}
        onToggleReel={() => setReelMode((v) => !v)}
      />
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      {reelMode ? (
        <div className="min-h-screen bg-[#060A14] p-4 sm:p-10 perspective-stage">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#60A5FA]">
              3D Studio Reel Frame
            </span>
            <button
              type="button"
              onClick={() => setReelMode(false)}
              className="rounded-full border border-white/15 bg-[#131F35] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F1F5F9] hover:border-[#3B82F6]"
            >
              Exit Reel Mode
            </button>
          </div>
          <motion.div
            initial={{ rotateX: 0, rotateY: 0, scale: 1 }}
            animate={{ rotateX: 3, rotateY: -4, scale: 0.96 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_60px_140px_-20px_rgba(59,130,246,0.28)] preserve-3d"
          >
            {appContent}
          </motion.div>
        </div>
      ) : (
        appContent
      )}
    </MotionConfig>
  );
}
