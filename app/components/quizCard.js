import Link from "next/link";
import { AppIcon } from "./icons";

export default function QuizCard({ item }) {
  return (
    <Link
      href={item.href}
      className="group shine-hover interactive-card reveal-up card-glass block overflow-hidden rounded-2xl p-6"
    >
      <div className="absolute left-0 top-0 h-1 w-full bg-[linear-gradient(90deg,var(--brand-a),var(--brand-b))]" />
      <p className="accent-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold">
        <AppIcon
          name={item.icon || "spark"}
          className="h-4 w-4 transition duration-300 group-hover:rotate-12"
        />
        {item.badge}
      </p>
      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">
        {item.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-soft">{item.blurb}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand-a)] transition group-hover:translate-x-1">
        Explore
        <AppIcon name="arrow" className="h-4 w-4" />
      </span>
    </Link>
  );
}
