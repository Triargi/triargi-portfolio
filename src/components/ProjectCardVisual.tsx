import type { ReactNode } from "react";

type ProjectVisualId =
  | "campaign-ml"
  | "covid-dashboard"
  | "enterprise-marketing"
  | "c-level-tracker";

const STROKE = "rgba(107, 231, 255, 0.55)";
const STROKE_SOFT = "rgba(107, 231, 255, 0.28)";
const FILL = "rgba(0, 194, 255, 0.14)";
const LIME = "rgba(182, 255, 59, 0.45)";

function MlFlowVisual({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`ml-grad-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C2FF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#B6FF3B" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <path
        d="M18 72 L42 48 L66 58 L98 28"
        fill="none"
        stroke={STROKE_SOFT}
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <circle cx="18" cy="72" r="5" fill={FILL} stroke={STROKE} strokeWidth="1" />
      <circle cx="42" cy="48" r="5" fill={FILL} stroke={STROKE} strokeWidth="1" />
      <circle cx="66" cy="58" r="5" fill={FILL} stroke={STROKE} strokeWidth="1" />
      <circle cx="98" cy="28" r="6" fill={`url(#ml-grad-${id})`} stroke={LIME} strokeWidth="1" />
      <path d="M42 48 L42 78 M66 58 L66 78" stroke={STROKE_SOFT} strokeWidth="0.75" />
      <rect x="34" y="78" width="16" height="10" rx="2" fill={FILL} stroke={STROKE_SOFT} strokeWidth="0.75" />
      <rect x="58" y="78" width="16" height="10" rx="2" fill={FILL} stroke={STROKE_SOFT} strokeWidth="0.75" />
    </svg>
  );
}

function DashboardVisual({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`dash-grad-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00C2FF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#00C2FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="10" y="14" width="44" height="28" rx="3" fill={FILL} stroke={STROKE_SOFT} strokeWidth="0.75" />
      <rect x="10" y="48" width="44" height="38" rx="3" fill="rgba(8,14,20,0.5)" stroke={STROKE_SOFT} strokeWidth="0.75" />
      <path
        d="M16 72 L28 58 L40 64 L52 42"
        fill="none"
        stroke={STROKE}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 72 L52 72" stroke={STROKE_SOFT} strokeWidth="0.5" />
      <path d="M16 58 L52 58 M16 50 L52 50" stroke={STROKE_SOFT} strokeWidth="0.4" opacity="0.6" />
      <rect x="62" y="14" width="48" height="72" rx="3" fill="rgba(8,14,20,0.45)" stroke={STROKE_SOFT} strokeWidth="0.75" />
      <path
        d="M70 68 L82 52 L94 58 L106 34"
        fill="none"
        stroke={LIME}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <path d="M70 68 L106 68 M70 54 L106 54 M70 40 L106 40" stroke={STROKE_SOFT} strokeWidth="0.4" opacity="0.5" />
      <path d="M70 68 L106 34 L106 68 Z" fill={`url(#dash-grad-${id})`} />
    </svg>
  );
}

function ProductOpsVisual() {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full" aria-hidden>
      <rect x="14" y="18" width="28" height="18" rx="2.5" fill={FILL} stroke={STROKE} strokeWidth="0.75" />
      <rect x="46" y="18" width="28" height="18" rx="2.5" fill={FILL} stroke={STROKE} strokeWidth="0.75" />
      <rect x="78" y="18" width="28" height="18" rx="2.5" fill={FILL} stroke={STROKE_SOFT} strokeWidth="0.75" />
      <path d="M42 27 L46 27" stroke={STROKE} strokeWidth="1" />
      <path d="M74 27 L78 27" stroke={STROKE} strokeWidth="1" />
      <path d="M28 36 L28 50 L60 50 L60 64" stroke={STROKE_SOFT} strokeWidth="0.75" fill="none" />
      <path d="M60 50 L88 50 L88 64" stroke={STROKE_SOFT} strokeWidth="0.75" fill="none" />
      <rect x="14" y="54" width="36" height="22" rx="2.5" fill="rgba(8,14,20,0.5)" stroke={STROKE_SOFT} strokeWidth="0.75" />
      <rect x="54" y="68" width="36" height="22" rx="2.5" fill="rgba(8,14,20,0.5)" stroke={STROKE_SOFT} strokeWidth="0.75" />
      <rect x="74" y="54" width="32" height="10" rx="2" fill={FILL} stroke={STROKE_SOFT} strokeWidth="0.6" />
      <rect x="74" y="68" width="32" height="10" rx="2" fill={FILL} stroke={STROKE_SOFT} strokeWidth="0.6" />
      <line x1="20" y1="60" x2="44" y2="60" stroke={STROKE_SOFT} strokeWidth="0.5" />
      <line x1="20" y1="66" x2="38" y2="66" stroke={STROKE_SOFT} strokeWidth="0.5" />
      <line x1="60" y1="74" x2="84" y2="74" stroke={STROKE_SOFT} strokeWidth="0.5" />
    </svg>
  );
}

function KpiPanelVisual({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`kpi-grad-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B6FF3B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#00C2FF" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect x="12" y="16" width="96" height="68" rx="4" fill="rgba(8,14,20,0.45)" stroke={STROKE_SOFT} strokeWidth="0.75" />
      <rect x="20" y="24" width="36" height="24" rx="2.5" fill={FILL} stroke={STROKE_SOFT} strokeWidth="0.6" />
      <rect x="62" y="24" width="36" height="24" rx="2.5" fill={FILL} stroke={STROKE_SOFT} strokeWidth="0.6" />
      <rect x="20" y="54" width="36" height="24" rx="2.5" fill={FILL} stroke={STROKE_SOFT} strokeWidth="0.6" />
      <rect x="62" y="54" width="36" height="24" rx="2.5" fill={`url(#kpi-grad-${id})`} stroke={LIME} strokeWidth="0.6" opacity="0.85" />
      <line x1="26" y1="32" x2="48" y2="32" stroke={STROKE_SOFT} strokeWidth="0.5" />
      <line x1="26" y1="40" x2="42" y2="40" stroke={LIME} strokeWidth="1" opacity="0.65" />
      <line x1="68" y1="32" x2="90" y2="32" stroke={STROKE_SOFT} strokeWidth="0.5" />
      <line x1="68" y1="40" x2="84" y2="40" stroke={STROKE} strokeWidth="1" opacity="0.55" />
      <line x1="26" y1="62" x2="48" y2="62" stroke={STROKE_SOFT} strokeWidth="0.5" />
      <line x1="26" y1="70" x2="40" y2="70" stroke={STROKE} strokeWidth="1" opacity="0.5" />
      <line x1="68" y1="62" x2="90" y2="62" stroke={STROKE_SOFT} strokeWidth="0.5" />
      <line x1="68" y1="70" x2="86" y2="70" stroke={LIME} strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

const VISUALS: Record<ProjectVisualId, (props: { id: string }) => ReactNode> = {
  "campaign-ml": MlFlowVisual,
  "covid-dashboard": DashboardVisual,
  "enterprise-marketing": ProductOpsVisual,
  "c-level-tracker": KpiPanelVisual,
};

export function ProjectCardVisual({ projectId }: { projectId: string }) {
  const Visual = VISUALS[projectId as ProjectVisualId];
  if (!Visual) return null;
  return <Visual id={projectId} />;
}
