"use client";

import { bmiCategories, uiText } from "@/lib/constants";
import { cn } from "@/utils";
import type { BMIAnalysis, Lang } from "@/types/bmi";

interface CategoryBarProps {
  analysis: BMIAnalysis;
  lang: Lang;
}

export function CategoryBar({ analysis, lang }: CategoryBarProps) {
  const t = uiText[lang];

  return (
    <div className="w-full">
      <div className="flex h-2.5 overflow-hidden rounded-full" role="img" aria-label={`${t.activeCategory}: ${lang === "en" ? analysis.labelEn : analysis.label}`}>
        {bmiCategories.map((cat) => {
          const isActive = analysis.label === cat.label;
          return (
            <div
              key={cat.label}
              className={cn(
                "transition-all duration-500 motion-reduce:transition-none",
                isActive ? "flex-[3]" : "flex-1",
              )}
              style={{
                backgroundColor: isActive ? cat.color : `${cat.color}33`,
              }}
              title={`${lang === "en" ? cat.labelEn : cat.label} (${cat.min}-${cat.max})`}
            />
          );
        })}
      </div>
      <div className="mt-2.5 flex justify-between gap-1">
        {bmiCategories.map((cat) => (
          <span
            key={cat.label}
            className={cn(
              "text-center text-[10px] font-bold tracking-wide uppercase transition-colors duration-300",
              analysis.label === cat.label
                ? "text-foreground"
                : "text-muted-foreground",
            )}
          >
            {lang === "en" ? cat.labelEn : cat.label}
            <span className="block text-[9px] font-semibold normal-case opacity-80 tabular-nums">
              {cat.min === 0 ? `< ${cat.max}` : cat.max >= 100 ? `≥ ${cat.min}` : `${cat.min}–${cat.max}`}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}