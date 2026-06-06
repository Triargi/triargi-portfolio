import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import { RotateDevice } from "@/components/RotateDevice";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Muhammad Triargi — Remote Web Developer",
  description:
    "Growth strategist turned web builder. Muhammad Triargi builds modern websites for US and worldwide remote teams.",
  openGraph: {
    title: "Muhammad Triargi — Remote Web Developer",
    description: "Growth Strategist Turned Web Builder · Available for remote work worldwide",
    type: "website",
    images: [{ url: "/images/argi-profile.png", width: 1200, height: 630, alt: "Muhammad Triargi" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${bebas.variable} ${playfair.variable}`}>
      <body className="bg-cream text-foreground antialiased">
        <LanguageProvider>
          <RotateDevice />
          <Navigation />
          <SmoothScroll>{children}</SmoothScroll>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
