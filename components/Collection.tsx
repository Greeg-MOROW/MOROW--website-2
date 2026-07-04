"use client";

import { motion } from "framer-motion";

const PRODUCTS = [
  {
    name: "Morow One",
    tag: "Bookshelf",
    desc: "A compact monitor with a full-range soul. Hand-finished walnut, carbon-loaded drivers.",
    gradient: "from-[#2b1c14] to-[#0c0a09]",
  },
  {
    name: "Morow Studio",
    tag: "Floorstanding",
    desc: "Three-way architecture tuned in an anechoic chamber, built for a room that deserves it.",
    gradient: "from-[#3a2418] to-[#0c0a09]",
  },
  {
    name: "Morow Reference",
    tag: "Flagship",
    desc: "The summit of the range. Aerospace bracing, dual bronze horns, zero compromise.",
    gradient: "from-[#4a2f1f] to-[#0c0a09]",
  },
];

export default function Collection() {
  return (
    <section className="relative bg-bg py-32 md:py-44 section-pad">
      <div className="mx-auto max-w-content">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <div>
            <p className="eyebrow mb-5">The Collection</p>
            <h2 className="font-display font-medium text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] text-warm-white max-w-xl">
              Three speakers. One obsession.
            </h2>
          </div>
          <p className="text-text-gray max-w-sm font-body">
            Every Morow loudspeaker is built to the same standard — the only
            variable is how much room you give it to breathe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTS.map((p, i) => (
            <motion.a
              href="/products"
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl bg-card border border-white/5"
            >
              <div
                className={`relative h-[420px] w-full bg-gradient-to-b ${p.gradient} transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-40 w-40 rounded-full border border-bronze/30" />
                  <div className="absolute h-24 w-24 rounded-full border border-bronze/50" />
                </div>
              </div>
              <div className="p-8">
                <p className="font-utility text-[10px] uppercase tracking-[0.25em] text-bronze mb-2">
                  {p.tag}
                </p>
                <h3 className="font-display text-2xl text-warm-white mb-3">
                  {p.name}
                </h3>
                <p className="text-sm text-text-gray leading-relaxed">{p.desc}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-utility text-xs uppercase tracking-[0.2em] text-warm-white">
                  Discover
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
