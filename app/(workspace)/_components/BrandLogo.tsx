/**
 * Simplified vendor brand marks for the AI Registry.
 *
 * Each renders as a small rounded tile (default 28px) with the brand's
 * recognizable color and an abstracted mark or initials. These are
 * stylized representations — not the official trademarks — so they avoid
 * trademark issues while staying scannable.
 */

import { Logo as AdapteamLogo } from "./Logo";

type Provider =
  | "Anthropic"
  | "AWS"
  | "Darktrace"
  | "Gen Digital"
  | "OpenAI"
  | "Google"
  | "Internal (CSAA)"
  | "Internal (AAA)"
  | "Salesforce"
  | "Microsoft"
  | string;

const TILE_SIZE = 28;

export function BrandLogo({ provider, size = TILE_SIZE }: { provider: Provider; size?: number }) {
  const config = brandConfig(provider);
  return (
    <span
      className="ws-brand-tile"
      style={{
        width: size,
        height: size,
        background: config.bg,
        color: config.fg,
        borderColor: config.border ?? "transparent",
      }}
      title={provider}
      aria-label={provider}
    >
      {config.mark}
    </span>
  );
}

function brandConfig(provider: Provider): {
  bg: string;
  fg: string;
  mark: React.ReactNode;
  border?: string;
} {
  switch (provider) {
    case "Anthropic":
      return {
        bg: "#191919",
        fg: "#D97757",
        mark: <AnthropicMark />,
      };
    case "AWS":
      return {
        bg: "#232F3E",
        fg: "#FF9900",
        mark: <AwsMark />,
      };
    case "Darktrace":
      return {
        bg: "#0F1419",
        fg: "#FF6B1A",
        mark: <DarktraceMark />,
      };
    case "Gen Digital":
      return {
        bg: "#FFC907",
        fg: "#1A1A1A",
        mark: <NortonMark />,
      };
    case "OpenAI":
      return {
        bg: "#0E0E0E",
        fg: "#FFFFFF",
        mark: <OpenAiMark />,
      };
    case "Google":
      return {
        bg: "#FFFFFF",
        fg: "#4285F4",
        border: "#E2E4EA",
        mark: <GoogleMark />,
      };
    case "Salesforce":
      return {
        bg: "#00A1E0",
        fg: "#FFFFFF",
        mark: <SalesforceMark />,
      };
    case "Microsoft":
      return {
        bg: "#FFFFFF",
        fg: "#737373",
        border: "#E2E4EA",
        mark: <MicrosoftMark />,
      };
    case "Internal (CSAA)":
      return {
        bg: "linear-gradient(135deg, #0143FF, #20CEFE)",
        fg: "#FFFFFF",
        mark: <InitialsMark text="CSAA" small />,
      };
    case "Internal (AAA)":
    default:
      // Federation / unknown / generic internal — fall back to adapteam mark.
      return {
        bg: "linear-gradient(135deg, #0143FF, #20CEFE)",
        fg: "#FFFFFF",
        mark: provider.startsWith("Internal") ? (
          <InitialsMark text="AAA" small />
        ) : (
          <InitialsMark text={initials(provider)} small />
        ),
      };
  }
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 3)
    .join("")
    .toUpperCase();
}

/* ─── Individual marks ───────────────────────────────────────── */

function AnthropicMark() {
  // Stylized 8-rayed claude burst.
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <g fill="currentColor">
        <path d="M8 1.5l1.1 4.4L13.4 5l-3.3 3 3.3 3-4.3-.9L8 14.5 6.9 10.1 2.6 11l3.3-3-3.3-3 4.3.9L8 1.5z" />
      </g>
    </svg>
  );
}

function AwsMark() {
  // Smile-arrow over a small "a" — stylized AWS chevron.
  return (
    <svg width="18" height="14" viewBox="0 0 22 16" aria-hidden="true">
      <text
        x="11"
        y="8"
        textAnchor="middle"
        fontFamily="Geist, sans-serif"
        fontSize="6.5"
        fontWeight="700"
        fill="#FFFFFF"
        letterSpacing="0.5"
      >
        aws
      </text>
      <path
        d="M3 12c4 2.6 12 2.6 16 0M16 11.4l2 0.6-0.6 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function DarktraceMark() {
  // Stylized flowing dot pattern — abstract reference to network telemetry.
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <g fill="currentColor">
        <circle cx="3" cy="8" r="1.4" />
        <circle cx="8" cy="4" r="1.4" />
        <circle cx="13" cy="8" r="1.4" />
        <circle cx="8" cy="12" r="1.4" />
        <path d="M3 8 L8 4 L13 8 L8 12 Z" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.5" />
      </g>
    </svg>
  );
}

function NortonMark() {
  // Yellow shield with checkmark.
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
      <path
        d="M7 0.6l5.6 2v5.2c0 3.4-2.6 5.6-5.6 6.6-3-1-5.6-3.2-5.6-6.6V2.6L7 0.6z"
        fill="currentColor"
      />
      <path
        d="M4.4 7.5L6.4 9.5L10 6"
        stroke="#FFC907"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function OpenAiMark() {
  // 6-spoke abstract — recalls OpenAI's hex pattern.
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.2" fill="none">
        <path d="M8 2.5L13 5.25v5.5L8 13.5L3 10.75v-5.5L8 2.5z" />
        <path d="M8 8L3 5.25M8 8L13 5.25M8 8v5.5" />
      </g>
    </svg>
  );
}

function GoogleMark() {
  // Stylized 4-color "G" — uses three brand colors to read as Google.
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M14 8.2c0 .6-.1 1.1-.2 1.7L8 10v-2h4.5c-.2-.7-.7-1.5-1.5-2v-2h2.2c.5 1 .8 2.1.8 3.2z" fill="#4285F4" />
      <path d="M8 14c2 0 3.5-.7 4.6-1.8l-2-1.7c-.6.4-1.4.7-2.6.7-2 0-3.7-1.3-4.3-3H1.4v1.9C2.5 12.5 5 14 8 14z" fill="#34A853" />
      <path d="M3.7 8.2c-.2-.5-.3-1.1-.3-1.7s.1-1.2.3-1.7V2.9H1.4C.8 4 .4 5.4.4 6.5s.4 2.5 1 3.6L3.7 8.2z" fill="#FBBC05" />
      <path d="M8 3c1.1 0 2.1.4 2.9 1.1l2-2C11.5.7 9.9 0 8 0 5 0 2.5 1.5 1.4 3.7l2.3 1.9C4.3 4.3 6 3 8 3z" fill="#EA4335" />
    </svg>
  );
}

function SalesforceMark() {
  // Cloud shape.
  return (
    <svg width="20" height="14" viewBox="0 0 22 16" aria-hidden="true">
      <path
        d="M5 12c-2.2 0-4-1.6-4-3.7 0-1.6 1-3 2.5-3.5C4 2.7 5.8 1 8 1c1.4 0 2.7.6 3.5 1.7C12.4 2.2 13.5 2 14.5 2 17 2 19 4 19 6.5c0 .2 0 .5-.1.7C20.2 7.8 21 9 21 10.3c0 1.7-1.4 3-3.2 3H5z"
        fill="currentColor"
      />
    </svg>
  );
}

function MicrosoftMark() {
  // 4-square logo.
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <rect x="1" y="1" width="6.5" height="6.5" fill="#F25022" />
      <rect x="8.5" y="1" width="6.5" height="6.5" fill="#7FBA00" />
      <rect x="1" y="8.5" width="6.5" height="6.5" fill="#00A4EF" />
      <rect x="8.5" y="8.5" width="6.5" height="6.5" fill="#FFB900" />
    </svg>
  );
}

function InitialsMark({ text, small }: { text: string; small?: boolean }) {
  return (
    <span
      style={{
        fontFamily: "var(--mono)",
        fontWeight: 700,
        fontSize: small ? 9 : 11,
        letterSpacing: "0.04em",
        color: "currentColor",
        lineHeight: 1,
      }}
    >
      {text}
    </span>
  );
}

// Export the Adapteam mark too so callers can use a federation badge if needed.
export { AdapteamLogo };
