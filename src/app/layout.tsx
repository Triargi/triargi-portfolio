import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { IntroOverlay } from "@/components/IntroOverlay";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SITE_URL, experience, siteConfig } from "@/data/resumeData";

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

const TITLE = "Muhammad Triargi | Growth Marketing, Go-To-Market & AI Automation";
const DESCRIPTION =
  "Growth marketer in Jakarta. Go-to-market, launches, outbound and AI automation for B2B software and AI companies.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: { icon: "/logo/mt-logo.svg", apple: "/images/apple-icon.png" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: "#05070a", colorScheme: "dark" };

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: siteConfig.name,
    url: SITE_URL,
    jobTitle: experience[0].role,
    description: siteConfig.professionalSummary,
    worksFor: { "@type": "Organization", name: experience[0].company },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Institut Teknologi Bandung" },
    address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
    knowsAbout: ["Go-to-market", "Product launches", "B2B outbound", "Growth marketing", "n8n", "SQL"],
    sameAs: [siteConfig.linkedin, siteConfig.github],
  },
};

/** Marks the intro as seen before first paint, so it plays once per session. */
const INTRO_SCRIPT = `try{if(sessionStorage.getItem("intro"))document.documentElement.dataset.intro="seen";else sessionStorage.setItem("intro","1")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-background text-foreground antialiased">
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <noscript>
          <style>{`.intro{display:none}[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <IntroOverlay />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
