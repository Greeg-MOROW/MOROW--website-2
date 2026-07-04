"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { label: "Products", href: "/products" },
  { label: "Technology", href: "/technology" },
  { label: "Craftsmanship", href: "/craftsmanship" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-6"
        }`}
      >
        <div className="section-pad">
          <div
            className={`mx-auto max-w-content flex items-center justify-between rounded-full transition-all duration-500 ${
              scrolled
                ? "bg-[#0a0a0a]/70 backdrop-blur-xl border border-white/10 px-6 py-3"
                : "bg-transparent px-2 py-2"
            }`}
          >
            <Link
              href="/"
              className="font-display text-lg tracking-[0.3em] text-warm-white"
            >
              MOROW
            </Link>

            <nav className="hidden md:flex items-center gap-10">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative font-utility text-xs uppercase tracking-[0.2em] text-text-gray hover:text-warm-white transition-colors"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-bronze transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-5">
              <button
                aria-label="Search"
                className="text-text-gray hover:text-bronze transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
              <button
                aria-label="Menu"
                onClick={() => setOpen(true)}
                className="md:hidden text-warm-white"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-bg/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
          >
            <button
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute top-8 right-8 text-warm-white"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="4" y1="4" x2="20" y2="20" />
                <line x1="20" y1="4" x2="4" y2="20" />
              </svg>
            </button>
            {LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-4xl text-warm-white hover:text-bronze transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
