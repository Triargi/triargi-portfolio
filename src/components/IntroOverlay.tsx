/**
 * Short logo intro, drawn with CSS only. The page is already rendered underneath,
 * so visitors, search engines and screen readers never wait for it.
 * Plays once per browser session (see the inline script in layout.tsx).
 */
export function IntroOverlay() {
  return (
    <div className="intro" aria-hidden>
      <svg className="intro__logo" viewBox="0 0 40 40" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          pathLength={1}
          d="M 11 1 H 29 Q 39 1 39 11 V 29 Q 39 39 29 39 H 11 Q 1 39 1 29 V 11 Q 1 1 11 1 Z"
          stroke="rgba(107,231,255,0.55)"
        />
        <path pathLength={1} d="M 8.5 27.5 V 12.5 L 14.5 21 L 20.5 12.5 V 27.5" stroke="#00C2FF" />
        <path pathLength={1} d="M 23.5 12.5 H 32.5 M 28 12.5 V 27.5" stroke="#00C2FF" />
      </svg>
    </div>
  );
}
