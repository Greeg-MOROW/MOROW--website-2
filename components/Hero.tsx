"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SpeakerVisual from "./SpeakerVisual";
import DustParticles from "./DustParticles";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const speakerScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const speakerY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const vignette = useTransform(scrollYProgress, [0, 1], [0.3, 0.75]);

  return (
    <section ref={ref} className="relative h-[100vh] overflow-hidden bg-bg">
      {/* ambient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 32%, #1a1210 0%, #0c0a09 45%, #070707 100%)",
        }}
      />
      <DustParticles />

      {/* speaker */}
      <motion.div
        style={{ scale: speakerScale, y: speakerY }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[340px] md:w-[420px] h-[360px] sm:h-[440px] md:h-[540px]"
      >
        <SpeakerVisual className="w-full h-full" />
      </motion.div>

      {/* vignette */}
      <motion.div
        style={{ opacity: vignette }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 35%, #070707 100%)",
          }}
        />
      </motion.div>

      {/* content */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 flex h-full flex-col items-center justify-between text-center section-pad pt-40 pb-14"
      >
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow mb-6">High Fidelity, Reimagined</p>
          <h1 className="font-display font-semibold text-[clamp(3rem,9vw,7rem)] leading-[0.95] tracking-tight text-warm-white">
            MOROW
          </h1>
          <p className="mt-6 font-body text-text-gray text-base md:text-lg tracking-wide">
            Designed for Tomorrow.
          </p>
        </div>

        <div className="flex flex-col items-center gap-10">
          <a
            href="/products"
            className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-8 py-4 font-utility text-xs uppercase tracking-[0.25em] text-warm-white transition-all hover:border-bronze hover:bg-bronze/10"
          >
            Explore Collection
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>

          <div className="flex flex-col items-center gap-2 text-text-gray">
            <span className="h-10 w-px bg-gradient-to-b from-transparent via-text-gray/60 to-transparent animate-pulse" />
            <span className="font-utility text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
