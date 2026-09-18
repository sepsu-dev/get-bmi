"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Ruler, Scales } from "@phosphor-icons/react";

type Category = {
  label: string;
  min: number;
  max: number;
  color: string;
  // Dynamic abstract organic morph shape
  path: string;
};

const CATEGORIES: Category[] = [
  {
    label: "Underweight",
    min: 0,
    max: 18.5,
    color: "#38bdf8",
    // Slender vertical fluid form
    path: "M100,20 C135,20 135,70 130,100 C125,135 125,180 100,180 C75,180 75,135 70,100 C65,70 65,20 100,20 Z",
  },
  {
    label: "Normal",
    min: 18.5,
    max: 25,
    color: "#10b981",
    // Harmonious balanced circle-blob
    path: "M100,32 C145,32 168,65 168,100 C168,135 145,168 100,168 C55,168 32,135 32,100 C32,65 55,32 100,32 Z",
  },
  {
    label: "Overweight",
    min: 25,
    max: 30,
    color: "#f59e0b",
    // Broad, weighted organic expansion
    path: "M100,45 C155,42 182,75 178,105 C172,142 152,165 100,165 C48,165 28,142 22,105 C18,75 45,42 100,45 Z",
  },
  {
    label: "Obese",
    min: 30,
    max: 100,
    color: "#ef4444",
    // Dense wide fluid mass
    path: "M100,52 C172,48 194,85 188,122 C182,158 158,168 100,168 C42,168 18,158 12,122 C6,85 28,48 100,52 Z",
  },
];

export function BMICalculator() {
  const [height, setHeight] = useState<number>(172);
  const [weight, setWeight] = useState<number>(68);

  const analysis = useMemo(() => {
    const hMeter = height / 100;
    const bmi = hMeter > 0 ? weight / (hMeter * hMeter) : 0;
    const roundedBmi = Number(bmi.toFixed(1));

    const matched =
      CATEGORIES.find((c) => roundedBmi >= c.min && roundedBmi < c.max) ||
      CATEGORIES[CATEGORIES.length - 1];

    const minIdeal = Number((18.5 * (hMeter * hMeter)).toFixed(1));
    const maxIdeal = Number((24.9 * (hMeter * hMeter)).toFixed(1));

    return {
      bmi: roundedBmi,
      category: matched,
      minIdeal,
      maxIdeal,
    };
  }, [height, weight]);

  return (
    <div className="w-full max-w-sm mx-auto select-none">
      {/* Clean Abstract Monolith */}
      <div className="flex flex-col items-center text-center space-y-8">
        
        {/* Abstract Fluid Morph Sculpture */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Subtle Ambient Pulse */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.12, 0.25, 0.12],
            }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-2 rounded-full blur-2xl pointer-events-none"
            style={{ backgroundColor: analysis.category.color }}
          />

          {/* Generative SVG Shape */}
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-sm">
            <defs>
              <linearGradient id="abstractGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={analysis.category.color} stopOpacity="0.95" />
                <stop offset="100%" stopColor={analysis.category.color} stopOpacity="0.6" />
              </linearGradient>
            </defs>

            <motion.path
              animate={{ d: analysis.category.path }}
              transition={{
                type: "spring",
                stiffness: 140,
                damping: 16,
              }}
              fill="url(#abstractGradient)"
            />
          </svg>

          {/* Score at Center */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
            <motion.span
              key={analysis.bmi}
              initial={{ opacity: 0.5, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 350, damping: 24 }}
              className="text-5xl font-black tracking-tighter text-white tabular-nums leading-none"
            >
              {analysis.bmi.toFixed(1)}
            </motion.span>
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/90 mt-1">
              BMI
            </span>
          </div>
        </div>

        {/* Category Label */}
        <div className="h-7 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={analysis.category.label}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wide"
              style={{
                backgroundColor: `${analysis.category.color}15`,
                color: analysis.category.color,
              }}
            >
              {analysis.category.label}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Minimal Sliders Container */}
        <div className="w-full bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-xs space-y-6">
          
          {/* Height Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-neutral-500">
                <Ruler weight="duotone" className="w-3.5 h-3.5 text-neutral-800" />
                Height
              </span>
              <div className="flex items-baseline gap-0.5 font-bold text-neutral-900">
                <motion.span
                  key={height}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  className="tabular-nums"
                >
                  {height}
                </motion.span>
                <span className="text-[10px] font-normal text-neutral-400">cm</span>
              </div>
            </div>

            <input
              type="range"
              min={120}
              max={220}
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              aria-label="Height in centimeters"
              className="w-full h-1.5 bg-neutral-100 rounded-lg appearance-none cursor-pointer accent-neutral-900 focus:outline-none"
            />
          </div>

          {/* Weight Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-neutral-500">
                <Scales weight="duotone" className="w-3.5 h-3.5 text-neutral-800" />
                Weight
              </span>
              <div className="flex items-baseline gap-0.5 font-bold text-neutral-900">
                <motion.span
                  key={weight}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  className="tabular-nums"
                >
                  {weight}
                </motion.span>
                <span className="text-[10px] font-normal text-neutral-400">kg</span>
              </div>
            </div>

            <input
              type="range"
              min={35}
              max={160}
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              aria-label="Weight in kilograms"
              className="w-full h-1.5 bg-neutral-100 rounded-lg appearance-none cursor-pointer accent-neutral-900 focus:outline-none"
            />
          </div>

          {/* Subdued Ideal Weight Hint */}
          <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400">
            <span>Ideal range</span>
            <span className="font-semibold text-neutral-700 tabular-nums">
              {analysis.minIdeal} – {analysis.maxIdeal} kg
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}

