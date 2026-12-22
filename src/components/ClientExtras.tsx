"use client";

import dynamic from "next/dynamic";

/** Decorative extras that visitors can do without: loaded after the page itself. */
const CustomCursor = dynamic(() => import("./CustomCursor").then((m) => m.CustomCursor), {
  ssr: false,
});
const ScrollProgress = dynamic(
  () => import("./motion/ScrollProgress").then((m) => m.ScrollProgress),
  { ssr: false }
);

export function ClientExtras() {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
    </>
  );
}
