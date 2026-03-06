"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AppIcon } from "./icons";

const themeStorageKey = "goDomainTheme";
const userStorageKey = "goDomainUser";

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
};

const getPreferredTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  const savedTheme = window.localStorage.getItem(themeStorageKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export default function NavActions() {
  const [theme, setTheme] = useState("light");
  const [profileName, setProfileName] = useState("Profile");

  useEffect(() => {
    const activeTheme = getPreferredTheme();
    setTheme(activeTheme);
    applyTheme(activeTheme);

    const storedUser = window.localStorage.getItem(userStorageKey);
    if (!storedUser) {
      return;
    }

    try {
      const user = JSON.parse(storedUser);
      if (user?.name) {
        setProfileName(user.name);
      }
    } catch {
      // Ignore malformed local storage payloads.
    }
  }, []);

  const initial = useMemo(
    () => profileName.trim().charAt(0).toUpperCase() || "P",
    [profileName],
  );

  const onToggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyTheme(nextTheme);
    window.localStorage.setItem(themeStorageKey, nextTheme);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onToggleTheme}
        className="shine-hover group inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--foreground)] transition duration-300 hover:scale-[1.05] hover:border-[color:color-mix(in_srgb,var(--brand-a)_45%,transparent)] hover:bg-[var(--surface-2)]"
        aria-label={`Activate ${theme === "dark" ? "light" : "dark"} mode`}
      >
        <AppIcon
          name={theme === "dark" ? "sun" : "moon"}
          className="h-4 w-4 text-[var(--brand-a)] transition duration-500 group-hover:rotate-12"
        />
        <span className="hidden sm:inline">
          {theme === "dark" ? "Light" : "Dark"}
        </span>
      </button>

      <Link
        href="/profile"
        className="shine-hover glow-ring group inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 pr-3 text-sm font-medium text-[var(--foreground)] transition duration-300 hover:scale-[1.05] hover:border-[color:color-mix(in_srgb,var(--brand-a)_45%,transparent)] hover:bg-[var(--surface-2)]"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-a-soft)] text-xs font-semibold text-[var(--brand-a)]">
          {initial}
        </span>
        <span className="hidden max-w-24 truncate sm:inline">
          {profileName}
        </span>
        <AppIcon
          name="user"
          className="h-4 w-4 text-[var(--muted)] transition group-hover:text-[var(--brand-a)]"
        />
      </Link>
    </div>
  );
}
