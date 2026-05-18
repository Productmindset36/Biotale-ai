"use client";

import Link from "next/link";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";

const PHASE_ROUTES: Record<string, string> = {
  discover: "/plan/discover",
  research: "/plan/research",
  invest: "/plan/invest",
  govern: "/design/govern",
  build: "/design/build",
  context: "/design/context",
  adopt: "/design/adopt",
  prototype: "/execute/prototype",
  solution: "/execute/solution",
};

const PHASE_LABELS: Record<string, string> = {
  discover: "Discover",
  research: "Research",
  invest: "Invest",
  govern: "Govern",
  build: "Build",
  context: "Context",
  adopt: "Adopt",
  prototype: "Prototype",
  solution: "Solution",
};

export function ResumeCard() {
  const { activeId, lastPhase } = useWorkspaceState();

  if (!activeId || !lastPhase) {
    return (
      <div className="ws-card ws-card-pad ws-card-rule" data-tone="blue">
        <div className="ws-card-caption">No active use case</div>
        <div style={{ marginTop: "var(--space-1)", color: "var(--t1)", fontSize: 14 }}>
          Start with{" "}
          <Link href="/plan/discover" style={{ color: "var(--blue)", fontWeight: 600 }}>
            Plan → Discover
          </Link>
          .
        </div>
      </div>
    );
  }

  const resumeHref = PHASE_ROUTES[lastPhase] ?? "/plan/discover";
  const phaseLabel = PHASE_LABELS[lastPhase] ?? lastPhase;

  return (
    <Link href={resumeHref} className="ws-card ws-card-pad ws-card-rule" data-tone="blue">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-4)",
        }}
      >
        <div>
          <div className="ws-card-caption" style={{ color: "var(--blue)" }}>
            Resume where you left off
          </div>
          <div className="ws-card-title" style={{ marginTop: "var(--space-1)" }}>
            Continue in {phaseLabel}
          </div>
          <div
            style={{
              marginTop: "var(--space-1)",
              fontSize: 11,
              color: "var(--t3)",
              fontFamily: "var(--mono)",
            }}
          >
            Use case {activeId.slice(0, 8)}
          </div>
        </div>
        <div
          style={{
            color: "var(--blue)",
            fontFamily: "var(--mono)",
            fontWeight: 600,
            fontSize: 18,
          }}
        >
          →
        </div>
      </div>
    </Link>
  );
}
