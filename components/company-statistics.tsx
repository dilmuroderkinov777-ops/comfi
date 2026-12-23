"use client";
import { useTranslations } from "@/components/locale-provider";

import { useEffect, useRef, useState } from "react";
import type { Statistic } from "@/features/company/statistics";

export function CompanyStatistics({ statistics }: { statistics: Statistic[] }) {
  const t = useTranslations();
  const grid = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState(() =>
    statistics.map((s) => Number(s.value)),
  );
  useEffect(() => {
    if (!grid.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 1500);
          setCounts(
            statistics.map((s) =>
              Math.round(Number(s.value) * (1 - Math.pow(1 - progress, 3))),
            ),
          );
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.15 },
    );
    observer.observe(grid.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [statistics]);
  return (
    <div
      id="sg"
      ref={grid}
      className={`sg statistics-grid${statistics.length === 5 ? " statistics-grid-five" : ""}`}
    >
      {statistics.map((stat, i) => (
        <div
          key={`${stat.label}-${i}`}
          className={`sc${stat.highlight ? " hl" : ""}`}
        >
          <i className="ms" aria-hidden="true">
            {stat.icon}
          </i>
          <b
            aria-label={`${Number(stat.value).toLocaleString("ru-RU")} ${stat.unit.trim()}`}
          >
            <span className="statistic-number" aria-hidden="true">
              {(counts[i] ?? Number(stat.value))
                .toLocaleString("ru-RU")
                .replace(/\s/g, " ")}
            </span>
            <span aria-hidden="true">{t(stat.unit)}</span>
          </b>
          <h3>{t(stat.label)}</h3>
          <p>{t(stat.description)}</p>
        </div>
      ))}
    </div>
  );
}
