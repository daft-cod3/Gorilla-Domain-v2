import Link from "next/link";
import { AppIcon } from "./icons";

export default function StudyCard({ topic, hrefPrefix = "/studyMaterials" }) {
  const cover = topic.heroImage || topic.image;

  return (
    <Link
      href={`${hrefPrefix}/${topic.slug}`}
      className="group shine-hover interactive-card reveal-up card-glass block overflow-hidden rounded-2xl p-0"
    >
      {cover
        ? <div className="relative h-40 overflow-hidden">
            <img
              src={cover}
              alt={topic.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,12,15,0.78),rgba(6,12,15,0.12))]" />
          </div>
        : null}
      <div className="relative p-5">
        <div className="absolute left-0 top-0 h-1 w-full bg-[linear-gradient(90deg,var(--brand-b),var(--brand-a))]" />
        <p className="accent-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold">
          <AppIcon
            name={topic.icon || "book"}
            className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5"
          />
          Topic
        </p>
        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
          {topic.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-soft">
          {topic.description}
        </p>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-b)] transition group-hover:translate-x-1">
          Open Topic
          <AppIcon name="arrow" className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
