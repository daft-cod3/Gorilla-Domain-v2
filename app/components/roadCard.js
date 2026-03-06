import Link from "next/link";
import { AppIcon } from "./icons";

export default function RoadCard({ course }) {
  return (
    <Link
      href={`/classes/${course.slug}`}
      className="group shine-hover interactive-card reveal-up card-glass block rounded-2xl p-5"
    >
      <div className="absolute left-0 top-0 h-1 w-full bg-[linear-gradient(90deg,var(--brand-a),var(--brand-b))]" />
      <p className="accent-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
        <AppIcon
          name={course.icon || "car"}
          className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5"
        />
        {course.code}
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
        {course.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-soft">{course.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-a)] transition group-hover:translate-x-1">
        View Program
        <AppIcon name="arrow" className="h-4 w-4" />
      </span>
    </Link>
  );
}
