"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { useMode } from "@/lib/hooks/useMode";
import { PageHeader } from "../../_components/AgentPanel";
import { getMockResponse } from "@/app/api/agent/mocks";
import { AAA_CATALOG, getDefaultProblem, getUseCase, type AAASummary } from "@/lib/aaa-catalog";
import { Citations, CitationsPill } from "../../_components/Citations";
import styles from "./discover.module.css";

const URGENCY_TONE: Record<string, string> = {
  bleed: "bleed",
  lag: "blue",
  ceil: "purple",
  risk: "amber",
  talent: "green",
  moon: "gold",
};

type DiscoverResult = {
  title: string;
  objective: string;
  extractedSignals: Array<{
    tat?: string;
    reworkRate?: string;
    volume?: string;
    caseCost?: string;
    regulatory?: string[];
    headcount?: string;
  }>;
  quadrant: "Invest" | "Moonshot" | "Harvest" | "Hold";
  quadrantReasoning: string;
  preliminaryFinancials: { yr1SavingsRange: string; paybackEstimate: string };
};

type Draft = {
  problemStatement: string;
  title?: string;
  result?: DiscoverResult;
};

const QUADRANT_TONE: Record<DiscoverResult["quadrant"], string> = {
  Invest: "blue",
  Moonshot: "gold",
  Harvest: "green",
  Hold: "amber",
};

export default function DiscoverPage() {
  const router = useRouter();
  const { activeId, getDraft, setDraft, markPhaseComplete, setActiveUseCaseId } = useWorkspaceState();

  const [problem, setProblem] = useState("");
  const [result, setResult] = useState<DiscoverResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const draft = getDraft<Draft>("discover");
    if (draft && (draft.problemStatement || draft.result)) {
      setProblem(draft.problemStatement ?? "");
      if (draft.result) setResult(draft.result);
      return;
    }
    const defaultProblem = getDefaultProblem(activeId);
    setProblem(defaultProblem);
    try {
      const mock = getMockResponse("discover", {
        problemStatement: defaultProblem,
        useCaseId: activeId,
      }) as DiscoverResult;
      setResult(mock);
    } catch {
      /* swallow */
    }
  }, [getDraft, activeId]);

  const persistDraft = useCallback(
    (next: Partial<Draft>) => {
      setDraft<Draft>("discover", {
        problemStatement: problem,
        title: result?.title,
        result: result ?? undefined,
        ...next,
      });
    },
    [problem, result, setDraft]
  );

  const run = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      let id = activeId;
      if (!id) {
        id = `uc_${crypto.randomUUID().slice(0, 12)}`;
        setActiveUseCaseId(id);
      }
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          agent: "discover",
          useCaseId: id,
          inputs: { problemStatement: problem },
        }),
      });
      if (!res.ok) throw new Error(`Agent failed: ${res.status}`);
      const data: DiscoverResult = await res.json();
      setResult(data);
      persistDraft({ result: data, title: data.title });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setBusy(false);
    }
  }, [activeId, problem, persistDraft, setActiveUseCaseId]);

  const completeAndContinue = useCallback(() => {
    persistDraft({});
    markPhaseComplete("discover");
    router.push("/plan/research");
  }, [persistDraft, markPhaseComplete, router]);

  return (
    <div className="ws-page">
      <PageHeader
        eyebrow="Plan → Discover"
        title="Turn pain into a structured use case"
        lede="Describe an operational problem in plain language. The Discover Agent extracts signals (TAT, volume, cost, regulatory context), places it on the investment quadrant, and drafts a preliminary financial estimate."
      />

      <div className={styles.split}>
        <section className="ws-stack-3">
          <label className="ws-label" htmlFor="problem">
            Operational problem
          </label>
          <textarea
            id="problem"
            className="ws-textarea"
            value={problem}
            onChange={(e) => {
              setProblem(e.target.value);
              persistDraft({ problemStatement: e.target.value });
            }}
            placeholder="e.g. Our Round Rock dispatch team handles 2.4M roadside calls/yr at $83 Cost-per-Call manual. Average handle time 9.4 min, 18% redispatch rate due to wrong VIN/location. Volume spikes 3-4× during Texas summer heatwaves — towing payouts crush our quarterly budget. We need autonomous triage like AAA Washington and ACG have rolled out…"
            rows={14}
          />
          <div className="ws-row">
            <button
              type="button"
              className="ws-btn ws-btn-primary"
              onClick={run}
              disabled={!problem.trim() || busy}
            >
              {busy ? "Analysing…" : "Run Discover Agent"}
            </button>
            {result && (
              <button type="button" className="ws-btn ws-btn-ghost" onClick={completeAndContinue}>
                Continue to Research →
              </button>
            )}
          </div>
          {error && <div className="ws-alert" data-tone="error">{error}</div>}
        </section>

        <aside>
          <div className="ws-card">
            <div className="ws-card-head">
              <span className="ws-card-head-title">Live intelligence</span>
              {result && (
                <span className="ws-badge" data-tone="blue" style={{ fontFamily: "var(--mono)" }}>
                  Active
                </span>
              )}
            </div>
            {!result && (
              <div className="ws-empty" style={{ padding: "var(--space-6) var(--space-4)" }}>
                Signals will appear here as the agent processes your input.
              </div>
            )}
            {result && (
              <div>
                <ResultRow label="Title">
                  <div style={{ fontFamily: "var(--serif)", fontSize: 17, color: "var(--t1)", lineHeight: 1.2 }}>
                    {result.title}
                  </div>
                </ResultRow>
                <ResultRow label="Objective">
                  <div style={{ fontSize: 13, color: "var(--t2)", lineHeight: 1.55 }}>{result.objective}</div>
                </ResultRow>
                <ResultRow label="Quadrant">
                  <span className="ws-badge" data-tone={QUADRANT_TONE[result.quadrant]}>
                    {result.quadrant}
                  </span>
                  <div style={{ fontSize: 12, color: "var(--t2)", marginTop: 6, lineHeight: 1.5 }}>
                    {result.quadrantReasoning}
                  </div>
                </ResultRow>
                <ResultRow label="Signals">
                  <div className="ws-chips">
                    {result.extractedSignals.flatMap((s, i) => [
                      s.tat && <span key={`tat-${i}`} className="ws-chip">TAT {s.tat}</span>,
                      s.reworkRate && <span key={`rew-${i}`} className="ws-chip">Rework {s.reworkRate}</span>,
                      s.volume && <span key={`vol-${i}`} className="ws-chip">Vol {s.volume}</span>,
                      s.caseCost && <span key={`cost-${i}`} className="ws-chip">Cost {s.caseCost}</span>,
                      s.headcount && <span key={`hc-${i}`} className="ws-chip">Team {s.headcount}</span>,
                      ...(s.regulatory ?? []).map((r, j) => (
                        <span key={`reg-${i}-${j}`} className="ws-chip" data-tone="amber">
                          {r}
                        </span>
                      )),
                    ]).filter(Boolean)}
                  </div>
                </ResultRow>
                <ResultRow label="Financials">
                  <div className="ws-stack-2">
                    <div>
                      <span className="ws-metric-label">Yr 1 savings</span>
                      <div style={{ fontFamily: "var(--mono)", fontWeight: 600, color: "var(--green-d)", fontSize: 15 }}>
                        {result.preliminaryFinancials.yr1SavingsRange}
                      </div>
                    </div>
                    <div>
                      <span className="ws-metric-label">Payback</span>
                      <div style={{ fontFamily: "var(--mono)", fontWeight: 600, color: "var(--t1)", fontSize: 15 }}>
                        {result.preliminaryFinancials.paybackEstimate}
                      </div>
                    </div>
                  </div>
                </ResultRow>
                <ActiveSources activeId={activeId} />
              </div>
            )}
          </div>
        </aside>
      </div>

      <DiscoveredUseCases activeId={activeId} setActiveUseCaseId={setActiveUseCaseId} />
    </div>
  );
}

function DiscoveredUseCases({
  activeId,
  setActiveUseCaseId,
}: {
  activeId: string | null;
  setActiveUseCaseId: (id: string | null) => void;
}) {
  const mode = useMode();
  const catalog: AAASummary[] = mode === "real" ? [] : AAA_CATALOG;

  return (
    <section style={{ marginTop: "var(--space-7)" }}>
      <div className="ws-section-label">
        <span>
          {mode === "real"
            ? "Discovered use cases · 0 (real mode)"
            : `Discovered use cases · ${catalog.length} across the federation`}
        </span>
      </div>
      <p
        style={{
          color: "var(--t2)",
          fontSize: 13,
          marginTop: "var(--space-3)",
          marginBottom: "var(--space-4)",
          maxWidth: 640,
          lineHeight: 1.55,
        }}
      >
        {mode === "real"
          ? "No use cases yet. Describe a problem above and Discover Agent will turn it into one."
          : "Every use case the federation has surfaced through Discover — across all six operating areas. Click one to make it the active use case; the live intelligence panel above and every downstream phase will re-populate."}
      </p>
      {catalog.length > 0 && (
        <div className="ws-grid-auto">
          {catalog.map((uc) => (
            <DiscoveredCard
              key={uc.id}
              uc={uc}
              active={uc.id === activeId}
              onSelect={() => setActiveUseCaseId(uc.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function DiscoveredCard({
  uc,
  active,
  onSelect,
}: {
  uc: AAASummary;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`ws-card ws-card-pad ws-card-rule${active ? " is-active" : ""}`}
      data-tone={URGENCY_TONE[uc.urgency] ?? "blue"}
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
        <StatTile label="Yr 1" value={uc.yr1Savings} tone="green" />
        <StatTile label="Payback" value={uc.paybackMonths} />
        <StatTile label="IRR" value={uc.irr} />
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
    </button>
  );
}

function StatTile({ label, value, tone }: { label: string; value: string; tone?: "green" }) {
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

function ResultRow({ label, children, last }: { label: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "100px 1fr",
        gap: "var(--space-3)",
        padding: "var(--space-3) var(--space-5)",
        borderBottom: last ? "none" : "1px solid var(--border-l)",
      }}
    >
      <div className="ws-metric-label" style={{ paddingTop: 2 }}>
        {label}
      </div>
      <div>{children}</div>
    </div>
  );
}

function ActiveSources({ activeId }: { activeId: string | null }) {
  const uc = getUseCase(activeId);
  if (!uc || !uc.sources || uc.sources.length === 0) return null;
  return (
    <div
      style={{
        padding: "var(--space-4) var(--space-5)",
        borderTop: "1px solid var(--border-l)",
        background: "var(--muted2)",
      }}
    >
      <Citations sources={uc.sources} title="Sources for this use case" compact />
    </div>
  );
}
