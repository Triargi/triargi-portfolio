import type { CSSProperties, ReactNode } from "react";

type StaggerTextProps = {
  segments: { text: string; highlight?: boolean }[];
  /** Seconds before the first word */
  delay?: number;
};

/** Headline that rises in word by word. CSS only, so it starts before any script loads. */
export function StaggerText({ segments, delay = 0 }: StaggerTextProps) {
  const words = segments.flatMap((seg) =>
    seg.text
      .split(" ")
      .filter(Boolean)
      .map((word) => ({ word, highlight: seg.highlight }))
  );

  return words.map(({ word, highlight }, i) => (
    <span key={i}>
      <span
        className={`rise-word ${highlight ? "text-gradient-cyan" : ""}`}
        style={{ "--rise-delay": `${(delay + i * 0.06).toFixed(2)}s` } as CSSProperties}
      >
        {word}
      </span>{" "}
    </span>
  ));
}

export function Rise({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={`rise ${className}`} style={{ "--rise-delay": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}
