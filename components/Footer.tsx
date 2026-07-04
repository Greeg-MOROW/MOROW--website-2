import Link from "next/link";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Products", href: "/products" },
      { label: "Technology", href: "/technology" },
      { label: "Journal", href: "/journal" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Craftsmanship", href: "/craftsmanship" },
      { label: "Dealers", href: "/dealers" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Downloads", href: "/support/downloads" },
      { label: "Warranty", href: "/support/warranty" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-bg border-t border-white/5 section-pad pt-24 pb-10">
      <div className="mx-auto max-w-content">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-20">
          <div className="col-span-2">
            <p className="font-display text-2xl tracking-[0.3em] text-warm-white mb-4">
              MOROW
            </p>
            <p className="text-sm text-text-gray max-w-xs leading-relaxed">
              Designed for Tomorrow. Loudspeakers engineered without compromise,
              built by hand in small numbers.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-utility text-xs uppercase tracking-[0.2em] text-bronze mb-5">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-gray hover:text-warm-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 pt-8">
          <p className="text-xs text-text-gray">
            © {new Date().getFullYear()} MOROW. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Instagram", "YouTube", "LinkedIn"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-text-gray hover:text-bronze transition-colors uppercase tracking-[0.15em]"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
