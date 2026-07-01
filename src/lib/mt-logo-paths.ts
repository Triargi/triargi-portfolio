/** Single source of truth: MT monogram geometry (viewBox 0 0 40 40) */

export const MT_VIEWBOX = "0 0 40 40";

export const MT_FRAME_PATH =
  "M 11 1 H 29 Q 39 1 39 11 V 29 Q 39 39 29 39 H 11 Q 1 39 1 29 V 11 Q 1 1 11 1 Z";

/** M: left letter, monoline strokes */
export const MT_M_PATH = "M 8.5 27.5 V 12.5 M 8.5 12.5 L 14.5 21 L 20.5 12.5 M 20.5 12.5 V 27.5";

/** T: right letter, shares cap height with M */
export const MT_T_PATH = "M 23.5 12.5 H 32.5 M 28 12.5 V 27.5";

export const MT_COLORS = {
  frameStroke: "rgba(107, 231, 255, 0.55)",
  frameFill: "rgba(0, 194, 255, 0.08)",
  letterStroke: "#00C2FF",
  glow: "rgba(0, 194, 255, 0.42)",
} as const;

export const MT_STROKE_WIDTH = 1.5;
