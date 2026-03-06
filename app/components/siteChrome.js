import Link from "next/link";
import { AppIcon } from "./icons";
import NavActions from "./navActions";

const navItems = [
  { label: "Home", href: "/home", icon: "home" },
  { label: "Study Materials", href: "/studyMaterials", icon: "book" },
  { label: "Model Town Board", href: "/modelTownBoard", icon: "board" },
  { label: "Subscription", href: "/subscription", icon: "spark" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_92%,transparent)] backdrop-blur-xl">
      <div className="hero-grid-overlay pointer-events-none absolute inset-x-0 top-0 h-16 opacity-60" />
      <div className="mx-auto w-full max-w-6xl px-4 py-3 md:px-8">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/home"
            className="shine-hover glow-ring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-display text-base font-semibold tracking-tight transition duration-300 hover:scale-[1.03] hover:border-[color:color-mix(in_srgb,var(--brand-a)_45%,transparent)]"
          >
            <AppIcon name="spark" className="h-4 w-4 text-[var(--brand-b)]" />
            <span className="headline-gradient">GoDomain</span>
          </Link>
          <NavActions />
        </div>

        <nav className="stagger-grid mt-3 flex items-center gap-2 overflow-x-auto pb-1 text-sm font-medium md:mt-0 md:justify-center md:overflow-visible md:pb-0">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shine-hover inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--foreground)] transition duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[color:color-mix(in_srgb,var(--brand-a)_45%,transparent)] hover:text-[var(--brand-a)]"
            >
              <AppIcon name={item.icon} className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] backdrop-blur-xl">
      <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-45" />
      <div className="orb-float pointer-events-none absolute -left-28 -top-24 h-64 w-64 rounded-full bg-[var(--brand-a-soft)] blur-3xl" />
      <div className="orb-float pointer-events-none absolute -bottom-28 -right-20 h-64 w-64 rounded-full bg-[var(--brand-b-soft)] blur-3xl" />
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 md:grid-cols-3 md:px-8">
        <div>
          <h3 className="inline-flex items-center gap-2 font-display text-lg font-semibold">
            <AppIcon name="spark" className="h-5 w-5 text-[var(--brand-b)]" />
            GoDomain
          </h3>
          <p className="mt-3 text-sm text-[var(--muted)]">
            A modern driving academy platform for practical classes, theory
            prep, and town-board simulation.
          </p>
        </div>
        <div>
          <h4 className="inline-flex items-center gap-2 font-display text-base font-semibold">
            <AppIcon name="board" className="h-4 w-4 text-[var(--brand-a)]" />
            Explore
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            <li>
              <Link
                href="/home#classes"
                className="inline-flex items-center gap-2 transition duration-300 hover:translate-x-0.5 hover:text-[var(--brand-a)]"
              >
                <AppIcon name="car" className="h-4 w-4" />
                Driving Classes
              </Link>
            </li>
            <li>
              <Link
                href="/studyMaterials"
                className="inline-flex items-center gap-2 transition duration-300 hover:translate-x-0.5 hover:text-[var(--brand-a)]"
              >
                <AppIcon name="book" className="h-4 w-4" />
                Study Materials
              </Link>
            </li>
            <li>
              <Link
                href="/modelTownBoard"
                className="inline-flex items-center gap-2 transition duration-300 hover:translate-x-0.5 hover:text-[var(--brand-a)]"
              >
                <AppIcon name="board" className="h-4 w-4" />
                Model Town Board
              </Link>
            </li>
            <li>
              <Link
                href="/subscription"
                className="inline-flex items-center gap-2 transition duration-300 hover:translate-x-0.5 hover:text-[var(--brand-a)]"
              >
                <AppIcon name="spark" className="h-4 w-4" />
                Subscription
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="inline-flex items-center gap-2 font-display text-base font-semibold">
            <AppIcon
              name="settings"
              className="h-4 w-4 text-[var(--brand-a)]"
            />
            Contact
          </h4>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-[var(--muted)]">
            <AppIcon name="mail" className="h-4 w-4" />
            support@godomain.edu
          </p>
          <p className="mt-1 inline-flex items-center gap-2 text-sm text-[var(--muted)]">
            <AppIcon name="phone" className="h-4 w-4" />
            +1 (555) 010-2234
          </p>
        </div>
      </div>
      <div className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--muted)]">
        (c) {new Date().getFullYear()} GoDomain Learning Systems
      </div>
    </footer>
  );
}

export default function SiteChrome({ children }) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="orb-float pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-[var(--brand-a-soft)] blur-3xl" />
      <div className="orb-float pointer-events-none absolute -right-24 top-[28rem] h-80 w-80 rounded-full bg-[var(--brand-b-soft)] blur-3xl" />
      <Navbar />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-10 md:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
