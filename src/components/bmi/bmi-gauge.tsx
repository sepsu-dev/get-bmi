"use client";

import { useMemo } from "react";
import { bmiCategories } from "@/lib/constants";
import type { BMIAnalysis, Lang } from "@/types/bmi";

interface BmiGaugeProps {
  analysis: BMIAnalysis;
  bmiPercent: number;
  lang: Lang;
}

export function BmiGauge({ analysis, bmiPercent, lang }: BmiGaugeProps) {
  const gaugeParams = useMemo(() => {
    const deg = (bmiPercent / 100) * 270;
    const endAngle = (-135 + deg) * (Math.PI / 180);
    const r = 90;
    const cx = 112;
    const cy = 112;
    const ex = cx + r * Math.cos(endAngle);
    const ey = cy + r * Math.sin(endAngle);
    const dashLen = 565.5;
    const dashOff = dashLen - (bmiPercent / 100) * dashLen;
    return { ex, ey, dashLen, dashOff };
  }, [bmiPercent]);

  return (
    <div className="relative flex items-center justify-center">
      <svg
        className="w-56 h-56 -rotate-[135deg] drop-shadow-xl"
        viewBox="0 0 224 224"
      >
        {/* Track background */}
        <circle
          cx="112"
          cy="112"
          r="90"
          fill="none"
          stroke="var(--border)"
          strokeWidth="10"
        />

        {/* Color segments on track */}
        {bmiCategories.map((cat, i) => {
          const seg = {
            color: cat.color,
            start: cat.min / 40,
            end: Math.min(cat.max, 40) / 40,
          };
          const segLen = (seg.end - seg.start) * gaugeParams.dashLen;
          const segOff = gaugeParams.dashLen - seg.end * gaugeParams.dashLen;
          return (
            <circle
              key={i}
              cx="112"
              cy="112"
              r="90"
              fill="none"
              stroke={seg.color}
              strokeWidth="4"
              strokeDasharray={`${segLen} ${gaugeParams.dashLen - segLen}`}
              strokeDashoffset={segOff}
              opacity={0.3}
            />
          );
        })}

        {/* Active fill */}
        <circle
          cx="112"
          cy="112"
          r="90"
          fill="none"
          stroke={analysis.color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={gaugeParams.dashLen}
          strokeDashoffset={gaugeParams.dashOff}
          className="transition-all duration-700 ease-out motion-reduce:transition-none"
        />

        {/* Glowing dot at end */}
        <circle
          cx={gaugeParams.ex}
          cy={gaugeParams.ey}
          r="7"
          fill="white"
          stroke={analysis.color}
          strokeWidth="3"
          className="transition-all duration-700 ease-out motion-reduce:transition-none"
        />
      </svg>

      {/* Center content */}
      <div className="absolute flex flex-col items-center text-center">
        <span
          className="text-[4rem] font-black tracking-tighter leading-none transition-all duration-500"
          style={{ color: analysis.color }}
        >
          {analysis.value.toFixed(1)}
        </span>
        <span className="mt-1 text-[11px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
          BMI
        </span>
        <div
          className="mt-3 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide text-white shadow-lg transition-all duration-500"
          style={{
            backgroundColor: analysis.color,
            boxShadow: `0 8px 24px ${analysis.color}66`,
          }}
        >
          {lang === "en" ? analysis.labelEn : analysis.label}
        </div>
      </div>
    </div>
  );
}