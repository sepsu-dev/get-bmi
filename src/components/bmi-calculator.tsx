"use client";

import { useState, useMemo } from "react";
import { bmiCategories, uiText } from "@/lib/constants";
import { BmiGauge } from "@/components/bmi/bmi-gauge";
import { CategoryBar } from "@/components/bmi/category-bar";
import { GenderSelector } from "@/components/bmi/gender-selector";
import { InputSlider } from "@/components/bmi/input-slider";
import { StatsCards } from "@/components/bmi/stats-cards";
import type { BMIAnalysis, BmiStats, Gender, Lang } from "@/types/bmi";

export function BMICalculator() {
  const [lang, setLang] = useState<Lang>("id");
  const [gender, setGender] = useState<Gender>("male");
  const [height, setHeight] = useState<number>(172);
  const [weight, setWeight] = useState<number>(68);

  const t = uiText[lang];

  const { analysis, stats } = useMemo(() => {
    const hMeter = height / 100;
    const bmi = hMeter > 0 ? weight / (hMeter * hMeter) : 0;
    const roundedBmi = Number(bmi.toFixed(1));

    const matched =
      bmiCategories.find((c) => roundedBmi >= c.min && roundedBmi < c.max) ||
      bmiCategories[bmiCategories.length - 1];

    const minIdealKg = 18.5 * hMeter * hMeter;
    const maxIdealKg = 24.9 * hMeter * hMeter;

    const bmrValue =
      gender === "male"
        ? 10 * weight + 6.25 * height - 5 * 30 + 5
        : 10 * weight + 6.25 * height - 5 * 30 - 161;

    let weightDelta: BmiStats["weightDelta"] = null;
    if (weight < minIdealKg) {
      weightDelta = {
        text: "gain",
        kg: Number((minIdealKg - weight).toFixed(1)),
        color: matched.color,
      };
    } else if (weight > maxIdealKg) {
      weightDelta = {
        text: "loss",
        kg: Number((weight - maxIdealKg).toFixed(1)),
        color: matched.color,
      };
    }

    const analysis: BMIAnalysis = {
      value: roundedBmi,
      label: matched.label,
      labelEn: matched.labelEn,
      color: matched.color,
    };

    const stats: BmiStats = {
      idealMin: minIdealKg.toFixed(1),
      idealMax: maxIdealKg.toFixed(1),
      bmiPercent: Math.min(100, Math.max(0, (roundedBmi / 40) * 100)),
      bmr: Math.round(bmrValue).toLocaleString("id-ID"),
      weightDelta,
    };

    return { analysis, stats };
  }, [height, weight, gender]);

  return (
    <div className="w-full select-none">
      <div className="mb-4 flex justify-end" role="group" aria-label="Language">
        <div className="flex gap-1 rounded-full border border-border bg-card p-1">
          <button
            type="button"
            onClick={() => setLang("id")}
            aria-pressed={lang === "id"}
            className={
              lang === "id"
                ? "rounded-full bg-foreground px-3 py-1 text-[11px] font-bold text-background"
                : "rounded-full px-3 py-1 text-[11px] font-bold text-muted-foreground hover:text-foreground"
            }
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
            className={
              lang === "en"
                ? "rounded-full bg-foreground px-3 py-1 text-[11px] font-bold text-background"
                : "rounded-full px-3 py-1 text-[11px] font-bold text-muted-foreground hover:text-foreground"
            }
          >
            EN
          </button>
        </div>
      </div>

      <div key={lang} className="lang-anim grid gap-6 md:gap-8 lg:grid-cols-2">
        {/* Form */}
        <section className="order-1" aria-label={lang === "en" ? "Body data" : "Data tubuh"}>
          <div className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div>
              <span className="mb-3 block text-xs font-semibold text-muted-foreground">
                {lang === "en" ? "Gender" : "Jenis kelamin"}
              </span>
              <GenderSelector gender={gender} onChange={setGender} lang={lang} />
            </div>

            <InputSlider
              label={t.height}
              unit="cm"
              min={120}
              max={220}
              value={height}
              onChange={setHeight}
              accentColor="#171717"
            />

            <InputSlider
              label={t.weight}
              unit="kg"
              min={35}
              max={160}
              value={weight}
              onChange={setWeight}
              accentColor="#171717"
            />

            <div className="flex items-center justify-between border-t border-border pt-4 text-[11px] text-muted-foreground">
              <span>{t.ideal} (BMI 18,5–24,9)</span>
              <span className="font-semibold text-foreground tabular-nums">
                {stats.idealMin} – {stats.idealMax} kg
              </span>
            </div>
          </div>
        </section>

        {/* Result */}
        <section className="order-2" aria-label={lang === "en" ? "BMI result" : "Hasil BMI"}>
          <div className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="relative flex flex-col items-center">
              <BmiGauge analysis={analysis} bmiPercent={stats.bmiPercent} lang={lang} />
            </div>

            <p
              className="text-center text-sm text-muted-foreground"
              aria-live="polite"
            >
              {gender === "female" ? t.female : t.male} · {height} cm ·{" "}
              {weight} kg
            </p>

            <CategoryBar analysis={analysis} lang={lang} />

            <StatsCards stats={stats} lang={lang} />

          </div>
        </section>
      </div>
    </div>
  );
}
