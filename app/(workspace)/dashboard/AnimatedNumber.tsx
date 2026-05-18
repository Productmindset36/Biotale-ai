"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up to a target on mount. Parses the leading number out of a value
 * string like "$4.7M" or "2,418,902" and animates that segment, preserving
 * any prefix ($, +) and suffix (M, %, etc.) so the display matches the
 * design-system formatting.
 */
type Props = {
  value: string;
  durationMs?: number;
  className?: string;
  style?: React.CSSProperties;
};

function parseValue(s: string): { prefix: string; num: number; suffix: string; decimals: number } | null {
  // Match optional non-digit prefix, the number (with commas/decimals), then suffix.
  const match = s.match(/^([^\d.-]*)([\d.,-]+)(.*)$/);
  if (!match) return null;
  const [, prefix, numRaw, suffix] = match;
  const num = parseFloat(numRaw.replace(/,/g, ""));
  if (Number.isNaN(num)) return null;
  const dot = numRaw.indexOf(".");
  const decimals = dot >= 0 ? numRaw.length - dot - 1 : 0;
  return { prefix, num, suffix, decimals };
}

function formatNumber(n: number, decimals: number, hasCommas: boolean): string {
  const fixed = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();
  if (!hasCommas) return fixed;
  const [intPart, decPart] = fixed.split(".");
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decPart ? `${withCommas}.${decPart}` : withCommas;
}

export function AnimatedNumber({ value, durationMs = 900, className, style }: Props) {
  const parsed = parseValue(value);
  const hasCommas = /,/.test(value);
  const [display, setDisplay] = useState(parsed ? `${parsed.prefix}0${parsed.suffix}` : value);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!parsed) {
      setDisplay(value);
      return;
    }

    const { prefix, num, suffix, decimals } = parsed;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      // Decelerating ease (matches --ease).
      const eased = 1 - Math.pow(1 - t, 3);
      const current = num * eased;
      setDisplay(`${prefix}${formatNumber(current, decimals, hasCommas)}${suffix}`);
      if (t < 1) rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [value, durationMs]);

  return (
    <span className={className} style={style} aria-label={value}>
      {display}
    </span>
  );
}
