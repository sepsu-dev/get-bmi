import type { BMICategory, Lang } from "@/types/bmi";

export const bmiCategories: BMICategory[] = [
  {
    label: "Kurus",
    labelEn: "Underweight",
    min: 0,
    max: 18.5,
    color: "#38bdf8",
  },
  {
    label: "Normal",
    labelEn: "Normal",
    min: 18.5,
    max: 25,
    color: "#4ade80",
  },
  {
    label: "Berlebih",
    labelEn: "Overweight",
    min: 25,
    max: 27,
    color: "#facc15",
  },
  {
    label: "Obesitas I",
    labelEn: "Obese I",
    min: 27,
    max: 30,
    color: "#fb923c",
  },
  {
    label: "Obesitas II",
    labelEn: "Obese II",
    min: 30,
    max: 100,
    color: "#f87171",
  },
];

export const uiText: Record<
  Lang,
  {
    male: string;
    female: string;
    height: string;
    weight: string;
    ideal: string;
    perDay: string;
    must: string;
    gain: string;
    loss: string;
    status: string;
    activeCategory: string;
  }
> = {
  id: {
    male: "Pria",
    female: "Wanita",
    height: "Tinggi Badan",
    weight: "Berat Badan",
    ideal: "Ideal",
    perDay: "/hari",
    must: "Harus",
    gain: "naik",
    loss: "turun",
    status: "Status",
    activeCategory: "Kategori aktif",
  },
  en: {
    male: "Male",
    female: "Female",
    height: "Height",
    weight: "Weight",
    ideal: "Ideal",
    perDay: "/day",
    must: "Must",
    gain: "gain",
    loss: "lose",
    status: "Status",
    activeCategory: "Active category",
  },
};
