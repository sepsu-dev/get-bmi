"use client";

import { cn } from "@/utils";
import { uiText } from "@/lib/constants";
import type { Gender, Lang } from "@/types/bmi";

interface GenderSelectorProps {
  gender: Gender;
  onChange: (gender: Gender) => void;
  lang: Lang;
}

export function GenderSelector({ gender, onChange, lang }: GenderSelectorProps) {
  const t = uiText[lang];

  return (
    <div
      className="flex gap-1 rounded-2xl border border-border bg-muted/60 p-1.5"
      role="radiogroup"
      aria-label={lang === "en" ? "Gender" : "Jenis kelamin"}
    >
      <button
        type="button"
        role="radio"
        aria-checked={gender === "male"}
        onClick={() => onChange("male")}
        className={cn(
          "flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
          gender === "male"
            ? "bg-card text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="10" cy="10" r="5" />
          <path d="M20 4 14 10" />
          <path d="M20 4h-4m4 0v4" />
        </svg>
        {t.male}
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={gender === "female"}
        onClick={() => onChange("female")}
        className={cn(
          "flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
          gender === "female"
            ? "bg-card text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="5" />
          <path d="M12 16v5m-3-3h6" />
        </svg>
        {t.female}
      </button>
    </div>
  );
}
