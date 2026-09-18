import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import "@/app/globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://my-bmi.vercel.app";

export const viewport: Viewport = {
  themeColor: "#10b981",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BMI Calculator — Calculate Your Body Mass Index Instantly",
    template: "%s | BMI Calculator",
  },
  description:
    "Fast, accurate, and interactive Body Mass Index (BMI) calculator. Discover your healthy weight range based on WHO & international health standards.",
  keywords: [
    "BMI Calculator",
    "Body Mass Index",
    "Calculate BMI",
    "Healthy Weight Calculator",
    "Ideal Body Weight",
    "Health Calculator",
    "Kalkulator BMI",
  ],
  authors: [{ name: "BMI Calculator Team" }],
  creator: "BMI Calculator",
  publisher: "BMI Calculator",
  applicationName: "Interactive BMI Calculator",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "BMI Calculator",
    title: "BMI Calculator — Calculate Your Body Mass Index Instantly",
    description:
      "Simple, modern, and interactive BMI calculator with real-time fluid morphing visualization and ideal weight guidance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BMI Calculator — Calculate Your Body Mass Index Instantly",
    description:
      "Simple, modern, and interactive BMI calculator with real-time fluid morphing visualization.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable}`} data-scroll-behavior="smooth">
      <head>
        {/* Structured Data: WebApplication & FAQ JSON-LD for rich snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "BMI Calculator",
              url: siteUrl,
              description:
                "An interactive and accurate Body Mass Index calculator providing real-time healthy weight estimates.",
              applicationCategory: "HealthApplication",
              operatingSystem: "All",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            }),
          }}
        />
      </head>
      <body className="antialiased font-sans min-h-screen flex flex-col bg-background text-foreground">
        <NextTopLoader showSpinner={false} color="#10b981" />
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
