import { AppIcon } from "../components/icons";
import SiteChrome from "../components/siteChrome";

const plans = [
  {
    name: "Basic",
    price: "$19",
    period: "/month",
    summary: "Core prep for self-paced learners.",
    features: [
      "20 quiz attempts each month",
      "Theory notes and topic cards",
      "Road safety revision checklist",
      "Standard profile progress stats",
    ],
  },
  {
    name: "Medium",
    price: "$39",
    period: "/month",
    summary: "Balanced package for faster progress.",
    features: [
      "Unlimited quiz attempts",
      "Road sign image practice",
      "Model town board scenario access",
      "Detailed attempt analytics",
    ],
    featured: true,
  },
  {
    name: "Premium",
    price: "$69",
    period: "/month",
    summary: "Full support for exam-ready performance.",
    features: [
      "All Medium features included",
      "Priority mentor response",
      "Weekly mock review plan",
      "Personalized improvement roadmap",
    ],
  },
];

export default function SubscriptionPage() {
  return (
    <SiteChrome>
      <section className="reveal-up relative mt-8 overflow-hidden rounded-3xl border border-[var(--border)] bg-[#0e1e26] px-6 py-14 text-white md:px-10">
        <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-55" />
        <div className="pointer-events-none orb-float absolute -left-20 -top-16 h-52 w-52 rounded-full bg-[var(--brand-a-soft)] blur-3xl" />
        <div className="pointer-events-none orb-float absolute -bottom-20 -right-16 h-56 w-56 rounded-full bg-[var(--brand-b-soft)] blur-3xl" />
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-white/80">
            <AppIcon name="spark" className="h-4 w-4" />
            Subscription
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Choose your driving prep package
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/85 md:text-base">
            Card-based plans for Basic, Medium, and Premium learners.
          </p>
        </div>
      </section>

      <section className="stagger-grid mt-8 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`shine-hover interactive-card rounded-2xl border p-5 ${
              plan.featured
                ? "border-[color:color-mix(in_srgb,var(--brand-a)_55%,var(--border))] bg-[linear-gradient(160deg,var(--surface),var(--brand-a-soft))]"
                : "card-glass border-[var(--border)]"
            }`}
          >
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--brand-a)]">
              <AppIcon name="check" className="h-4 w-4" />
              {plan.name}
            </p>
            <p className="mt-3 font-display text-4xl font-semibold">
              {plan.price}
              <span className="ml-1 text-base font-medium text-soft">
                {plan.period}
              </span>
            </p>
            <p className="mt-2 text-sm text-soft">{plan.summary}</p>

            <ul className="mt-4 space-y-2">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="inline-flex w-full items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-sm text-soft"
                >
                  <AppIcon
                    name="check"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-a)]"
                  />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                plan.featured
                  ? "accent-button hover:scale-[1.03]"
                  : "soft-button hover:scale-[1.03]"
              }`}
            >
              <AppIcon name="arrow" className="h-4 w-4" />
              Select {plan.name}
            </button>
          </article>
        ))}
      </section>
    </SiteChrome>
  );
}
