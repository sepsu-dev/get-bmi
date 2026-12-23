import { BMICalculator } from "@/components/bmi-calculator";

export default function BMIAppPage() {
  return (
    <div className="min-h-screen bg-neutral-50/70 text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white flex items-center justify-center p-4 sm:p-8 relative">
      {/* Subtle technical background grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-60"
        aria-hidden="true"
      />

      {/* Accessible semantic wrapper for SEO bots */}
      <header className="sr-only">
        <h1>Free Interactive Body Mass Index (BMI) Calculator</h1>
        <p>
          Calculate your Body Mass Index (BMI) and check your healthy weight range based on WHO standards.
        </p>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 w-full max-w-5xl flex items-center justify-center">
        <BMICalculator />
      </main>
    </div>
  );
}