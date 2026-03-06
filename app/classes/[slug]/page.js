import { notFound } from "next/navigation";
import { getClassBySlug, resourceCards } from "../../components/context";
import { AppIcon } from "../../components/icons";
import QuizCard from "../../components/quizCard";
import SiteChrome from "../../components/siteChrome";

export default async function ClassDetailsPage({ params }) {
  const { slug } = await params;
  const course = getClassBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <SiteChrome>
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="shine-hover interactive-card overflow-hidden rounded-3xl border border-[var(--border)]">
          <img
            src={course.heroImages[0]}
            alt={course.title}
            className="h-72 w-full object-cover md:h-80"
          />
        </div>
        <div className="shine-hover interactive-card overflow-hidden rounded-3xl border border-[var(--border)]">
          <img
            src={course.heroImages[1]}
            alt={`${course.title} training`}
            className="h-72 w-full object-cover md:h-80"
          />
        </div>
      </section>

      <section className="glow-ring section-shell mt-8 rounded-3xl p-7 md:p-10">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--brand-a)]">
          <AppIcon name={course.icon || "car"} className="h-4 w-4" />
          {course.code}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-5xl">
          <span className="headline-gradient">{course.title}</span>
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-soft md:text-base">
          {course.description}
        </p>

        <div className="stagger-grid mt-8 grid gap-4 md:grid-cols-3">
          <article className="shine-hover interactive-card card-glass rounded-2xl p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              Duration
            </p>
            <p className="mt-2 font-display text-xl font-semibold">
              {course.duration}
            </p>
          </article>
          <article className="shine-hover interactive-card card-glass rounded-2xl p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              Cohort Size
            </p>
            <p className="mt-2 font-display text-xl font-semibold">
              {course.cohortSize}
            </p>
          </article>
          <article className="shine-hover interactive-card card-glass rounded-2xl p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              Difficulty
            </p>
            <p className="mt-2 font-display text-xl font-semibold">
              {course.difficulty}
            </p>
          </article>
        </div>

        <div className="mt-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            What you will gain
          </h2>
          <ul className="stagger-grid mt-4 grid gap-2 text-sm text-soft">
            {course.outcomes.map((item) => (
              <li
                key={item}
                className="shine-hover rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          Continue learning
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Move to study materials or simulation drills directly from here.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {resourceCards.map((item) => (
            <QuizCard key={item.href} item={item} />
          ))}
        </div>
      </section>
    </SiteChrome>
  );
}
