/** Linear loader timing: constant speed 0→100% */

export const BOOT_LOADER_DURATION = {
  /** Total progress duration (ms) */
  default: 2800,
  mobile: 2500,
  loadedMin: 2400,
  readyHold: 320,
  readyHoldMobile: 260,
  exitFade: 650,
  exitFadeMobile: 520,
  reduced: 420,
} as const;

/** Linear progress 0–100: constant velocity */
export function linearBootProgress(t: number): number {
  return Math.min(100, Math.max(0, t * 100));
}
