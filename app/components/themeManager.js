"use client";

import { useEffect } from "react";

const storageKey = "goDomainTheme";

export default function ThemeManager() {
  useEffect(() => {
    const savedTheme = window.localStorage.getItem(storageKey);
    const preferredTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    document.documentElement.dataset.theme = preferredTheme;
  }, []);

  return null;
}
