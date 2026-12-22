import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://triargi-portfolio.vercel.app"),
  icons: {
    icon: "/logo/mt-logo.svg",
    apple: "/logo/mt-logo.svg",
  },
  title: "Muhammad Triargi | Growth Marketing, Go-To-Market & AI Automation",
  description:
    "Growth marketer in Jakarta. Go-to-market, launches, outbound and AI automation for B2B software and AI companies.",
  openGraph: {
    title: "Muhammad Triargi | Growth Marketing, Go-To-Market & AI Automation",
    description:
      "Growth marketer in Jakarta. Go-to-market, launches, outbound and AI automation for B2B software and AI companies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-background text-foreground antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
