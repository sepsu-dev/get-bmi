"use client";

interface InputSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  unit: string;
  accentColor?: string;
}

export function InputSlider({
  label,
  value,
  onChange,
  min,
  max,
  unit,
  accentColor = "#6366F1",
}: InputSliderProps) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-3">
        <label className="text-[11px] font-bold tracking-[0.15em] text-muted-foreground uppercase">
          {label}
        </label>
        <div className="flex items-baseline gap-1.5">
          <input
            type="number"
            aria-label={label}
            value={value || ""}
            onChange={(e) => {
              const v = e.target.value === "" ? 0 : parseInt(e.target.value);
              onChange(v > max ? max : v);
            }}
            onBlur={() => {
              if (value < min) onChange(min);
            }}
            className="w-16 border-none bg-transparent p-0 text-right text-3xl font-black text-foreground outline-none [appearance:textfield] focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <span className="pb-1 text-xs font-bold text-muted-foreground">{unit}</span>
        </div>
      </div>

      <div className="relative flex h-10 items-center">
        <input
          type="range"
          aria-label={`${label} (${unit})`}
          aria-valuetext={`${value} ${unit}`}
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="bmi-slider relative z-10 h-6 w-full cursor-pointer"
          style={{
            "--bmi-progress": `${pct}%`,
            "--bmi-accent": accentColor,
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
}