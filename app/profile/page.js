"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AppIcon } from "../components/icons";
import SiteChrome from "../components/siteChrome";

const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "India",
  "Germany",
  "France",
  "Brazil",
  "Kenya",
  "South Africa",
];

const fallbackProfile = {
  fullName: "Guest Learner",
  phone: "",
  country: "United States",
  age: "",
  email: "Not provided",
  username: "guest_user",
  avatar:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
};

function getDateKey(dateIso) {
  return new Date(dateIso).toISOString().slice(0, 10);
}

function getLast30Days() {
  return Array.from({ length: 30 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - index));
    return date.toISOString().slice(0, 10);
  });
}

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState(fallbackProfile);
  const [stats, setStats] = useState({ quizAttempts: [], studyVisits: [] });
  const [receiveUpdates, setReceiveUpdates] = useState(true);
  const [rememberSession, setRememberSession] = useState(true);
  const [saveState, setSaveState] = useState("idle");

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const rawUser = window.localStorage.getItem("goDomainUser");
    const rawProfile = window.localStorage.getItem("goDomainProfile");
    const rawStats = window.localStorage.getItem("goDomainStats");

    const initial = { ...fallbackProfile };

    try {
      if (rawUser) {
        const user = JSON.parse(rawUser);
        if (user?.name) {
          initial.fullName = user.name;
          initial.username = user.name
            .trim()
            .toLowerCase()
            .replace(/\s+/g, "_");
        }
        if (user?.email) {
          initial.email = user.email;
        }
      }
    } catch {
      // Ignore malformed local storage payloads.
    }

    try {
      if (rawProfile) {
        const storedProfile = JSON.parse(rawProfile);
        Object.assign(initial, storedProfile);
      }
    } catch {
      // Ignore malformed local storage payloads.
    }

    setProfile(initial);

    try {
      if (rawStats) {
        const parsedStats = JSON.parse(rawStats);
        setStats({
          quizAttempts: Array.isArray(parsedStats.quizAttempts)
            ? parsedStats.quizAttempts
            : [],
          studyVisits: Array.isArray(parsedStats.studyVisits)
            ? parsedStats.studyVisits
            : [],
        });
      }
    } catch {
      // Ignore malformed local storage payloads.
    }
  }, []);

  const todayKey = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const quizSummary = useMemo(() => {
    const attempts = stats.quizAttempts || [];
    const totalTaken = attempts.length;
    const totalQuestions = attempts.reduce(
      (sum, attempt) => sum + (attempt.total || 0),
      0,
    );
    const totalCorrect = attempts.reduce(
      (sum, attempt) => sum + (attempt.score || 0),
      0,
    );
    const averageAccuracy = totalQuestions
      ? Math.round((totalCorrect / totalQuestions) * 100)
      : 0;

    return { totalTaken, totalQuestions, totalCorrect, averageAccuracy };
  }, [stats.quizAttempts]);

  const studySummary = useMemo(() => {
    const visits = stats.studyVisits || [];
    const studiedToday = visits.filter(
      (visit) => getDateKey(visit.date) === todayKey,
    ).length;
    const uniqueTopicsToday = new Set(
      visits
        .filter((visit) => getDateKey(visit.date) === todayKey)
        .map((visit) => visit.topic),
    ).size;

    return {
      totalSessions: visits.length,
      studiedToday,
      uniqueTopicsToday,
    };
  }, [stats.studyVisits, todayKey]);

  const timelineData = useMemo(() => {
    const dateBuckets = {};
    const attempts = stats.quizAttempts || [];
    const visits = stats.studyVisits || [];

    attempts.forEach((item) => {
      const key = getDateKey(item.date);
      dateBuckets[key] = (dateBuckets[key] || 0) + 1;
    });

    visits.forEach((item) => {
      const key = getDateKey(item.date);
      dateBuckets[key] = (dateBuckets[key] || 0) + 1;
    });

    const last30 = getLast30Days().map((day) => ({
      day,
      value: dateBuckets[day] || 0,
    }));

    const max = Math.max(...last30.map((item) => item.value), 1);

    return {
      max,
      data: last30,
    };
  }, [stats.quizAttempts, stats.studyVisits]);

  const onFieldChange = (event) => {
    const { name, value } = event.target;
    setProfile((previous) => ({ ...previous, [name]: value }));
  };

  const onAvatarFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setProfile((previous) => ({
        ...previous,
        avatar: String(reader.result || previous.avatar),
      }));
    };
    reader.readAsDataURL(file);
  };

  const onSaveProfile = () => {
    if (typeof window === "undefined") {
      return;
    }

    setSaveState("saving");

    try {
      window.localStorage.setItem("goDomainProfile", JSON.stringify(profile));

      const rawUser = window.localStorage.getItem("goDomainUser");
      const user = rawUser ? JSON.parse(rawUser) : {};
      window.localStorage.setItem(
        "goDomainUser",
        JSON.stringify({
          ...user,
          name: profile.fullName,
          email: profile.email,
        }),
      );

      setSaveState("saved");
      window.setTimeout(() => setSaveState("idle"), 1400);
    } catch {
      setSaveState("error");
      window.setTimeout(() => setSaveState("idle"), 1800);
    }
  };

  const onLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("goDomainUser");
    }
    router.push("/");
  };

  return (
    <SiteChrome>
      <section className="reveal-up section-shell mt-8 rounded-3xl p-6 md:p-10">
        <p className="accent-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs uppercase tracking-[0.24em]">
          <AppIcon name="user" className="h-4 w-4" />
          User Profile
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <img
            src={profile.avatar}
            alt={profile.fullName}
            className="h-16 w-16 rounded-full border border-[var(--border)] object-cover"
          />
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              <span className="headline-gradient">{profile.fullName}</span>
            </h1>
            <p className="mt-1 text-sm text-soft">@{profile.username}</p>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 xl:grid-cols-3">
        <article className="shine-hover interactive-card card-glass rounded-2xl p-5 xl:col-span-2">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <AppIcon name="chart" className="h-5 w-5 text-[var(--brand-a)]" />
            User Timeline (Last 1 Month)
          </h2>
          <p className="mt-2 text-sm text-soft">
            Combined activity from quizzes and study visits.
          </p>
          <div className="mt-4 flex items-end gap-1.5">
            {timelineData.data.map((item) => (
              <div
                key={item.day}
                className="group flex w-full flex-col items-center gap-1"
              >
                <span
                  className="w-full rounded-t-md bg-gradient-to-t from-[var(--brand-a)] to-[var(--brand-b)] transition group-hover:opacity-85"
                  style={{
                    height: `${Math.max(10, (item.value / timelineData.max) * 86)}px`,
                  }}
                />
              </div>
            ))}
          </div>
        </article>

        <article className="shine-hover interactive-card card-glass rounded-2xl p-5">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <AppIcon
              name="settings"
              className="h-5 w-5 text-[var(--brand-a)]"
            />
            Settings
          </h2>
          <div className="mt-4 space-y-3 text-sm">
            <label className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
              <span>Receive learning updates</span>
              <input
                type="checkbox"
                checked={receiveUpdates}
                onChange={(event) => setReceiveUpdates(event.target.checked)}
                className="h-4 w-4 accent-[var(--brand-a)]"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
              <span>Remember my session</span>
              <input
                type="checkbox"
                checked={rememberSession}
                onChange={(event) => setRememberSession(event.target.checked)}
                className="h-4 w-4 accent-[var(--brand-a)]"
              />
            </label>
            <button
              type="button"
              onClick={onLogout}
              className="state-warning mt-1 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition hover:scale-[1.04]"
            >
              <AppIcon name="logout" className="h-4 w-4" />
              Logout
            </button>
          </div>
        </article>
      </section>

      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        <article className="shine-hover interactive-card card-glass rounded-2xl p-5">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <AppIcon
              name="check"
              className="h-5 w-5 text-[var(--success-text)]"
            />
            Quiz Progress Tracker
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
              <p className="text-xs uppercase tracking-[0.18em] text-soft">
                Quizzes Taken
              </p>
              <p className="mt-1 font-display text-3xl font-semibold">
                {quizSummary.totalTaken}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
              <p className="text-xs uppercase tracking-[0.18em] text-soft">
                Average Accuracy
              </p>
              <p className="mt-1 font-display text-3xl font-semibold text-[var(--success-text)]">
                {quizSummary.averageAccuracy}%
              </p>
            </div>
          </div>
        </article>

        <article className="shine-hover interactive-card card-glass rounded-2xl p-5">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
            <AppIcon name="book" className="h-5 w-5 text-[var(--brand-a)]" />
            Study Progress Tracker
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
              <p className="text-xs uppercase tracking-[0.18em] text-soft">
                Studied Today
              </p>
              <p className="mt-1 font-display text-3xl font-semibold">
                {studySummary.studiedToday}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
              <p className="text-xs uppercase tracking-[0.18em] text-soft">
                Topics Today
              </p>
              <p className="mt-1 font-display text-3xl font-semibold text-[var(--brand-a)]">
                {studySummary.uniqueTopicsToday}
              </p>
            </div>
          </div>
        </article>
      </section>

      <section className="section-shell mt-8 rounded-3xl p-6 md:p-8">
        <h2 className="inline-flex items-center gap-2 font-display text-3xl font-semibold">
          <AppIcon name="settings" className="h-5 w-5 text-[var(--brand-a)]" />
          Edit Profile
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1 block font-medium">Full Name</span>
            <input
              name="fullName"
              value={profile.fullName}
              onChange={onFieldChange}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 outline-none focus:border-[var(--brand-a)]"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">Username</span>
            <input
              name="username"
              value={profile.username}
              onChange={onFieldChange}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 outline-none focus:border-[var(--brand-a)]"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">Email</span>
            <input
              name="email"
              type="email"
              value={profile.email}
              onChange={onFieldChange}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 outline-none focus:border-[var(--brand-a)]"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">Phone (optional)</span>
            <input
              name="phone"
              value={profile.phone}
              onChange={onFieldChange}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 outline-none focus:border-[var(--brand-a)]"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">Country</span>
            <select
              name="country"
              value={profile.country}
              onChange={onFieldChange}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 outline-none focus:border-[var(--brand-a)]"
            >
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">Age</span>
            <input
              name="age"
              type="number"
              min={0}
              value={profile.age}
              onChange={onFieldChange}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 outline-none focus:border-[var(--brand-a)]"
            />
          </label>
          <label className="text-sm md:col-span-2">
            <span className="mb-1 block font-medium">Profile Picture URL</span>
            <input
              name="avatar"
              value={profile.avatar}
              onChange={onFieldChange}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 outline-none focus:border-[var(--brand-a)]"
            />
          </label>
          <label className="text-sm md:col-span-2">
            <span className="mb-1 block font-medium">
              Upload Profile Picture
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={onAvatarFileChange}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <img
            src={profile.avatar}
            alt="Profile preview"
            className="h-14 w-14 rounded-full border border-[var(--border)] object-cover"
          />
          <button
            type="button"
            onClick={onSaveProfile}
            className="accent-button rounded-full px-5 py-2.5 text-sm font-semibold transition hover:scale-[1.04]"
          >
            Save Profile
          </button>
          {saveState === "saved"
            ? <span className="text-sm font-medium text-[var(--success-text)]">
                Saved
              </span>
            : null}
          {saveState === "error"
            ? <span className="text-sm font-medium text-[var(--danger-text)]">
                Save failed
              </span>
            : null}
        </div>
      </section>
    </SiteChrome>
  );
}
