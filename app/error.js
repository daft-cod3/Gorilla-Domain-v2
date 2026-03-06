"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--background)] px-6 text-[var(--foreground)]">
        <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-65" />
        <div className="orb-float absolute -left-20 top-20 h-60 w-60 rounded-full bg-[var(--brand-a-soft)] blur-3xl" />
        <div className="orb-float absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[var(--brand-b-soft)] blur-3xl" />
        <div className="shine-hover reveal-up surface-panel w-full max-w-xl rounded-3xl p-8 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-soft">
            Unexpected Error
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
            Something went wrong
          </h1>
          <p className="mt-4 text-sm text-soft">
            {error?.message || "Please try again."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="accent-button mt-6 rounded-full px-5 py-3 text-sm font-semibold transition hover:scale-[1.05]"
          >
            Retry
          </button>
        </div>
      </body>
    </html>
  );
}
