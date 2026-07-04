"use client";

import { motion } from "framer-motion";

const MATERIALS = [
  { name: "Walnut", desc: "Book-matched American walnut, hand-sanded through nine grits.", color: "#5D3B29" },
  { name: "Leather", desc: "Full-grain leather baffles, tanned for a decade of patina.", color: "#3C261C" },
  { name: "Aluminum", desc: "Black anodized aircraft-grade aluminum, machined to 0.02mm.", color: "#2a2a2a" },
  { name: "Bronze", desc: "Cast bronze accents, the only metal warm enough for this cabinet.", color: "#B38752" },
];

export default function Materials() {
  return (
    <section className="relative bg-bg py-32 md:py-44">
      <div className="section-pad mb-16">
        <p className="eyebrow mb-5">Materials</p>
        <h2 className="font-display font-medium text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] text-warm-white max-w-xl">
          Nothing synthetic. Nothing shortcut.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4">
        {MATERIALS.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: i * 0.1 }}
            className="group relative h-[70vh] overflow-hidden border-r border-white/5 last:border-r-0"
          >
            <div
              className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              style={{
                background: `radial-gradient(circle at 30% 20%, ${m.color}55, #070707 75%)`,
              }}
            />
            <div className="relative h-full flex flex-col justify-end p-8">
              <h3 className="font-display text-2xl text-warm-white mb-2">{m.name}</h3>
              <p className="text-sm text-text-gray leading-relaxed max-w-[220px] opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                {m.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
