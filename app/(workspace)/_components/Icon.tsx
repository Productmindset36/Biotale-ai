/**
 * Compact inline-SVG icon library. All icons render at 16×16 with currentColor.
 * Used in the Registry table rows + tabs, and reusable anywhere a small visual
 * cue helps scan a list. Hand-tuned to a 1.6 stroke, square caps, joined ends.
 */

type IconName =
  // Tabs
  | "grid"
  | "spark"
  | "wrench"
  | "cube"
  // Agent types
  | "chat"
  | "search"
  | "chart"
  | "eye"
  | "flow"
  | "shield"
  // Tool types
  | "plug"
  | "database"
  | "lock"
  | "send"
  // Model types / quadrants
  | "letter"
  | "dots"
  | "diamond"
  | "rocket"
  | "check"
  | "pause";

const STROKE = "1.6";

const PATHS: Record<IconName, React.ReactNode> = {
  // ── Tabs ────────────────────────────────────────────────
  grid: (
    <>
      <rect x="2" y="2" width="5" height="5" rx="1" />
      <rect x="9" y="2" width="5" height="5" rx="1" />
      <rect x="2" y="9" width="5" height="5" rx="1" />
      <rect x="9" y="9" width="5" height="5" rx="1" />
    </>
  ),
  spark: (
    <>
      <path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3M3.5 3.5l2 2M10.5 10.5l2 2M3.5 12.5l2-2M10.5 5.5l2-2" />
    </>
  ),
  wrench: (
    <>
      <path d="M10.5 2a3 3 0 1 0 3 4l-1.5-1.5 1.5-1.5L10.5 2zM10 5.5l-7 7-1 1 2 2 1-1 7-7" />
    </>
  ),
  cube: (
    <>
      <path d="M8 1.5L14 4.5v7L8 14.5 2 11.5v-7L8 1.5z" />
      <path d="M2 4.5L8 7.5 14 4.5" />
      <path d="M8 7.5v7" />
    </>
  ),

  // ── Agent types ─────────────────────────────────────────
  chat: (
    <>
      <path d="M2 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7l-3.5 2.5V12H4a2 2 0 0 1-2-2V4z" />
    </>
  ),
  search: (
    <>
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </>
  ),
  chart: (
    <>
      <path d="M2 14V8M6 14V5M10 14V9M14 14V3" />
      <path d="M1.5 14h13" />
    </>
  ),
  eye: (
    <>
      <path d="M1.5 8s2.5-5 6.5-5 6.5 5 6.5 5-2.5 5-6.5 5-6.5-5-6.5-5z" />
      <circle cx="8" cy="8" r="2" />
    </>
  ),
  flow: (
    <>
      <circle cx="3" cy="3" r="1.5" />
      <circle cx="13" cy="3" r="1.5" />
      <circle cx="8" cy="13" r="1.5" />
      <path d="M3.5 4.5L7.5 11.5M12.5 4.5l-4 7M4.5 3h7" />
    </>
  ),
  shield: (
    <>
      <path d="M8 1.5l5.5 2v5c0 3-2.5 5-5.5 6-3-1-5.5-3-5.5-6v-5l5.5-2z" />
      <path d="M5.5 8L7.5 10 10.5 6" />
    </>
  ),

  // ── Tool types ──────────────────────────────────────────
  plug: (
    <>
      <path d="M6 1.5v3M10 1.5v3" />
      <path d="M4.5 4.5h7v4a3.5 3.5 0 0 1-7 0v-4z" />
      <path d="M8 12v2.5" />
    </>
  ),
  database: (
    <>
      <ellipse cx="8" cy="3.5" rx="5.5" ry="2" />
      <path d="M2.5 3.5v9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2v-9" />
      <path d="M2.5 8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2" />
    </>
  ),
  lock: (
    <>
      <rect x="3" y="7" width="10" height="7" rx="1.5" />
      <path d="M5 7V5a3 3 0 0 1 6 0v2" />
    </>
  ),
  send: (
    <>
      <path d="M14 2L2 7l5 2 2 5 5-12z" />
      <path d="M7 9l3-3" />
    </>
  ),

  // ── Model types / quadrants ─────────────────────────────
  letter: (
    <>
      <path d="M3 13L8 2l5 11M5 9.5h6" />
    </>
  ),
  dots: (
    <>
      <circle cx="4" cy="4" r="1.2" />
      <circle cx="8" cy="4" r="1.2" />
      <circle cx="12" cy="4" r="1.2" />
      <circle cx="4" cy="8" r="1.2" />
      <circle cx="8" cy="8" r="1.2" />
      <circle cx="12" cy="8" r="1.2" />
      <circle cx="4" cy="12" r="1.2" />
      <circle cx="8" cy="12" r="1.2" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  diamond: (
    <>
      <path d="M8 1.5L14.5 8 8 14.5 1.5 8 8 1.5z" />
    </>
  ),
  rocket: (
    <>
      <path d="M8 1.5c2.5 1.5 4 4.5 4 7l-2 2v3l-2-1-2 1v-3l-2-2c0-2.5 1.5-5.5 4-7z" />
      <circle cx="8" cy="6" r="1.2" />
    </>
  ),
  check: (
    <>
      <path d="M2.5 8.5L6 12l7.5-8" />
    </>
  ),
  pause: (
    <>
      <rect x="4" y="3" width="2.5" height="10" rx="0.5" />
      <rect x="9.5" y="3" width="2.5" height="10" rx="0.5" />
    </>
  ),
};

export function Icon({
  name,
  size = 16,
  className,
  style,
}: {
  name: IconName;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

export type { IconName };
