import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-dvh flex items-center justify-center px-6">
      <div className="max-w-lg">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[color:var(--color-solar-gold)] mb-6">
          404 · Off grid
        </p>
        <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.05] text-[color:var(--color-warm-off-white)] mb-6">
          This page drew no power.
        </h1>
        <p className="text-base text-[color:var(--color-mute)] mb-10 max-w-[46ch]">
          The route you asked for does not exist, was renamed, or never shipped.
          The work that does exist is one click away.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/home"
            className="inline-flex items-center px-5 py-3 rounded-[var(--radius-tight)] bg-[color:var(--color-solar-gold)] text-[color:var(--color-foundation)] font-display font-bold text-sm"
          >
            Back to the work
          </Link>
          <Link
            href="/writing"
            className="inline-flex items-center px-5 py-3 rounded-[var(--radius-tight)] border border-[color:var(--color-line)] text-[color:var(--color-warm-off-white)] font-mono text-xs uppercase tracking-[0.14em] hover:border-[color:var(--color-solar-gold)] transition-colors ease-[var(--ease-out-quint)] duration-300"
          >
            Read the build logs
          </Link>
        </div>
      </div>
    </div>
  );
}
