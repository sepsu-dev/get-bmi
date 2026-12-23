export type Gender = "male" | "female";

export type Lang = "id" | "en";

export interface BMICategory {
  label: string;
  labelEn: string;
  min: number;
  max: number;
  color: string;
}

export interface BMIAnalysis {
  value: number;
  label: string;
  labelEn: string;
  color: string;
}

export interface WeightDelta {
  text: "gain" | "loss";
  kg: number;
  color: string;
}

export interface BmiStats {
  idealMin: string;
  idealMax: string;
  bmiPercent: number;
  bmr: string;
  weightDelta: WeightDelta | null;
}