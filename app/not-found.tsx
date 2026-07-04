import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center text-center section-pad">
      <p className="eyebrow mb-6">404</p>
      <h1 className="font-display text-[clamp(2.5rem,7vw,5rem)] text-warm-white mb-6">
        Signal lost.
      </h1>
      <p className="text-text-gray max-w-md mb-10">
        The page you're listening for doesn't exist, or has moved to a
        quieter room.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-3 rounded-full border border-white/15 px-8 py-4 font-utility text-xs uppercase tracking-[0.25em] text-warm-white hover:border-bronze hover:bg-bronze/10 transition-all"
      >
        Return Home
      </Link>
    </main>
  );
}
