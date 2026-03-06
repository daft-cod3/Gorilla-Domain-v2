"use client";

import { useEffect } from "react";

export default function StudyVisitTracker({ topicSlug }) {
  useEffect(() => {
    if (typeof window === "undefined" || !topicSlug) {
      return;
    }

    try {
      const raw = window.localStorage.getItem("goDomainStats");
      const stats = raw ? JSON.parse(raw) : {};
      const studyVisits = Array.isArray(stats.studyVisits)
        ? stats.studyVisits
        : [];

      studyVisits.push({
        id: `study-${topicSlug}-${Date.now()}`,
        topic: topicSlug,
        date: new Date().toISOString(),
      });

      stats.studyVisits = studyVisits.slice(-800);
      window.localStorage.setItem("goDomainStats", JSON.stringify(stats));
    } catch {
      // Ignore malformed local storage payloads.
    }
  }, [topicSlug]);

  return null;
}
