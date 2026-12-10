import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Primecore Security Services | Your Safety, Our Priority. — Zambia",
  description:
    "Primecore Security Services is a professional security service provider in Zambia dedicated to protecting lives, property and business investments with integrity, reliability and professionalism.",
  keywords: [
    "Primecore Security Services",
    "Security Services Zambia",
    "Corporate Security Zambia",
    "Commercial Security Services",
    "Access Control Zambia",
    "Property Protection Zambia",
    "Your Safety Our Priority",
  ],
  openGraph: {
    type: "website",
    locale: "en_ZM",
    siteName: "Primecore Security Services",
    title: "Primecore Security Services | Your Safety, Our Priority.",
    description:
      "Professional security solutions in Zambia dedicated to protecting lives, property and business investments while giving individuals, businesses and institutions confidence and peace of mind.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Primecore Security Services | Your Safety, Our Priority.",
    description:
      "Professional security solutions in Zambia dedicated to safeguarding lives, property and business investments.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Primecore Security Services",
    slogan: "Your Safety, Our Priority.",
    description:
      "Professional security service provider in Zambia dedicated to protecting lives, property and business investments.",
    areaServed: {
      "@type": "Country",
      name: "Zambia",
    },
  };

  return (
    <html lang="en" className={`${plusJakartaSans.variable} h-full`}>
      <body className="min-h-full bg-white text-[#273444] antialiased flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#193653] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
