import Link from "next/link";
import {
  drivingClasses,
  homeInfographs,
  resourceCards,
} from "../components/context";
import { AppIcon } from "../components/icons";
import QuizCard from "../components/quizCard";
import RoadCard from "../components/roadCard";
import SiteChrome from "../components/siteChrome";
import Subscription from "../components/subscription";

export default function HomePage() {
  return (
    <SiteChrome>
      <section className="reveal-up relative mt-8 overflow-hidden rounded-3xl border border-[var(--border)] glow-ring">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1800&q=80"
            alt="Driving class vehicles on the road"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(10,18,20,0.85),rgba(10,18,20,0.45),rgba(10,18,20,0.6))]" />
          <div className="hero-grid-overlay absolute inset-0 opacity-65" />
          <div className="orb-float absolute -right-20 top-8 h-52 w-52 rounded-full bg-[var(--brand-b-soft)] blur-3xl" />
          <div className="orb-float absolute -left-16 bottom-6 h-48 w-48 rounded-full bg-[var(--brand-a-soft)] blur-3xl" />
        </div>

        <div className="relative grid gap-8 px-6 py-16 text-white md:px-10 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/35 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/90">
              Smart Driving Education
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold tracking-tight md:text-6xl">
              Modern driving academy for{" "}
              <span className="bg-[linear-gradient(110deg,#7af3f8,#ffaf7b)] bg-clip-text text-transparent">
                every license path.
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/92 md:text-base">
              Train with guided class tracks, visual theory tools, and
              interactive model town board simulation built to accelerate
              real-world confidence.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="#classes"
                className="accent-button shine-hover rounded-full px-5 py-3 text-sm font-semibold transition duration-300 hover:scale-[1.08]"
              >
                Explore Classes
              </Link>
              <Link
                href="/studyMaterials"
                className="shine-hover rounded-full border border-white/35 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:scale-[1.08] hover:bg-white/10"
              >
                Open Study Hub
              </Link>
            </div>
          </div>

          <div className="stagger-grid grid gap-3 md:grid-cols-3 lg:grid-cols-1">
            {homeInfographs.map((item) => (
              <article
                key={item.label}
                className="shine-hover interactive-card card-glass rounded-2xl border border-white/20 p-4"
              >
                <p className="inline-flex items-center gap-2 text-2xl font-semibold tracking-tight">
                  <AppIcon
                    name={item.icon}
                    className="h-5 w-5 text-[var(--brand-b)]"
                  />
                  {item.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/88">
                  {item.label}
                </p>
                <p className="mt-2 text-xs text-white/90">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="classes" className="mt-16">
        <div className="mb-6">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--brand-a)]">
            <AppIcon name="car" className="h-4 w-4" />
            Driving Classes
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Pick your{" "}
            <span className="headline-gradient">license category</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-soft">
            Choose from A1A2A3, B1B2, C1C2, and D1D2 tracks. Each path opens to
            a dedicated page with deeper program details.
          </p>
        </div>
        <div className="stagger-grid grid gap-4 md:grid-cols-2">
          {drivingClasses.map((course) => (
            <RoadCard key={course.slug} course={course} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-6">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--brand-b)]">
            <AppIcon name="spark" className="h-4 w-4" />
            Learning Paths
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Continue with{" "}
            <span className="headline-gradient">guided resources</span>
          </h2>
        </div>
        <div className="stagger-grid grid gap-4 md:grid-cols-2">
          {resourceCards.map((item) => (
            <QuizCard key={item.href} item={item} />
          ))}
        </div>
      </section>

      <Subscription />
    </SiteChrome>
  );
}
