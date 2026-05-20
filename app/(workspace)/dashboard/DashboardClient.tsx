"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useUser } from "@clerk/nextjs";
import { useOnboarding } from "@/lib/hooks/useOnboarding";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { useMode } from "@/lib/hooks/useMode";
import { AAA_CATALOG, type AAASummary } from "@/lib/aaa-catalog";
import { CitationsPill } from "../_components/Citations";

/* ─── Greeting ─────────────────────────────────────────────────── */

export function DashboardGreeting() {
  const { user, isLoaded } = useUser();
  const { answers, hydrated, completed } = useOnboarding();

  // Priority: Clerk authenticated user → onboarding answer → no greeting yet.
  // Before either source has hydrated, render a generic greeting so we never
  // show a stale or misleading first name.
  const clerkFirst = isLoaded ? user?.firstName?.trim() || null : null;
  const onboardingFirst =
    hydrated && answers.name ? answers.name.split(" ")[0]?.trim() || null : null;
  const firstName = clerkFirst || onboardingFirst;
  const sourcesReady = isLoaded && hydrated;
  const dept = hydrated && answers.dept ? answers.dept : null;

  return (
    <>
      <h1 className="ws-display">
        {sourcesReady && firstName ? `Welcome back, ${firstName}.` : "Welcome back."}
      </h1>
      <p className="ws-lede">
        {dept && completed
          ? `${dept} · 3 use cases active, 4 federation recommendations queued.`
          : "AAA Texas is running 7 active AI use cases across the federation. Pick up where you left off, or start a new one."}
      </p>
    </>
  );
}

/* ─── Onboarding banner (only for users who haven't completed) ──── */

export function OnboardingBanner() {
  const { hydrated, completed } = useOnboarding();
  if (!hydrated || completed) return null;

  return (
    <Link
      href="/onboarding/chat"
      className="ws-card ws-card-rule"
      data-tone="blue"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "var(--space-4) var(--space-5)",
        textDecoration: "none",
        marginBottom: "var(--space-6)",
        gap: "var(--space-4)",
      }}
    >
      <div>
        <div className="ws-card-caption" style={{ color: "var(--blue)" }}>
          New here · 60 seconds
        </div>
        <div className="ws-card-title" style={{ fontSize: 18, marginTop: 2 }}>
          Personalize this workspace
        </div>
        <div
          style={{
            color: "var(--t2)",
            fontSize: 13,
            marginTop: 4,
            lineHeight: 1.5,
            maxWidth: 540,
          }}
        >
          Five quick questions and we'll pre-load use cases, peer benchmarks, and an investment
          case tailored to your dept.
        </div>
      </div>
      <span
        style={{
          color: "var(--blue)",
          fontFamily: "var(--mono)",
          fontSize: 13,
          fontWeight: 600,
          flexShrink: 0,
        }}
      >
        Start →
      </span>
    </Link>
  );
}

/* ─── Use cases grouped by dept (post-onboarding) ──────────────── */

const DEPT_TO_TEAM: Record<string, string> = {
  "Automotive Services": "Automotive Services",
  "Insurance & Financial Underwriting": "Insurance & Financial Underwriting",
  "Technology & Data Insights": "Technology & Data Insights",
  "Travel & Leisure Services": "Travel & Leisure Services",
  "Public Affairs & Traffic Safety Advocacy": "Public Affairs",
  "Brand & Marketing": "Brand & Marketing",
};

const QUADRANT_TONE: Record<string, string> = {
  Invest: "blue",
  Moonshot: "gold",
  Harvest: "green",
  Hold: "amber",
};

const URGENCY_TONE: Record<string, string> = {
  bleed: "bleed",
  lag: "blue",
  ceil: "purple",
  risk: "amber",
  talent: "green",
  moon: "gold",
};

export function DashboardUseCases() {
  const { answers, hydrated } = useOnboarding();
  const { setActiveUseCaseId, activeId } = useWorkspaceState();
  const mode = useMode();

  const userTeam = hydrated && answers.dept ? DEPT_TO_TEAM[answers.dept] ?? null : null;

  const { myDept, federation } = useMemo(() => {
    const catalog: AAASummary[] = mode === "real" ? [] : AAA_CATALOG;
    if (!userTeam) {
      return { myDept: [] as AAASummary[], federation: catalog };
    }
    return {
      myDept: catalog.filter((u) => u.team === userTeam),
      federation: catalog.filter((u) => u.team !== userTeam),
    };
  }, [userTeam, mode]);

  if (!hydrated) return null;

  return (
    <>
      {myDept.length > 0 && (
        <section style={{ marginBottom: "var(--space-7)" }}>
          <div className="ws-section-label">
            <span>Your dept · {myDept.length} active</span>
          </div>
          <div className="ws-grid-auto" style={{ marginTop: "var(--space-4)" }}>
            {myDept.map((uc) => (
              <UseCaseCard
                key={uc.id}
                uc={uc}
                active={uc.id === activeId}
                onSelect={() => setActiveUseCaseId(uc.id)}
              />
            ))}
          </div>
        </section>
      )}

      <section style={{ marginBottom: "var(--space-7)" }}>
        <div className="ws-section-label">
          <span>
            {mode === "real"
              ? "Your use cases · 0"
              : myDept.length > 0
                ? `Federation · ${federation.length} recommendations`
                : `All use cases · ${federation.length}`}
          </span>
        </div>
        {federation.length === 0 ? (
          <div
            style={{
              marginTop: "var(--space-4)",
              padding: "var(--space-6)",
              border: "1px dashed var(--border)",
              borderRadius: "var(--r-md)",
              background: "var(--white)",
              color: "var(--t2)",
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            No use cases yet. Head to{" "}
            <Link href="/plan/discover" style={{ color: "var(--blue)", fontWeight: 600 }}>
              Plan / Discover
            </Link>{" "}
            to vibe-code your first one end to end.
          </div>
        ) : (
          <div className="ws-grid-auto" style={{ marginTop: "var(--space-4)" }}>
            {federation.map((uc) => (
              <UseCaseCard
                key={uc.id}
                uc={uc}
                active={uc.id === activeId}
                onSelect={() => setActiveUseCaseId(uc.id)}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function UseCaseCard({
  uc,
  active,
  onSelect,
}: {
  uc: AAASummary;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`ws-card ws-card-pad ws-card-rule${active ? " is-active" : ""}`}
      data-tone={URGENCY_TONE[uc.urgency] ?? "blue"}
      style={{ cursor: "pointer" }}
    >
      <div className="ws-row" style={{ justifyContent: "space-between", gap: "var(--space-3)" }}>
        <span className="ws-badge" data-tone={URGENCY_TONE[uc.urgency] ?? "blue"}>
          {uc.urgencyLabel}
        </span>
        <span
          style={{
            fontFamily: "var(--mono)",
            fontWeight: 600,
            color: "var(--t1)",
            fontSize: 14,
          }}
        >
          {uc.score}
        </span>
      </div>
      <div className="ws-card-title" style={{ marginTop: "var(--space-3)" }}>
        {uc.title}
      </div>
      <div
        style={{
          marginTop: "var(--space-2)",
          color: "var(--t2)",
          fontSize: 12,
          lineHeight: 1.5,
        }}
      >
        {uc.team} · {uc.quadrant}
      </div>
      <div
        style={{
          marginTop: "var(--space-4)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "var(--space-3)",
        }}
      >
        <Stat label="Yr 1" value={uc.yr1Savings} tone="green" />
        <Stat label="Payback" value={uc.paybackMonths} />
        <Stat label="IRR" value={uc.irr} />
      </div>
      <div
        style={{
          marginTop: "var(--space-4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-2)",
        }}
      >
        <CitationsPill sources={uc.sources} />
        {active && (
          <span
            style={{
              fontSize: 11,
              color: "var(--blue)",
              fontWeight: 600,
              fontFamily: "var(--mono)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Active ✓
          </span>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "green" }) {
  return (
    <div>
      <div className="ws-metric-label">{label}</div>
      <div
        style={{
          fontFamily: "var(--mono)",
          fontWeight: 600,
          color: tone === "green" ? "var(--green-d)" : "var(--t1)",
          marginTop: 2,
          fontSize: 13,
        }}
      >
        {value}
      </div>
    </div>
  );
}

const _quad = QUADRANT_TONE; // referenced for future use; keeps import live
void _quad;
