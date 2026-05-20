"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { useMode } from "@/lib/hooks/useMode";
import { AgentPanel, PageHeader, SectionCard } from "../../_components/AgentPanel";
import { AAA_CATALOG, getUseCase } from "@/lib/aaa-catalog";
import { CitationsPill } from "../../_components/Citations";

type InvestResult = {
  financials: {
    yr1Savings: number;
    laborAvoidance: number;
    errorReduction: number;
    implementationCost: number;
    npv3yr: number;
    irr: number;
    paybackMonths: number;
  };
  score: {
    total: number;
    financialReturn: number;
    strategicAlignment: number;
    feasibility: number;
    readiness: number;
    risk: number;
    urgency: number;
  };
  sensitivity: { scenario: string; npv: number; payback: number }[];
  recommendation: string;
};

type Repository = Array<{
  id: string;
  title: string;
  status: string;
  score: number;
  quadrant: string;
  team: string;
  yr1Savings: string;
  paybackMonths: string;
}>;

const QUADRANT_TONE: Record<string, string> = {
  Invest: "blue",
  Moonshot: "gold",
  Harvest: "green",
  Hold: "amber",
};

export default function InvestPage() {
  const router = useRouter();
  const { activeId, setActiveUseCaseId, getDraft } = useWorkspaceState();
  const mode = useMode();
  const [repository, setRepository] = useState<Repository>([]);
  const [loadingRepo, setLoadingRepo] = useState(true);

  const discoverDraft = useMemo(() => getDraft<{ result?: { title?: string } }>("discover"), [getDraft]);
  const researchDraft = useMemo(() => getDraft<{ result?: unknown }>("research"), [getDraft]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/api/use-cases");
        if (res.ok) {
          const data = (await res.json()) as { useCases?: Repository };
          if (alive && data.useCases && data.useCases.length > 0) {
            setRepository(data.useCases);
            return;
          }
        }
      } catch {
        /* fall through to catalog */
      } finally {
        if (alive) setLoadingRepo(false);
      }

      // API empty / unauthenticated → fall back to the AAA catalog in demo
      // mode. In real mode, leave the repository empty so the user only sees
      // what they've built themselves.
      if (!alive) return;
      if (mode === "real") {
        setRepository([]);
        return;
      }
      const catalogRows: Repository = AAA_CATALOG.map((uc) => ({
        id: uc.id,
        title: uc.title,
        status: uc.status,
        score: uc.score,
        quadrant: uc.quadrant,
        team: uc.team,
        yr1Savings: uc.yr1Savings,
        paybackMonths: uc.paybackMonths,
      }));
      setRepository(catalogRows);
    })();
    return () => {
      alive = false;
    };
  }, [mode]);

  return (
    <div className="ws-page">
      <PageHeader
        eyebrow="Plan → Invest"
        title="Build the board-ready case"
        lede="Combines internal signals (Discover) with external benchmarks (Research) into NPV, IRR, payback, sensitivity, and a 6-dimension weighted investment score. Move the strongest case into Design."
      />

      <AgentPanel<InvestResult>
        agent="invest"
        phase="invest"
        inputs={{ useCase: discoverDraft?.result, signals: discoverDraft, benchmarks: researchDraft }}
        buttonLabel="Run Investment Agent"
        emptyHint="No financial case yet. Run the agent to produce the full investment model."
        onComplete={() => router.push("/design/govern")}
        render={(r) => (
          <>
            <SectionCard title="Financials">
              <div className="ws-grid-4">
                <Money label="Year 1 savings" v={r.financials.yr1Savings} tone="green" />
                <Money label="NPV (3yr)" v={r.financials.npv3yr} tone="green" />
                <Pct label="IRR" v={r.financials.irr} />
                <div className="ws-metric">
                  <span className="ws-metric-label">Payback</span>
                  <div className="ws-metric-value">{r.financials.paybackMonths}<span style={{ fontSize: 13, color: "var(--t3)", fontWeight: 400 }}> mo</span></div>
                </div>
              </div>
              <div className="ws-grid-3" style={{ marginTop: "var(--space-4)" }}>
                <Money label="Labour avoidance" v={r.financials.laborAvoidance} />
                <Money label="Error reduction" v={r.financials.errorReduction} />
                <Money label="Implementation cost" v={r.financials.implementationCost} tone="amber" />
              </div>
            </SectionCard>

            <SectionCard title="Investment score">
              <div className="ws-row-4" style={{ alignItems: "baseline", marginBottom: "var(--space-4)" }}>
                <div
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 56,
                    fontWeight: 600,
                    color: "var(--blue)",
                    lineHeight: 1,
                    fontFeatureSettings: "'tnum', 'lnum'",
                  }}
                >
                  {r.score.total}
                </div>
                <div className="ws-metric-label">weighted composite · 0–100</div>
              </div>
              <div className="ws-grid-3" style={{ rowGap: "var(--space-3)" }}>
                <ScoreBar label="Financial return" v={r.score.financialReturn} />
                <ScoreBar label="Strategic alignment" v={r.score.strategicAlignment} />
                <ScoreBar label="Feasibility" v={r.score.feasibility} />
                <ScoreBar label="Readiness" v={r.score.readiness} />
                <ScoreBar label="Risk profile" v={r.score.risk} />
                <ScoreBar label="Urgency" v={r.score.urgency} />
              </div>
            </SectionCard>

            <SectionCard title="Sensitivity">
              <table className="ws-table">
                <thead>
                  <tr>
                    <th>Scenario</th>
                    <th className="ws-num">NPV</th>
                    <th className="ws-num">Payback</th>
                  </tr>
                </thead>
                <tbody>
                  {r.sensitivity.map((s, i) => (
                    <tr key={i}>
                      <td>{s.scenario}</td>
                      <td className="ws-num">${Math.round(s.npv / 1000).toLocaleString()}K</td>
                      <td className="ws-num">{s.payback} mo</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </SectionCard>

            <SectionCard title="Recommendation">
              <p style={{ fontSize: 14, color: "var(--t1)", lineHeight: 1.6 }}>{r.recommendation}</p>
            </SectionCard>
          </>
        )}
      />

      <section style={{ marginTop: "var(--space-7)" }}>
        <div className="ws-section-head">
          <h2 className="ws-h2-serif">Use case repository</h2>
          <span className="ws-eyebrow" style={{ color: "var(--t3)" }}>
            {repository.length} {repository.length === 1 ? "entry" : "entries"}
          </span>
        </div>
        <p style={{ color: "var(--t2)", fontSize: 13, marginBottom: "var(--space-4)" }}>
          Every use case ever generated. Click one to make it active, then progress through Design.
        </p>
        {loadingRepo && <div className="ws-empty">Loading repository…</div>}
        {!loadingRepo && repository.length === 0 && (
          <div className="ws-empty">No saved use cases yet. Generate from onboarding analysis.</div>
        )}
        <div className="ws-grid-auto">
          {repository.map((uc) => {
            const active = uc.id === activeId;
            return (
              <button
                key={uc.id}
                type="button"
                onClick={() => setActiveUseCaseId(uc.id)}
                className={`ws-card ws-card-pad${active ? " is-active" : ""}`}
              >
                <div className="ws-card-caption">
                  {uc.team} · <span className="ws-badge" data-tone={QUADRANT_TONE[uc.quadrant] ?? "blue"} style={{ marginLeft: 4 }}>{uc.quadrant}</span>
                </div>
                <div className="ws-card-title" style={{ marginTop: "var(--space-2)" }}>
                  {uc.title}
                </div>
                <div
                  style={{
                    marginTop: "var(--space-3)",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: "var(--space-3)",
                  }}
                >
                  <div>
                    <div className="ws-metric-label">Score</div>
                    <div style={{ fontFamily: "var(--mono)", fontWeight: 600, color: "var(--t1)", marginTop: 2 }}>
                      {uc.score}
                    </div>
                  </div>
                  <div>
                    <div className="ws-metric-label">Yr 1</div>
                    <div style={{ fontFamily: "var(--mono)", fontWeight: 600, color: "var(--green-d)", marginTop: 2 }}>
                      {uc.yr1Savings}
                    </div>
                  </div>
                  <div>
                    <div className="ws-metric-label">Payback</div>
                    <div style={{ fontFamily: "var(--mono)", fontWeight: 600, color: "var(--t1)", marginTop: 2 }}>
                      {uc.paybackMonths}
                    </div>
                  </div>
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
                  <CitationsPill sources={getUseCase(uc.id)?.sources ?? []} />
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
          })}
        </div>
      </section>
    </div>
  );
}

function Money({ label, v, tone }: { label: string; v: number; tone?: "green" | "amber" }) {
  return (
    <div className="ws-metric">
      <span className="ws-metric-label">{label}</span>
      <div
        className="ws-metric-value"
        data-tone={tone === "green" ? "green" : tone === "amber" ? "amber" : undefined}
      >
        ${Math.round(v / 1000).toLocaleString()}K
      </div>
    </div>
  );
}

function Pct({ label, v }: { label: string; v: number }) {
  return (
    <div className="ws-metric">
      <span className="ws-metric-label">{label}</span>
      <div className="ws-metric-value">{Math.round(v * 100)}%</div>
    </div>
  );
}

function ScoreBar({ label, v }: { label: string; v: number }) {
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 11,
          color: "var(--t2)",
          marginBottom: 4,
        }}
      >
        <span>{label}</span>
        <span style={{ fontFamily: "var(--mono)", color: "var(--t1)", fontWeight: 600 }}>{v}</span>
      </div>
      <div className="ws-progress">
        <div className="ws-progress-fill" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}
