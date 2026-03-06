export default function Loading() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--background)] px-6">
      <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-65" />
      <div className="orb-float absolute -left-24 top-16 h-64 w-64 rounded-full bg-[var(--brand-a-soft)] blur-3xl" />
      <div className="orb-float absolute -right-28 bottom-16 h-72 w-72 rounded-full bg-[var(--brand-b-soft)] blur-3xl" />
      <div className="shine-hover reveal-up surface-panel rounded-3xl px-8 py-7 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)]">
          <span className="pulse-dot h-3 w-3 rounded-full bg-[var(--brand-a)]" />
        </div>
        <p className="mt-4 font-display text-2xl font-semibold tracking-tight">
          Loading content
        </p>
        <p className="mt-2 text-sm text-soft">
          Preparing your learning workspace...
        </p>
        <div className="mt-4 h-2 w-64 overflow-hidden rounded-full bg-[var(--surface-2)]">
          <div className="sweep-line h-full w-full rounded-full bg-gradient-to-r from-[var(--brand-a)] via-[var(--brand-b)] to-[var(--brand-a)]" />
        </div>
      </div>
    </div>
  );
}
