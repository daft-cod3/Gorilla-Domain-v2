import { AppIcon } from "../../components/icons";
import SiteChrome from "../../components/siteChrome";

const reviewedQuestions = [
  {
    question: "How should a driver approach an uncontrolled intersection?",
    answers: [
      "Reduce speed and scan both sides early.",
      "Yield to vehicles already in the junction.",
      "Maintain lane discipline while entering.",
      "Proceed only when the path is fully clear.",
    ],
  },
  {
    question: "What are the core steps for defensive lane changing?",
    answers: [
      "Mirror-check traffic in target lane.",
      "Use indicator before steering movement.",
      "Perform shoulder-check for blind spot.",
      "Shift gradually without abrupt acceleration.",
    ],
  },
  {
    question: "What are correct braking practices during rain?",
    answers: [
      "Increase following distance significantly.",
      "Apply progressive brake pressure.",
      "Avoid sudden steering while hard braking.",
      "Test brake response early after puddles.",
    ],
  },
  {
    question: "How should roundabout exits be managed safely?",
    answers: [
      "Select proper lane before entry.",
      "Observe gap and traffic speed accurately.",
      "Indicate before your intended exit.",
      "Maintain low, steady speed through exit.",
    ],
  },
  {
    question: "What should every pre-drive vehicle check include?",
    answers: [
      "Tyre pressure and visible tread condition.",
      "Headlight, brake light, and indicator checks.",
      "Brake pedal feel and fluid warning check.",
      "Mirror alignment and seatbelt readiness.",
    ],
  },
  {
    question: "What is correct response when an emergency vehicle approaches?",
    answers: [
      "Stay calm and scan for a safe pull-over space.",
      "Use indicator and move aside smoothly.",
      "Avoid blocking junctions and crossings.",
      "Resume driving only after full clearance.",
    ],
  },
];

export default function ReviewedQuizQuestionsPage() {
  return (
    <SiteChrome>
      <section className="reveal-up section-shell mt-8 rounded-3xl p-6 md:p-10">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--brand-b)]">
          <AppIcon name="check" className="h-4 w-4" />
          Reviewed Quiz Questions
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Verified <span className="headline-gradient">question bank</span>
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-soft">
          Each card contains one reviewed question and four correct answers for
          high-confidence revision.
        </p>
      </section>

      <section className="stagger-grid mt-8 grid gap-4 lg:grid-cols-2">
        {reviewedQuestions.map((item) => (
          <article
            key={item.question}
            className="shine-hover interactive-card card-glass rounded-2xl p-5"
          >
            <h2 className="font-display text-xl font-semibold">
              {item.question}
            </h2>
            <ul className="mt-4 space-y-2">
              {item.answers.map((answer) => (
                <li
                  key={answer}
                  className="inline-flex w-full items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-sm text-soft"
                >
                  <AppIcon
                    name="check"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-a)]"
                  />
                  {answer}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </SiteChrome>
  );
}
