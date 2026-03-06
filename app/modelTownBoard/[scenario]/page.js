import { notFound } from "next/navigation";
import { getScenarioBySlug } from "../../components/context";
import { AppIcon } from "../../components/icons";
import SiteChrome from "../../components/siteChrome";

export default async function ModelTownScenarioPage({ params }) {
  const { scenario: scenarioSlug } = await params;
  const scenario = getScenarioBySlug(scenarioSlug);

  if (!scenario) {
    notFound();
  }

  return (
    <SiteChrome>
      <section className="reveal-up glow-ring relative mt-8 overflow-hidden rounded-3xl border border-[var(--border)]">
        <img
          src={scenario.image}
          alt={scenario.title}
          className="h-80 w-full object-cover md:h-[26rem]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,11,14,0.83),rgba(6,11,14,0.2))]" />
        <div className="absolute bottom-0 left-0 p-6 text-white md:p-10">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/88">
            <AppIcon name={scenario.icon || "board"} className="h-4 w-4" />
            Simulation Module
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight">
            {scenario.title}
          </h1>
        </div>
      </section>

      <section className="section-shell mt-8 rounded-3xl p-7 md:p-10">
        <p className="max-w-3xl text-sm leading-relaxed text-soft md:text-base">
          {scenario.description}
        </p>
        <h2 className="mt-8 font-display text-2xl font-semibold tracking-tight">
          Practice <span className="headline-gradient">drills</span>
        </h2>
        <ul className="stagger-grid mt-4 grid gap-3 text-sm text-[var(--muted)] md:grid-cols-3">
          {scenario.drills.map((drill) => (
            <li
              key={drill}
              className="shine-hover interactive-card card-glass rounded-2xl p-4"
            >
              {drill}
            </li>
          ))}
        </ul>
      </section>
    </SiteChrome>
  );
}
