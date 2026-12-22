"use client";

import dynamic from "next/dynamic";

/** Rendered on the server; each section's code loads and hydrates on its own. */
export const CapabilityCards = dynamic(() =>
  import("@/components/CapabilityCards").then((m) => m.CapabilityCards)
);
export const Timeline = dynamic(() => import("@/components/Timeline").then((m) => m.Timeline));
export const CaseStudies = dynamic(() =>
  import("@/components/CaseStudies").then((m) => m.CaseStudies)
);
export const Projects = dynamic(() => import("@/components/Projects").then((m) => m.Projects));
export const Skills = dynamic(() => import("@/components/Skills").then((m) => m.Skills));
export const Awards = dynamic(() => import("@/components/Awards").then((m) => m.Awards));
export const Contact = dynamic(() => import("@/components/Contact").then((m) => m.Contact));
