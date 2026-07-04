"use client";

import { motion } from "framer-motion";

export default function AboutTeaser() {
  return (
    <section className="relative bg-bg py-32 md:py-44 section-pad overflow-hidden">
      <div className="mx-auto max-w-content grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow mb-5">The Workshop</p>
          <h2 className="font-display font-medium text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] text-warm-white mb-8">
            Built by hand, in small numbers.
          </h2>
          <p className="text-text-gray leading-relaxed max-w-md mb-10">
            Twenty-two engineers and cabinetmakers, one workshop, no assembly
            line. Every Morow speaker passes through the same hands from raw
            walnut to final listening test.
          </p>
          <a
            href="/about"
            className="inline-flex items-center gap-3 font-utility text-xs uppercase tracking-[0.25em] text-warm-white border-b border-bronze pb-1 hover:text-bronze transition-colors"
          >
            Our Story
            <span>→</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="relative h-[420px] rounded-2xl overflow-hidden bg-card border border-white/5"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 70% 30%, #3C261C 0%, #171717 60%, #0c0c0c 100%)",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-4 opacity-70">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="h-14 w-14 rounded-md border border-bronze/30"
                  style={{ transform: `rotate(${(i % 3) * 4 - 4}deg)` }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
