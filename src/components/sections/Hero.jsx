import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, Box, Cloud, Layers, Terminal } from "lucide-react";
import { PROFILE } from "../../data/portfolio";
import { DebugTag } from "../ui/DebugOverlay";

export default function Hero({ debugMode, reelMode, onToggleReel }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked multi-layer vertical depth
  const wordmarkScrollY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  // Pointer-reactive 3D parallax across depth planes
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothPY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  // Backdrop wordmark shifts opposite cursor (deep plane)
  const wordmarkShiftX = useTransform(smoothPX, [-0.5, 0.5], [22, -22]);
  const wordmarkShiftY = useTransform(smoothPY, [-0.5, 0.5], [10, -10]);

  // Portrait shifts slightly toward cursor with subtle 3D tilt (mid-front plane)
  const portraitShiftX = useTransform(smoothPX, [-0.5, 0.5], [-16, 16]);
  const portraitShiftY = useTransform(smoothPY, [-0.5, 0.5], [-8, 8]);
  const portraitRotateY = useTransform(smoothPX, [-0.5, 0.5], [-7, 7]);
  const portraitRotateX = useTransform(smoothPY, [-0.5, 0.5], [4, -4]);

  // Foreground typography subtle micro-shift (closest plane)
  const textShiftX = useTransform(smoothPX, [-0.5, 0.5], [-6, 6]);

  function handlePointerMove(e) {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const isCutout = Boolean(PROFILE.portraitImage && PROFILE.portraitCutout);

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-debug-box="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#090E1A] pt-5 pb-28 sm:pt-6 sm:pb-0 lg:pb-0"
    >
      {/* Ambient ember radial lighting */}
      <motion.div
        aria-hidden="true"
        style={{ scale: glowScale }}
        className="pointer-events-none absolute left-1/2 top-[46%] h-[600px] w-[1040px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.24)_0%,rgba(29,78,216,0.09)_38%,transparent_72%)] blur-3xl"
      />
      <div
        className="noise-overlay pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />

      <DebugTag
        label="section#home · 3D parallax"
        active={debugMode}
        className="absolute left-6 top-20"
      />

      {/* Top compact metadata bar */}
      <div className="relative z-30 mx-auto flex w-full max-w-7xl items-start justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F1F5F9]">
            {PROFILE.eyebrowLeft}
          </p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C8EA6]">
            {PROFILE.eyebrowSub}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleReel}
            title={
              reelMode
                ? "Exit 3D Studio Reel Frame"
                : "Preview 3D Studio Reel Frame"
            }
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#121C30]/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A3B8] backdrop-blur-md transition-colors hover:border-[#3B82F6]/40 hover:text-[#F1F5F9] md:inline-flex"
          >
            <Box className="h-3.5 w-3.5 text-[#60A5FA]" />
            <span>{reelMode ? "Flat View" : "3D Reel"}</span>
          </button>

          <a
            href="#certificates"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121C30]/80 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#E2E8F0] backdrop-blur-md transition-colors hover:border-[#3B82F6]/45"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse-soft" />
            <span className="whitespace-nowrap">{PROFILE.availabilityPill}</span>
          </a>
        </div>
      </div>

      {/* Main 3D layered Hero stage */}
      {isCutout ? (
        <div
          style={{ perspective: 1400 }}
          className="relative z-10 flex flex-1 flex-col justify-end"
        >
          {/* Giant backdrop PORTFOLIO wordmark (deepest Z-plane) */}
          <motion.div
            style={{
              x: wordmarkShiftX,
              y: wordmarkShiftY,
            }}
            className="pointer-events-none absolute inset-x-0 top-[4%] z-0 flex justify-center select-none sm:top-[6%] lg:top-[10%] xl:top-[12%]"
          >
            <motion.span
              style={{ y: wordmarkScrollY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
              className="hero-wordmark block w-full px-2 text-center font-display text-[clamp(3.8rem,17.2vw,16rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em]"
            >
              PORTFOLIO
            </motion.span>
          </motion.div>

          {/* Cutout 3D Portrait (mid-front Z-plane, frameless with rim glow & soft bottom melt) */}
          <motion.div
            style={{
              x: portraitShiftX,
              y: portraitShiftY,
              rotateX: portraitRotateX,
              rotateY: portraitRotateY,
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none relative z-10 mx-auto mt-10 flex w-full max-w-7xl items-end justify-center px-4 sm:mt-8 lg:mt-0 lg:justify-center"
          >
            <motion.div
              style={{ y: portraitScrollY }}
              className="relative flex items-end justify-center lg:ml-16 xl:ml-24"
            >
              {/* Warm subtle backlight aura directly behind shoulders */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[18%] left-1/2 h-[64%] w-[88%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.34)_0%,rgba(56,189,248,0.12)_45%,transparent_72%)] blur-2xl"
              />

              <img
                src={PROFILE.portraitImage}
                alt={PROFILE.fullName}
                draggable="false"
                style={{
                  filter:
                    "drop-shadow(0 18px 46px rgba(0, 0, 0, 0.78)) drop-shadow(0 0 28px rgba(59, 130, 246, 0.16))",
                  maskImage:
                    "linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
                }}
                className="relative z-10 h-[44svh] w-auto max-w-none select-none object-contain object-bottom sm:h-[58svh] lg:h-[78svh] xl:h-[82svh]"
              />

              <DebugTag
                label="cutout · 3D tilt plane"
                active={debugMode}
                className="absolute right-2 top-8"
              />
            </motion.div>
          </motion.div>

          {/* Soft bottom dark scrim so foreground name/hook/KPIs stay razor-sharp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#090E1A] via-[#090E1A]/78 to-transparent sm:h-52 lg:h-48"
          />

          {/* Foreground Name + Hook + KPIs (closest Z-plane) */}
          <motion.div
            style={{ x: textShiftX }}
            className="relative z-30 mx-auto -mt-14 grid w-full max-w-7xl grid-cols-1 items-end gap-5 px-5 pb-4 sm:-mt-24 sm:px-8 sm:pb-8 lg:absolute lg:inset-x-0 lg:bottom-8 lg:mt-0 lg:grid-cols-12 lg:px-12 lg:pb-0"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#38BDF8] sm:text-[13px]">
                Hello, I&apos;m
              </p>
              <h1 className="mt-1.5 font-display text-4xl font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F1F5F9] drop-shadow-[0_6px_24px_rgba(2,6,23,0.8)] sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem]">
                {PROFILE.firstName}
                <br />
                {PROFILE.lastName}
              </h1>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-full border border-[#3B82F6]/45 bg-[#0C1322]/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA] backdrop-blur-md sm:text-[11px]">
                  {PROFILE.role}
                </span>
                <a
                  href="#work"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#E2E8F0] transition-colors hover:text-[#60A5FA]"
                >
                  <span>View Work</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-[#CBD5E1] sm:text-[14px]">
                {PROFILE.heroHook}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-end gap-8 sm:gap-10 lg:col-span-7 lg:justify-end"
            >
              {PROFILE.heroStats.map((stat) => (
                <div key={stat.label} className="text-left lg:text-right">
                  <div className="font-display text-4xl font-bold leading-none tracking-[-0.03em] text-[#60A5FA] drop-shadow-[0_6px_20px_rgba(2,6,23,0.85)] sm:text-5xl xl:text-[3.5rem]">
                    {stat.value}
                  </div>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#CBD5E1] sm:text-[11px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      ) : (
        /* Fallback framed card or SP monogram mode when portraitCutout is false / null */
        <>
          <div className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-col items-center justify-center px-5 py-3 sm:px-8 sm:py-4 lg:py-2 lg:px-12">
            <motion.div
              style={{ y: wordmarkScrollY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none relative w-full select-none text-center"
            >
              <span
                aria-hidden="true"
                className="hero-wordmark block font-display text-[clamp(4.1rem,17.5vw,15.5rem)] uppercase leading-[0.82] tracking-[-0.02em]"
              >
                PORTFOLIO
              </span>
            </motion.div>

            <motion.div
              style={{ y: portraitScrollY }}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-0 w-[min(64vw,244px)] sm:-mt-16 sm:w-[300px] lg:-mt-32 lg:ml-44 lg:w-[295px] xl:-mt-36 xl:w-[345px]"
            >
              <div className="group relative aspect-[4/3.9] overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-[#18243C] via-[#0F172A] to-[#090E1A] shadow-card-dark sm:aspect-[4/4.3]">
                {PROFILE.portraitImage ? (
                  <>
                    <img
                      src={PROFILE.portraitImage}
                      alt={PROFILE.fullName}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#090E1A] via-[#090E1A]/40 to-transparent" />
                  </>
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(59,130,246,0.22)_0%,transparent_64%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute h-56 w-56 rounded-full border border-[#3B82F6]/20"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute h-72 w-72 rounded-full border border-white/5"
                    />
                    <div className="relative z-10 flex flex-col items-center">
                      <span className="font-display text-6xl leading-none tracking-tight text-[#F1F5F9] drop-shadow-[0_12px_32px_rgba(59,130,246,0.3)] sm:text-8xl xl:text-[7rem]">
                        SP
                      </span>
                      <span className="mt-2 h-[2px] w-12 rounded-full bg-ember-gradient sm:w-14" />
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#93C5FD] sm:mt-3 sm:text-[11px]">
                        {PROFILE.role}
                      </p>
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#0C1322]/85 px-3.5 py-2.5 backdrop-blur-md">
                      <div className="flex items-center gap-2.5 text-[#60A5FA]">
                        <Cloud className="h-3.5 w-3.5" />
                        <Layers className="h-3.5 w-3.5" />
                        <Terminal className="h-3.5 w-3.5" />
                      </div>
                      <span className="font-mono text-[10px] text-[#94A3B8]">
                        {PROFILE.location}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          <div className="relative z-20 mx-auto mt-1 grid w-full max-w-7xl grid-cols-1 items-end gap-5 px-5 pb-10 sm:gap-7 sm:px-8 lg:-mt-32 lg:grid-cols-12 lg:px-12 xl:-mt-36">
            <div className="lg:col-span-6">
              <p className="font-serif text-xl italic text-[#93C5FD] sm:text-2xl lg:text-3xl">
                Hello, I&apos;m
              </p>
              <h1 className="mt-0.5 font-display text-4xl uppercase leading-[0.9] tracking-tight text-[#F1F5F9] sm:text-6xl lg:text-[4.1rem] xl:text-[4.6rem]">
                {PROFILE.firstName}
                <br />
                {PROFILE.lastName}
              </h1>
              <p className="mt-3 max-w-md text-[13px] leading-relaxed text-[#94A3B8] sm:text-[14px] lg:text-[15px]">
                {PROFILE.heroHook}
              </p>
            </div>
            <div className="flex items-end gap-8 sm:gap-12 lg:col-span-6 lg:justify-end">
              {PROFILE.heroStats.map((stat) => (
                <div key={stat.label} className="text-left lg:text-right">
                  <div className="font-display text-4xl leading-none tracking-tight text-[#3B82F6] sm:text-5xl xl:text-6xl">
                    {stat.value}
                  </div>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A3B8] sm:text-[11px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
