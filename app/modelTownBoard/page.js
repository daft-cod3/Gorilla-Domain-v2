import { modelTownScenarios } from "../components/context";
import { AppIcon } from "../components/icons";
import SiteChrome from "../components/siteChrome";
import StudyCard from "../components/studyCard";

const boardMetrics = [
  { label: "Interactive Nodes", value: "120+", icon: "board" },
  { label: "Decision Checkpoints", value: "54", icon: "check" },
  { label: "Live Traffic Variants", value: "36", icon: "chart" },
  { label: "Instructor Playbooks", value: "22", icon: "book" },
];

const simulationZones = [
  {
    zone: "Signalized Crossroads",
    image:
      "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=1200&q=80",
    focus: "Right-turn yield timing and lane occupancy reading.",
  },
  {
    zone: "Roundabout Core",
    image:
      "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&w=1200&q=80",
    focus: "Entry gap selection and clean exit signaling.",
  },
  {
    zone: "Parking Grid",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    focus: "Reverse steering rhythm and mirror reference points.",
  },
  {
    zone: "Pedestrian Corridor",
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    focus: "Human-priority movement and speed moderation.",
  },
];

const flowChecklist = [
  "Scan route map before engine start.",
  "Tag high-risk nodes in your first lap.",
  "Repeat each module with one variable changed.",
  "Review braking and signaling timing after completion.",
];

export default function ModelTownBoardPage() {
  return (
    <SiteChrome>
      <section className="reveal-up glow-ring relative mt-8 overflow-hidden rounded-3xl border border-[var(--border)] bg-[linear-gradient(145deg,#1f3f49,#0f1f26)] px-6 py-20 text-white md:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(244,114,38,0.25),transparent_36%),radial-gradient(circle_at_85%_85%,rgba(255,255,255,0.08),transparent_35%)]" />
        <div className="hero-grid-overlay absolute inset-0 opacity-70" />
        <div className="orb-float absolute -left-14 top-10 h-48 w-48 rounded-full bg-[var(--brand-b-soft)] blur-3xl" />
        <div className="orb-float absolute -right-12 bottom-8 h-56 w-56 rounded-full bg-[var(--brand-a-soft)] blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/85">
            <AppIcon name="board" className="h-4 w-4" />
            Model Town Board
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Simulate complex roads{" "}
            <span className="bg-[linear-gradient(120deg,#79f0f6,#ffaf7b)] bg-clip-text text-transparent">
              before you drive them.
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/90 md:text-base">
            Train your decisions across realistic intersection, parking, and
            roundabout scenarios.
          </p>
        </div>
        <div className="relative mt-10 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=80"
            alt="Model town board map"
            className="float-image shine-hover h-64 w-full max-w-3xl rounded-2xl border border-white/20 object-cover shadow-[0_30px_60px_-28px_rgba(0,0,0,0.65)] md:h-80"
          />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Board <span className="headline-gradient">readiness metrics</span>
        </h2>
        <div className="stagger-grid mt-5 grid gap-4 md:grid-cols-4">
          {boardMetrics.map((item) => (
            <article
              key={item.label}
              className="shine-hover interactive-card card-glass rounded-2xl p-4"
            >
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--brand-a)]">
                <AppIcon name={item.icon} className="h-4 w-4" />
                {item.label}
              </p>
              <p className="mt-2 font-display text-3xl font-semibold">
                {item.value}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Simulation <span className="headline-gradient">modules</span>
        </h2>
        <p className="mt-2 text-sm text-soft">
          Open a module to practice focused tasks and improve your driving
          decisions.
        </p>
        <div className="stagger-grid mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modelTownScenarios.map((scenario) => (
            <StudyCard
              key={scenario.slug}
              topic={scenario}
              hrefPrefix="/modelTownBoard"
            />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Scrollable <span className="headline-gradient">simulation zones</span>
        </h2>
        <div className="scroll-pretty mt-5 flex gap-4 overflow-x-auto pb-4">
          {simulationZones.map((zone) => (
            <article
              key={zone.zone}
              className="shine-hover interactive-card card-glass min-w-72 overflow-hidden rounded-2xl"
            >
              <img
                src={zone.image}
                alt={zone.zone}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-display text-xl font-semibold">
                  {zone.zone}
                </h3>
                <p className="mt-2 text-sm text-soft">{zone.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell mt-14 rounded-3xl p-6 md:p-8">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--brand-b)]">
          <AppIcon name="spark" className="h-4 w-4" />
          Practice Flow
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Recommended{" "}
          <span className="headline-gradient">session sequence</span>
        </h2>
        <ul className="stagger-grid mt-5 grid gap-3 md:grid-cols-2">
          {flowChecklist.map((step) => (
            <li
              key={step}
              className="shine-hover rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm text-soft"
            >
              {step}
            </li>
          ))}
        </ul>
      </section>
    </SiteChrome>
  );
}
