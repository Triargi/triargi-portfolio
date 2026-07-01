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
  metadataBase: new URL("https://muhammadtriargi.com"),
  icons: {
    icon: "/logo/mt-logo.svg",
    apple: "/logo/mt-logo.svg",
  },
  title: "Muhammad Triargi | Campaign Performance & Growth Analytics",
  description:
    "Campaign Performance Analyst with 5+ years across e-commerce, retail, FMCG, and digital consumer businesses. Open to growth roles and AI-related opportunities in product, operations, and workflow automation.",
  openGraph: {
    title: "Muhammad Triargi | Campaign Performance & Growth Analytics",
    description:
      "Campaign Performance • CRM & Lifecycle • Growth Analytics • Open to AI Product & Applied AI Workflows",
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
