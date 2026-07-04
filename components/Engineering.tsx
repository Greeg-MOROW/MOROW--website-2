"use client";

import { motion } from "framer-motion";

const PARTS = [
  { label: "Tweeter", y: 60, desc: "28mm bronze-alloy dome, ferrofluid cooled." },
  { label: "Waveguide", y: 150, desc: "CNC-milled aluminum, ±1° dispersion control." },
  { label: "Crossover", y: 240, desc: "Point-to-point wired, oxygen-free copper." },
  { label: "Internal bracing", y: 330, desc: "Cross-braced walnut ply, zero resonance." },
  { label: "Woofer", y: 420, desc: "180mm carbon-fiber cone, cast aluminum basket." },
  { label: "Cabinet", y: 500, desc: "Solid walnut, hand-sanded to a mirror finish." },
];

export default function Engineering() {
  return (
    <section className="relative bg-warm-white py-32 md:py-44 section-pad text-bg">
      <div className="mx-auto max-w-content grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="eyebrow mb-5">Engineering</p>
          <h2 className="font-display font-medium text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] mb-8">
            Every gram, considered.
          </h2>
          <p className="text-[#4a4a4a] max-w-md leading-relaxed">
            A Morow loudspeaker is not assembled — it is engineered, layer by
            layer, from the bracing outward. Nothing is added that does not
            earn its place.
          </p>

          <div className="mt-14 space-y-6">
            {PARTS.map((part, i) => (
              <motion.div
                key={part.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-baseline gap-6 border-b border-black/10 pb-5"
              >
                <span className="font-utility text-xs text-bronze w-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg">{part.label}</h3>
                  <p className="text-sm text-[#6a6a6a]">{part.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative h-[560px] flex items-center justify-center">
          <svg viewBox="0 0 400 600" className="h-full">
            <defs>
              <linearGradient id="expl-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#B38752" />
                <stop offset="100%" stopColor="#B38752" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[
              { y: 60, r: 26, fill: "#1a1a1a" },
              { y: 150, r: 40, fill: "#2a2a2a" },
              { y: 240, r: 18, fill: "#111" },
              { y: 330, r: 60, fill: "#5D3B29" },
              { y: 420, r: 55, fill: "#0d0d0d" },
              { y: 500, r: 85, fill: "#3C261C" },
            ].map((c, i) => (
              <g key={i}>
                <ellipse cx="200" cy={c.y} rx={c.r} ry={c.r * 0.55} fill={c.fill} opacity="0.92" />
                <line x1={200 + c.r} y1={c.y} x2="360" y2={c.y} stroke="url(#expl-line)" strokeWidth="1" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
