"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const initialForm = {
  fullName: "",
  email: "",
  password: "",
};

export default function LoginPanel() {
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(initialForm);

  const onFieldChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();

    const payload = {
      name: form.fullName || form.email.split("@")[0],
      email: form.email,
      loggedInAt: new Date().toISOString(),
      mode,
    };

    localStorage.setItem("goDomainUser", JSON.stringify(payload));
    router.push("/home");
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--background)] px-5 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(10,95,100,0.25),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(244,114,38,0.22),transparent_35%)]" />
      <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-60" />
      <div className="orb-float absolute -right-20 top-12 h-72 w-72 rounded-full bg-[var(--brand-a-soft)] blur-3xl" />
      <div className="orb-float absolute -left-20 bottom-4 h-72 w-72 rounded-full bg-[var(--brand-b-soft)] blur-3xl" />

      <div className="glow-ring relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_20px_80px_-30px_rgba(15,23,20,0.3)] backdrop-blur-sm">
        <div className="grid md:grid-cols-2">
          <article className="hidden bg-[#0e1e26] p-10 text-white md:block">
            <p className="inline-block rounded-full border border-white/25 px-3 py-1 text-xs uppercase tracking-[0.25em] text-white/80">
              GoDomain EdTech
            </p>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight">
              <span className="bg-[linear-gradient(120deg,#7cf4f9,#ffb788)] bg-clip-text text-transparent">
                Learn faster.
              </span>
              <br />
              Drive smarter.
            </h1>
            <p className="mt-4 text-sm text-white/80">
              Skill-based driving classes, digital town-board simulation, and
              exam-focused study materials in one platform.
            </p>
            <div className="stagger-grid mt-8 grid gap-3 text-sm">
              <div className="shine-hover rounded-2xl border border-white/15 bg-white/5 p-4">
                250+ question mock bank
              </div>
              <div className="shine-hover rounded-2xl border border-white/15 bg-white/5 p-4">
                Real-world lane and junction simulation
              </div>
              <div className="shine-hover rounded-2xl border border-white/15 bg-white/5 p-4">
                Pathways for A1A2A3, B1B2, C1C2, D1D2
              </div>
            </div>
          </article>

          <article className="p-8 md:p-10">
            <div className="mb-7 flex rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-1 text-sm">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`w-1/2 rounded-full px-4 py-2 font-medium transition ${
                  mode === "login"
                    ? "bg-[var(--brand-a)] text-white"
                    : "text-[var(--muted)]"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`w-1/2 rounded-full px-4 py-2 font-medium transition ${
                  mode === "signup"
                    ? "bg-[var(--brand-a)] text-white"
                    : "text-[var(--muted)]"
                }`}
              >
                Sign Up
              </button>
            </div>

            <h2 className="font-display text-3xl font-semibold tracking-tight">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {mode === "login"
                ? "Access your dashboard and continue your learning path."
                : "Start your driving education journey with modern tools."}
            </p>

            <form className="mt-8 space-y-4" onSubmit={onSubmit}>
              {mode === "signup"
                ? <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">
                      Full Name
                    </span>
                    <input
                      name="fullName"
                      value={form.fullName}
                      onChange={onFieldChange}
                      required
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 outline-none transition focus:border-[var(--brand-a)] focus:ring-2 focus:ring-[var(--brand-a-soft)]"
                      placeholder="Jane Doe"
                    />
                  </label>
                : null}

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onFieldChange}
                  required
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 outline-none transition focus:border-[var(--brand-a)] focus:ring-2 focus:ring-[var(--brand-a-soft)]"
                  placeholder="you@example.com"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">
                  Password
                </span>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={onFieldChange}
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 outline-none transition focus:border-[var(--brand-a)] focus:ring-2 focus:ring-[var(--brand-a-soft)]"
                  placeholder="Minimum 6 characters"
                />
              </label>

              <button
                type="submit"
                className="accent-button shine-hover mt-2 w-full rounded-xl px-4 py-3 text-sm font-semibold transition duration-300 hover:scale-[1.04]"
              >
                {mode === "login" ? "Login to Dashboard" : "Create Account"}
              </button>
            </form>
          </article>
        </div>
      </div>
    </section>
  );
}
