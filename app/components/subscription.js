"use client";

import Link from "next/link";
import { AppIcon } from "./icons";

const packages = [
  {
    name: "Basic",
    price: "$19/mo",
    points: [
      "20 quiz attempts per month",
      "Theory notes access",
      "Standard progress tracking",
    ],
  },
  {
    name: "Medium",
    price: "$39/mo",
    points: [
      "Unlimited quiz attempts",
      "Road sign image drills",
      "Model town board walkthroughs",
    ],
  },
  {
    name: "Premium",
    price: "$69/mo",
    points: [
      "All Medium features",
      "Priority mentor support",
      "Weekly mock test review",
    ],
  },
];

export default function Subscription() {
  return (
    <section className="reveal-up relative mt-16 overflow-hidden rounded-3xl border border-[var(--border)] bg-[#0e1e26] px-6 py-10 text-white md:px-10">
      <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-55" />
      <div className="pointer-events-none orb-float absolute -left-20 -top-16 h-52 w-52 rounded-full bg-[var(--brand-a-soft)] blur-3xl" />
      <div className="pointer-events-none orb-float absolute -bottom-20 -right-16 h-56 w-56 rounded-full bg-[var(--brand-b-soft)] blur-3xl" />
      <div className="relative z-10">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/70">
          <AppIcon name="spark" className="h-4 w-4" />
          Subscription Plans
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
          Pick the package that matches your exam timeline.
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-white/75">
          Compare plan benefits and open the full subscription page to choose
          Basic, Medium, or Premium.
        </p>
      </div>

      <div className="relative z-10 mt-6 grid gap-4 md:grid-cols-3">
        {packages.map((item) => (
          <article
            key={item.name}
            className="shine-hover rounded-2xl border border-white/20 bg-white/10 p-4"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/80">
              {item.name}
            </p>
            <p className="mt-2 font-display text-3xl font-semibold">
              {item.price}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/90">
              {item.points.map((point) => (
                <li key={point} className="inline-flex items-start gap-2">
                  <AppIcon
                    name="check"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#86f4f9]"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="relative z-10 mt-6">
        <Link
          href="/subscription"
          className="accent-button shine-hover inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 hover:scale-[1.06]"
        >
          <AppIcon name="arrow" className="h-4 w-4" />
          Open Subscription Page
        </Link>
      </div>
    </section>
  );
}
