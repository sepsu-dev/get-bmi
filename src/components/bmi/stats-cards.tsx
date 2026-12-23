"use client";

import { uiText } from "@/lib/constants";
import type { BmiStats, Lang } from "@/types/bmi";

interface StatsCardsProps {
  stats: BmiStats;
  lang: Lang;
}

export function StatsCards({ stats, lang }: StatsCardsProps) {
  const t = uiText[lang];
  const deltaWord = stats.weightDelta
    ? stats.weightDelta.text === "gain"
      ? t.gain
      : t.loss
    : null;

  const items = [
    {
      label: t.ideal,
      value: `${stats.idealMin}–${stats.idealMax}`,
      unit: "kg",
      color: "var(--muted-foreground)",
    },
    {
      label: "BMR",
      value: stats.bmr,
      unit: t.perDay,
      color: "var(--foreground)",
    },
    {
      label: deltaWord ? `${t.must} ${deltaWord}` : t.status,
      value: stats.weightDelta ? `${stats.weightDelta.kg}` : "✓",
      unit: deltaWord ?? t.ideal.toLowerCase(),
      color: stats.weightDelta?.color || "#10B981",
    },
  ];

  return (
    <div className="grid w-full grid-cols-3 gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-border bg-background p-3 text-center transition-colors hover:border-foreground/30"
        >
          <p className="mb-1 text-[10px] font-bold tracking-wide text-muted-foreground uppercase">
            {item.label}
          </p>
          <p
            className="text-lg font-black tabular-nums"
            style={{ color: item.color }}
          >
            {item.value}
          </p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">{item.unit}</p>
        </div>
      ))}
    </div>
  );
}