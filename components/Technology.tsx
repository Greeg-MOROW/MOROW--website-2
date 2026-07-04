"use client";

import { motion } from "framer-motion";

const TECH = [
  { name: "WaveCore™", desc: "A dual-chamber driver core that eliminates standing waves at the source." },
  { name: "SilentFrame™", desc: "A decoupled chassis mount that isolates the driver from cabinet resonance." },
  { name: "PurePhase™", desc: "Time-aligned crossover geometry for phase-coherent output at any volume." },
  { name: "AeroFlow™", desc: "A laminar port design that removes chuffing and compression at high output." },
  { name: "ResonanceLock™", desc: "Cross-braced internal walnut lattice tuned to cancel cabinet vibration." },
  { name: "CarbonDrive™", desc: "A carbon-fiber cone lattice, stiffer and lighter than any material we've cast." },
];

export default function Technology() {
  return (
    <section className="relative bg-bg-secondary py-32 md:py-44 section-pad">
      <div className="mx-auto max-w-content">
        <div className="mb-20 max-w-2xl">
          <p className="eyebrow mb-5">Technology</p>
          <h2 className="font-display font-medium text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] text-warm-white">
            Invented in-house. Proven in the room.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {TECH.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="group bg-bg-secondary p-10 hover:bg-card transition-colors duration-500"
            >
              <div className="h-10 w-10 rounded-full border border-bronze/40 mb-8 flex items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-bronze group-hover:bg-hover-bronze transition-colors" />
              </div>
              <h3 className="font-display text-xl text-warm-white mb-3">{t.name}</h3>
              <p className="text-sm text-text-gray leading-relaxed">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
