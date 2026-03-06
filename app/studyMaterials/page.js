import Link from "next/link";
import { studyTopics } from "../components/context";
import { AppIcon } from "../components/icons";
import SiteChrome from "../components/siteChrome";
import StudyCard from "../components/studyCard";

const infographs = [
  { label: "Visual Guides", value: "80+", icon: "sign" },
  { label: "Revision Sheets", value: "120", icon: "book" },
  { label: "Topic Drills", value: "45", icon: "check" },
];

const quizTracks = [
  { slug: "theory", title: "Theory Quiz", icon: "book" },
  { slug: "road-signs", title: "Road Signs Quiz", icon: "sign" },
  {
    slug: "vehicle-parts-lights",
    title: "Vehicle Parts & Lights Quiz",
    icon: "light",
  },
  {
    slug: "model-town-board",
    title: "Model Town Board Quiz",
    icon: "board",
  },
];

export default function StudyMaterialsPage() {
  return (
    <SiteChrome>
      <section className="reveal-up relative mt-8 overflow-hidden rounded-3xl border border-[var(--border)] bg-[#0e1e26] px-6 py-16 text-white md:px-10 glow-ring">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_20%,rgba(244,114,38,0.26),transparent_35%),radial-gradient(circle_at_88%_80%,rgba(10,95,100,0.35),transparent_32%)]" />
        <div className="hero-grid-overlay absolute inset-0 opacity-60" />
        <div className="orb-float absolute -left-14 top-8 h-44 w-44 rounded-full bg-[var(--brand-b-soft)] blur-3xl" />
        <div className="orb-float absolute -right-10 bottom-4 h-48 w-48 rounded-full bg-[var(--brand-a-soft)] blur-3xl" />
        <div className="relative">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/86">
            <AppIcon name="book" className="h-4 w-4" />
            Study Materials
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Theory resources built for{" "}
            <span className="bg-[linear-gradient(120deg,#79f0f6,#ffaf7b)] bg-clip-text text-transparent">
              fast exam recall.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-white/92 md:text-base">
            Explore concise notes, road visuals, and practical safety explainers
            designed for quick understanding.
          </p>

          <div className="stagger-grid mt-8 grid gap-3 md:grid-cols-3">
            {infographs.map((item) => (
              <article
                key={item.label}
                className="shine-hover interactive-card card-glass rounded-2xl border border-white/20 p-4"
              >
                <p className="inline-flex items-center gap-2 text-2xl font-semibold">
                  <AppIcon
                    name={item.icon}
                    className="h-5 w-5 text-[var(--brand-b)]"
                  />
                  {item.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/88">
                  {item.label}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Learning <span className="headline-gradient">topics</span>
        </h2>
        <p className="mt-2 text-sm text-soft">
          Open each card to see a focused page with key points and topic
          visuals.
        </p>

        <div className="stagger-grid mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {studyTopics.map((topic) => (
            <StudyCard key={topic.slug} topic={topic} />
          ))}
        </div>
      </section>

      <section className="section-shell mt-16 rounded-3xl p-6 md:p-8">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--brand-b)]">
          <AppIcon name="check" className="h-4 w-4" />
          Reviewed Quiz Questions
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Practice from <span className="headline-gradient">reviewed sets</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-soft">
          Open the reviewed question bank with card components where each card
          includes one question and four correct answers.
        </p>
        <Link
          href="/studyMaterials/reviewed-quiz-questions"
          className="soft-button shine-hover mt-5 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition"
        >
          <AppIcon name="arrow" className="h-4 w-4" />
          Open Reviewed Questions
        </Link>
      </section>

      <section className="mt-14">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--brand-a)]">
          <AppIcon name="spark" className="h-4 w-4" />
          Quizzes
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Launch quiz <span className="headline-gradient">types 1 to 4</span>
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-soft">
          Type 1 is mostly question-answer based with a smaller set of image
          questions. Type 4 is rush mode with a time limit.
        </p>

        <div className="stagger-grid mt-6 grid gap-4 lg:grid-cols-2">
          {quizTracks.map((track) => (
            <article
              key={track.slug}
              className="shine-hover interactive-card card-glass rounded-2xl p-5"
            >
              <p className="accent-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs uppercase tracking-[0.18em]">
                <AppIcon name={track.icon} className="h-4 w-4" />
                Quiz Track
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold">
                {track.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {[1, 2, 3, 4].map((quizType) => (
                  <Link
                    key={`${track.slug}-${quizType}`}
                    href={`/quizzes/${track.slug}/${quizType}`}
                    className="soft-button inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition hover:scale-[1.08]"
                  >
                    {quizType}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteChrome>
  );
}
