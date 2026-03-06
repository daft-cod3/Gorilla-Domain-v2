import { notFound } from "next/navigation";
import { getStudyTopicBySlug } from "../../components/context";
import { AppIcon } from "../../components/icons";
import SiteChrome from "../../components/siteChrome";
import StudyVisitTracker from "./studyVisitTracker";

const theoryInfographs = [
  { label: "Core Chapters", value: "18", icon: "book" },
  { label: "Scenario Drills", value: "42", icon: "chart" },
  { label: "Memory Aids", value: "96", icon: "spark" },
  { label: "Pass Boost", value: "27%", icon: "check" },
];

const theoryIllustrations = [
  {
    title: "Intersection Priority Logic",
    image:
      "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=1200&q=80",
    detail:
      "Read lanes first, then read signal state, then lock a safe path before entry.",
  },
  {
    title: "Blind-Spot Scan Pattern",
    image:
      "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1200&q=80",
    detail:
      "Mirror-check, shoulder-check, indicator, then commit only when the lane is clear.",
  },
];

const theoryCoreSections = [
  {
    title: "Traffic Lights",
    points: [
      "Red means full stop behind the line.",
      "Amber means prepare to stop if safe.",
      "Green means go only if the path is clear.",
    ],
  },
  {
    title: "Gears",
    points: [
      "Use low gear for starting and steep climbs.",
      "Shift up progressively as speed increases.",
      "Use lower gears for controlled downhill driving.",
    ],
  },
  {
    title: "Roads",
    points: [
      "Follow lane markings and directional arrows.",
      "Reduce speed at curves, junctions, and crossings.",
      "Leave safe distance on wet or uneven surfaces.",
    ],
  },
];

const warningSigns = [
  {
    name: "Sharp Curve",
    meaning: "Slow down before bend entry.",
    image:
      "https://images.unsplash.com/photo-1504198266285-165a651c5f04?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Pedestrian Zone",
    meaning: "Expect frequent crossing activity.",
    image:
      "https://images.unsplash.com/photo-1520358889630-b0be95ba1641?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "School Ahead",
    meaning: "Low speed and active awareness.",
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Road Work",
    meaning: "Follow temporary lane guidance.",
    image:
      "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=1200&q=80",
  },
];

const regulatoryPrioritySigns = [
  {
    name: "Stop",
    detail: "Full stop before crossing line.",
    image:
      "https://images.unsplash.com/photo-1570631119739-7050f2f7f6e1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Give Way",
    detail: "Yield until path is clear.",
    image:
      "https://images.unsplash.com/photo-1504198266285-165a651c5f04?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Priority Road",
    detail: "Main road has right-of-way.",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "No Entry",
    detail: "Entry is strictly prohibited.",
    image:
      "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=1200&q=80",
  },
];

const regulatoryOtherSigns = [
  {
    name: "Speed Limit",
    detail: "Maximum legal speed cap.",
    image:
      "https://images.unsplash.com/photo-1504198266285-165a651c5f04?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "No U-Turn",
    detail: "Turning back is forbidden.",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "One Way",
    detail: "Single legal travel direction.",
    image:
      "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "No Parking",
    detail: "Parking restricted in this zone.",
    image:
      "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1200&q=80",
  },
];

const informatorySigns = [
  {
    name: "Hospital",
    meaning: "Medical service nearby.",
    image:
      "https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Fuel Station",
    meaning: "Fuel and basic maintenance stop.",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Parking Area",
    meaning: "Designated parking zone.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Highway Exit",
    meaning: "Exit lane available ahead.",
    image:
      "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&w=1200&q=80",
  },
];

const vehiclePartsGallery = [
  {
    part: "Engine Assembly",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80",
    use: "Converts fuel energy into motion power.",
  },
  {
    part: "Radiator",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    use: "Cools engine temperature during long drives.",
  },
  {
    part: "Brake System",
    image:
      "https://images.unsplash.com/photo-1494976388901-75068ad6dc70?auto=format&fit=crop&w=1200&q=80",
    use: "Reduces speed and controls stopping distance.",
  },
  {
    part: "Suspension",
    image:
      "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?auto=format&fit=crop&w=1200&q=80",
    use: "Absorbs road shocks for stable handling.",
  },
  {
    part: "Battery",
    image:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
    use: "Powers electrical systems and ignition.",
  },
  {
    part: "Transmission",
    image:
      "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=1200&q=80",
    use: "Transfers engine torque to wheels.",
  },
];

const interiorExteriorLights = [
  {
    title: "Headlights",
    category: "Exterior",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
    note: "Main forward visibility in low light.",
  },
  {
    title: "Brake Lights",
    category: "Exterior",
    image:
      "https://images.unsplash.com/photo-1502164980785-f8aa41d53611?auto=format&fit=crop&w=1200&q=80",
    note: "Warns following traffic when decelerating.",
  },
  {
    title: "Cabin Dome Lights",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80",
    note: "Interior visibility without driver distraction.",
  },
  {
    title: "Fog Lights",
    category: "Exterior",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80",
    note: "Low-beam spread for mist and fog.",
  },
  {
    title: "Reading Lights",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    note: "Passenger use with minimal cabin glare.",
  },
];

const dashboardIndicators = [
  {
    name: "Engine Check",
    icon: "tool",
    meaning: "Engine fault detected.",
    image:
      "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Battery",
    icon: "spark",
    meaning: "Charging system issue.",
    image:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Brake Warning",
    icon: "shield",
    meaning: "Brake safety alert.",
    image:
      "https://images.unsplash.com/photo-1494976388901-75068ad6dc70?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Oil Pressure",
    icon: "gauge",
    meaning: "Low oil pressure state.",
    image:
      "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "ABS",
    icon: "rotate",
    meaning: "ABS malfunction detected.",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Seatbelt",
    icon: "users",
    meaning: "Seatbelt not fastened.",
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
  },
];

const safetySections = [
  {
    title: "Hazard Prediction",
    image:
      "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&w=1400&q=80",
    points: [
      "Scan 12 to 15 seconds ahead for conflict zones.",
      "Use mirror rhythm every 6 to 8 seconds.",
      "Pre-plan escape space before junction entry.",
    ],
  },
  {
    title: "Defensive Positioning",
    image:
      "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?auto=format&fit=crop&w=1400&q=80",
    points: [
      "Keep lane center unless a hazard requires offset.",
      "Maintain side buffer from heavy vehicles.",
      "Use controlled speed when visibility is limited.",
    ],
  },
  {
    title: "Emergency Response",
    image:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1400&q=80",
    points: [
      "Brake progressively to preserve steering control.",
      "Activate hazard lights when stopping unexpectedly.",
      "Move to shoulder and secure scene if possible.",
    ],
  },
];

const lawSections = [
  {
    title: "Traffic Laws and Policies",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
    text: "Understand speed limits, right-of-way rules, signal compliance, and documentation policies. Violating core policies can trigger fines, penalty points, and license suspension.",
  },
  {
    title: "Traffic Police",
    image:
      "https://images.unsplash.com/photo-1556122071-e404eaedb77f?auto=format&fit=crop&w=1400&q=80",
    text: "Traffic police enforce road safety, guide traffic flow, inspect documents, and issue penalties where required. Follow instructions from officers even at unsignaled points.",
  },
  {
    title: "Road Blocks",
    image:
      "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&w=1400&q=80",
    text: "Road blocks are used for safety checks, emergency control, and restricted movement zones. Slow down, follow lane instructions, and prepare required documents.",
  },
  {
    title: "Check Points",
    image:
      "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?auto=format&fit=crop&w=1400&q=80",
    text: "At check points, maintain calm, keep visible documents ready, and cooperate with inspection instructions. Never bypass or overtake within checkpoint control zones.",
  },
];

function TopicHero({ topic }) {
  return (
    <section className="reveal-up glow-ring relative mt-8 overflow-hidden rounded-3xl border border-[var(--border)]">
      <img
        src={topic.heroImage}
        alt={topic.title}
        className="h-80 w-full object-cover md:h-[26rem]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,20,22,0.88),rgba(12,20,22,0.2))]" />
      <div className="hero-grid-overlay absolute inset-0 opacity-55" />
      <div className="absolute bottom-0 left-0 p-6 text-white md:p-10">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/85">
          <AppIcon name={topic.icon || "book"} className="h-4 w-4" />
          Study Topic
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          {topic.title}
        </h1>
      </div>
    </section>
  );
}

function IntroPanel({ topic }) {
  return (
    <section className="section-shell mt-8 rounded-3xl p-7 md:p-10">
      <p className="max-w-3xl text-sm leading-relaxed text-soft md:text-base">
        {topic.description}
      </p>
      <h2 className="mt-8 font-display text-2xl font-semibold tracking-tight">
        Key learning <span className="headline-gradient">points</span>
      </h2>
      <ul className="stagger-grid mt-4 grid gap-3 text-sm text-soft md:grid-cols-3">
        {topic.points.map((point) => (
          <li
            key={point}
            className="shine-hover interactive-card card-glass rounded-2xl p-4"
          >
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}

function TheoryNotesSections() {
  return (
    <section className="mt-10 space-y-8">
      <article className="card-glass rounded-3xl p-6 md:p-8">
        <p className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-b-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand-b)]">
          <AppIcon name="check" className="h-4 w-4" />
          Top Section
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold">
          Starting a Vehicle
        </h3>
        <p className="mt-3 text-sm text-soft">
          Set seat and mirrors, fasten seatbelt, confirm neutral/park, start
          engine, check dashboard warnings, signal intention, and move only
          after surrounding traffic is clear.
        </p>
      </article>

      <article className="stagger-grid grid gap-4 md:grid-cols-3">
        {theoryCoreSections.map((section) => (
          <div
            key={section.title}
            className="shine-hover card-glass rounded-2xl p-4"
          >
            <p className="inline-flex items-center gap-2 text-sm text-[var(--brand-a)]">
              <AppIcon name="book" className="h-4 w-4" />
              {section.title}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-soft">
              {section.points.map((point) => (
                <li
                  key={point}
                  className="rounded-lg bg-[var(--surface-2)] px-3 py-2"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </article>

      <article className="stagger-grid grid gap-4 md:grid-cols-4">
        {theoryInfographs.map((item) => (
          <div
            key={item.label}
            className="shine-hover card-glass rounded-2xl p-4"
          >
            <p className="inline-flex items-center gap-2 text-sm text-[var(--brand-a)]">
              <AppIcon name={item.icon} className="h-4 w-4" />
              {item.label}
            </p>
            <p className="mt-2 font-display text-3xl font-semibold">
              {item.value}
            </p>
          </div>
        ))}
      </article>

      <article className="stagger-grid grid gap-4 lg:grid-cols-2">
        {theoryIllustrations.map((item) => (
          <div
            key={item.title}
            className="shine-hover overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-52 w-full object-cover"
            />
            <div className="p-5">
              <h4 className="font-display text-xl font-semibold">
                {item.title}
              </h4>
              <p className="mt-2 text-sm text-soft">{item.detail}</p>
            </div>
          </div>
        ))}
      </article>

      <article className="grid gap-4 lg:grid-cols-2">
        <div className="card-glass rounded-2xl p-5">
          <h4 className="font-display text-xl font-semibold">
            Exam-oriented paragraph notes
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Start each chapter with right-of-way hierarchy, then map exception
            cases. Finish with one realistic scenario question where the
            candidate explains decision order. This method prevents confusion
            when multiple signals and signs overlap.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Build a short recap sentence after every topic and revise those
            recap lines daily. Repetition of concise rule statements improves
            response speed and accuracy during both practical and written tests.
          </p>
        </div>
        <div className="card-glass rounded-2xl p-5">
          <h4 className="font-display text-xl font-semibold">
            Illustrative animations
          </h4>
          <div className="mt-4 grid gap-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
              <p className="text-sm font-medium">Lane Scan Cycle</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-[var(--brand-a)]" />
                <span className="sweep-line h-1.5 w-full rounded-full bg-gradient-to-r from-[var(--brand-a)] to-[var(--brand-b)]" />
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
              <p className="text-sm font-medium">Brake Then Steer Logic</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-[var(--brand-b)]" />
                <span className="sweep-line h-1.5 w-full rounded-full bg-gradient-to-r from-[var(--brand-b)] to-[var(--brand-a)]" />
              </div>
            </div>
          </div>
        </div>
      </article>

      <article>
        <h4 className="font-display text-2xl font-semibold">
          Illustrative <span className="headline-gradient">videos</span>
        </h4>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
            <iframe
              className="h-64 w-full"
              src="https://www.youtube.com/embed/l3iR2x8h7ZQ"
              title="Defensive driving basics"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
            <iframe
              className="h-64 w-full"
              src="https://www.youtube.com/embed/w8iI9M9L5gQ"
              title="Road rule revision techniques"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </article>
    </section>
  );
}

function RoadSignList({ items }) {
  return (
    <div className="scroll-pretty flex gap-3 overflow-x-auto pb-3">
      {items.map((sign) => (
        <article
          key={sign.name}
          className="card-glass shine-hover interactive-card min-w-60 overflow-hidden rounded-xl"
        >
          <img
            src={sign.image}
            alt={sign.name}
            className="h-28 w-full object-cover"
          />
          <div className="p-3">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-a)]">
              <AppIcon name="sign" className="h-4 w-4" />
              {sign.name}
            </p>
            <p className="mt-2 text-xs text-soft">
              {sign.meaning || sign.detail}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

function RoadSignsSections() {
  return (
    <section className="mt-10 space-y-6">
      <h3 className="font-display text-2xl font-semibold">
        Road sign groups in{" "}
        <span className="headline-gradient">three separate rows</span>
      </h3>

      <article className="card-glass rounded-2xl p-5">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[var(--brand-b)]">
          <AppIcon name="shield" className="h-4 w-4" />
          Warning
        </p>
        <h4 className="mt-2 font-display text-xl font-semibold">
          Hazard anticipation signs
        </h4>
        <RoadSignList items={warningSigns} />
      </article>

      <article className="card-glass rounded-2xl p-5">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[var(--brand-a)]">
          <AppIcon name="law" className="h-4 w-4" />
          Regulatory
        </p>
        <h4 className="mt-2 font-display text-xl font-semibold">
          Mandatory driving compliance
        </h4>
        <div className="mt-4">
          <p className="text-sm font-semibold text-soft">
            Priority (scrollable subsection)
          </p>
          <RoadSignList items={regulatoryPrioritySigns} />
        </div>
        <div className="mt-2">
          <p className="text-sm font-semibold text-soft">
            Others (scrollable subsection)
          </p>
          <RoadSignList items={regulatoryOtherSigns} />
        </div>
      </article>

      <article className="card-glass rounded-2xl p-5">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[var(--brand-a)]">
          <AppIcon name="board" className="h-4 w-4" />
          Informatory
        </p>
        <h4 className="mt-2 font-display text-xl font-semibold">
          Guidance and facility signs
        </h4>
        <RoadSignList items={informatorySigns} />
      </article>
    </section>
  );
}

function ExplodedCarModel() {
  return (
    <section className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-8">
      <h3 className="font-display text-2xl font-semibold">
        3D exploded vehicle model with{" "}
        <span className="headline-gradient">labeled parts</span>
      </h3>
      <p className="mt-2 text-sm text-soft">
        Inspect each major part location before practical sessions. Labels help
        you map function-to-component faster during inspections.
      </p>

      <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border)] bg-[linear-gradient(160deg,#0f2126,#122e35)] p-3">
        <svg
          viewBox="0 0 980 420"
          className="w-full"
          role="img"
          aria-label="Exploded car model with labeled parts"
        >
          <defs>
            <linearGradient id="partA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#46d7dd" />
              <stop offset="100%" stopColor="#1d8d96" />
            </linearGradient>
            <linearGradient id="partB" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffad72" />
              <stop offset="100%" stopColor="var(--brand-b)" />
            </linearGradient>
          </defs>

          <g opacity="0.88">
            <rect
              x="170"
              y="250"
              width="640"
              height="68"
              rx="18"
              fill="url(#partA)"
            />
            <rect
              x="250"
              y="208"
              width="470"
              height="46"
              rx="14"
              fill="#2e9fa8"
            />
            <rect
              x="315"
              y="164"
              width="340"
              height="40"
              rx="12"
              fill="#3fb8bf"
            />
            <rect
              x="382"
              y="122"
              width="205"
              height="34"
              rx="10"
              fill="url(#partB)"
            />
          </g>

          <g fill="#f5fdfd" fontSize="13" fontFamily="Arial, sans-serif">
            <line x1="505" y1="140" x2="620" y2="88" stroke="#d9f5f6" />
            <text x="632" y="88">
              Engine Block
            </text>

            <line x1="340" y1="177" x2="210" y2="132" stroke="#d9f5f6" />
            <text x="84" y="132">
              Battery Unit
            </text>

            <line x1="620" y1="178" x2="760" y2="132" stroke="#d9f5f6" />
            <text x="768" y="132">
              Radiator
            </text>

            <line x1="450" y1="228" x2="360" y2="94" stroke="#d9f5f6" />
            <text x="246" y="88">
              Transmission
            </text>

            <line x1="575" y1="228" x2="662" y2="93" stroke="#d9f5f6" />
            <text x="668" y="89">
              Air Intake
            </text>

            <line x1="240" y1="285" x2="80" y2="286" stroke="#d9f5f6" />
            <text x="10" y="292">
              Front Suspension
            </text>

            <line x1="730" y1="285" x2="900" y2="286" stroke="#d9f5f6" />
            <text x="903" y="292">
              Rear Suspension
            </text>

            <line x1="450" y1="285" x2="365" y2="352" stroke="#d9f5f6" />
            <text x="240" y="364">
              Brake Lines
            </text>

            <line x1="540" y1="285" x2="620" y2="352" stroke="#d9f5f6" />
            <text x="626" y="364">
              Fuel Tank
            </text>

            <line x1="320" y1="318" x2="252" y2="385" stroke="#d9f5f6" />
            <text x="162" y="399">
              Exhaust Line
            </text>

            <line x1="670" y1="318" x2="746" y2="385" stroke="#d9f5f6" />
            <text x="748" y="399">
              Differential
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}

function VehiclePartsSections() {
  return (
    <section className="mt-10 space-y-8">
      <ExplodedCarModel />

      <article>
        <h3 className="font-display text-2xl font-semibold">
          Scrollable parts gallery
        </h3>
        <div className="scroll-pretty mt-4 flex gap-4 overflow-x-auto pb-4">
          {vehiclePartsGallery.map((part) => (
            <div
              key={part.part}
              className="shine-hover interactive-card card-glass min-w-72 overflow-hidden rounded-2xl"
            >
              <img
                src={part.image}
                alt={part.part}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <p className="font-display text-lg font-semibold">
                  {part.part}
                </p>
                <p className="mt-2 text-sm text-soft">{part.use}</p>
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

function VehicleLightsSections() {
  return (
    <section className="mt-10 space-y-8">
      <article>
        <h3 className="font-display text-2xl font-semibold">
          Interior and exterior lights
        </h3>
        <div className="scroll-pretty mt-4 flex gap-4 overflow-x-auto pb-4">
          {interiorExteriorLights.map((item) => (
            <div
              key={item.title}
              className="shine-hover interactive-card card-glass min-w-72 overflow-hidden rounded-2xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--brand-a)]">
                  <AppIcon name="light" className="h-4 w-4" />
                  {item.category}
                </p>
                <h4 className="mt-2 font-display text-lg font-semibold">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-soft">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </article>

      <article>
        <h3 className="font-display text-2xl font-semibold">
          Dashboard indicator lights
        </h3>
        <div className="scroll-pretty mt-4 flex gap-4 overflow-x-auto pb-4">
          {dashboardIndicators.map((item) => (
            <div
              key={item.name}
              className="shine-hover interactive-card card-glass min-w-72 overflow-hidden rounded-2xl"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-36 w-full object-cover"
              />
              <div className="p-4">
                <p className="inline-flex items-center gap-2 font-semibold text-[var(--brand-b)]">
                  <AppIcon name={item.icon} className="h-4 w-4" />
                  {item.name}
                </p>
                <p className="mt-2 text-sm text-soft">{item.meaning}</p>
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

function SafetySections() {
  return (
    <section className="stagger-grid mt-10 grid gap-4 lg:grid-cols-3">
      {safetySections.map((section) => (
        <article
          key={section.title}
          className="shine-hover interactive-card card-glass overflow-hidden rounded-2xl"
        >
          <img
            src={section.image}
            alt={section.title}
            className="h-44 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="font-display text-xl font-semibold">
              {section.title}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-soft">
              {section.points.map((point) => (
                <li
                  key={point}
                  className="rounded-lg bg-[var(--surface-2)] px-3 py-2"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}

function TrafficLawSections() {
  return (
    <section className="stagger-grid mt-10 grid gap-4">
      {lawSections.map((section) => (
        <article
          key={section.title}
          className="shine-hover interactive-card card-glass grid overflow-hidden rounded-2xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <img
            src={section.image}
            alt={section.title}
            className="h-52 w-full object-cover md:h-full"
          />
          <div className="p-5 md:p-6">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--brand-a)]">
              <AppIcon name="law" className="h-4 w-4" />
              Legal Focus
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold">
              {section.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-soft">
              {section.text}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}

function TopicCustomSections({ topicSlug }) {
  if (topicSlug === "theory-notes") {
    return <TheoryNotesSections />;
  }

  if (topicSlug === "road-signs") {
    return <RoadSignsSections />;
  }

  if (topicSlug === "vehicle-parts") {
    return <VehiclePartsSections />;
  }

  if (topicSlug === "vehicle-lights") {
    return <VehicleLightsSections />;
  }

  if (topicSlug === "road-safety") {
    return <SafetySections />;
  }

  if (topicSlug === "traffic-laws") {
    return <TrafficLawSections />;
  }

  return null;
}

export default async function StudyTopicPage({ params }) {
  const { topic: topicSlug } = await params;
  const topic = getStudyTopicBySlug(topicSlug);

  if (!topic) {
    notFound();
  }

  return (
    <SiteChrome>
      <StudyVisitTracker topicSlug={topicSlug} />
      <TopicHero topic={topic} />
      <IntroPanel topic={topic} />
      <TopicCustomSections topicSlug={topicSlug} />
    </SiteChrome>
  );
}
