/**
 * adapteam.ai brand mark.
 * Canonical SVG from `design-system.md` — three geometric layers
 * (blue, cyan, white-blend) forming the looped infinity arc.
 */
export function Logo({ size = 24 }: { size?: number }) {
  // Preserve the 31.72:40 aspect ratio from the canonical mark.
  const height = size;
  const width = Math.round((size * 31.72) / 40);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 31.72 40"
      fill="none"
      aria-hidden="true"
      role="img"
    >
      <g clipPath="url(#lm)">
        <path
          d="M31.72 19.98c-6.46-6.46-16.98-6.46-23.45 0l-5.85 5.85c-3.23 3.23-3.23 8.47 0 11.7 3.23 3.24 8.47 3.24 11.7 0l17.6-17.55z"
          fill="#0143FF"
        />
        <path
          d="M31.72 19.98c-6.46 6.47-16.98 6.47-23.45 0l-5.85-5.85c-3.23-3.23-3.23-8.47 0-11.7 3.23-3.24 8.47-3.24 11.7 0l17.6 17.55z"
          fill="#20CEFE"
        />
        <path
          d="M31.49 19.98c-6.38 6.28-16.63 6.28-23.02 0 6.39-6.28 16.64-6.28 23.02 0z"
          fill="#01FFFF"
          stroke="#01FFFF"
          strokeWidth=".28"
        />
      </g>
      <defs>
        <clipPath id="lm">
          <rect width="31.72" height="40" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
