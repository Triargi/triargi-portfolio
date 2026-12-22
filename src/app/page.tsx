import { ClientExtras } from "@/components/ClientExtras";
import { Hero } from "@/components/Hero";
import {
  Awards,
  CapabilityCards,
  CaseStudies,
  Contact,
  Projects,
  Skills,
  Timeline,
} from "@/components/home/HomeBelowFold";
import { MobileNav } from "@/components/MobileNav";
import { Navigation } from "@/components/Navigation";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="main" className="site-main" tabIndex={-1}>
        <Hero />
        <CapabilityCards />
        <Timeline />
        <CaseStudies />
        <Projects />
        <Skills />
        <Awards />
        <Contact />
      </main>
      <MobileNav />
      <ClientExtras />
    </>
  );
}
