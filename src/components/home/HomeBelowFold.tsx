"use client";

import dynamic from "next/dynamic";

function SectionShell({ minHeight = "28rem" }: { minHeight?: string }) {
  return (
    <div
      className="below-fold-shell w-full"
      style={{ minHeight }}
      aria-hidden
    />
  );
}

export const CapabilityCards = dynamic(
  () => import("@/components/CapabilityCards").then((m) => ({ default: m.CapabilityCards })),
  { loading: () => <SectionShell minHeight="32rem" /> }
);

export const Timeline = dynamic(
  () => import("@/components/Timeline").then((m) => ({ default: m.Timeline })),
  { loading: () => <SectionShell minHeight="36rem" /> }
);

export const CaseStudies = dynamic(
  () => import("@/components/CaseStudies").then((m) => ({ default: m.CaseStudies })),
  { loading: () => <SectionShell minHeight="40rem" /> }
);

export const Projects = dynamic(
  () => import("@/components/Projects").then((m) => ({ default: m.Projects })),
  { loading: () => <SectionShell minHeight="36rem" /> }
);

export const Skills = dynamic(
  () => import("@/components/Skills").then((m) => ({ default: m.Skills })),
  { loading: () => <SectionShell minHeight="32rem" /> }
);

export const Awards = dynamic(
  () => import("@/components/Awards").then((m) => ({ default: m.Awards })),
  { loading: () => <SectionShell minHeight="24rem" /> }
);

export const Contact = dynamic(
  () => import("@/components/Contact").then((m) => ({ default: m.Contact })),
  { loading: () => <SectionShell minHeight="28rem" /> }
);
