"use client";

import { useMemo } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { AgentPanel, PageHeader, SectionCard } from "../../_components/AgentPanel";
import { getUseCase } from "@/lib/aaa-catalog";
import { getDepartment } from "../../_components/DepartmentSelect";

type ResearchResult = {
  benchmarks: { claim: string; source: string; year: number; relevance: number }[];
  peerAdoption: { rate: string; leaders: string[]; maturityNote: string };
  competitive: { competitor: string; status: string }[];
  regulatory: { regulation: string; tailwindOrHeadwind: string; note: string }[];
  marketSizing: { tam: string; sam: string; som: string };
};

const SOURCE_TYPE: Record<string, { tone: string; label: string }> = {
  capacity: { tone: "blue", label: "Vendor" },
  dxc: { tone: "blue", label: "Vendor" },
  salesforce: { tone: "blue", label: "Vendor" },
  darktrace: { tone: "blue", label: "Vendor" },
  netsuite: { tone: "blue", label: "Vendor" },
  csaa: { tone: "purple", label: "Internal" },
  federation: { tone: "purple", label: "Internal" },
  aaa: { tone: "purple", label: "Internal" },
  mckinsey: { tone: "green", label: "Research" },
  forrester: { tone: "green", label: "Research" },
  gartner: { tone: "green", label: "Research" },
  idc: { tone: "green", label: "Research" },
  ibm: { tone: "green", label: "Research" },
};

function inferSourceType(source: string): { tone: string; label: string } {
  const lower = source.toLowerCase();
  for (const key of Object.keys(SOURCE_TYPE)) {
    if (lower.includes(key)) return SOURCE_TYPE[key];
  }
  return { tone: "muted", label: "Reference" };
}

export default function ResearchPage() {
  const { getDraft, activeId } = useWorkspaceState();
  const discoverDraft = useMemo(
    () => getDraft<{ result?: { title?: string; objective?: string } }>("discover"),
    [getDraft]
  );

  return (
    <div className="ws-page">
      <PageHeader
        eyebrow="Plan → Research"
        title="Validate against the market"
        lede="The Research Agent pulls federation peer data, vendor case studies, independent research (McKinsey · Forrester · Gartner · IDC · IBM) and regulatory context — so the investment case is grounded in evidence, not opinion."
      />

      <AgentPanel<ResearchResult>
        agent="research"
        phase="research"
        inputs={{ useCase: discoverDraft?.result, domain: "Enterprise operations" }}
        buttonLabel="Run Research Agent"
        emptyHint="No research yet. Run the agent to pull benchmarks, peer data, and regulatory context."
        render={(r) => (
          <>
            <PeerProofHero
              leaders={r.peerAdoption.leaders}
              rate={r.peerAdoption.rate}
              useCaseTitle={getUseCase(activeId)?.title ?? "this use case"}
            />

            <SectionCard title="Federation maturity ladder">
              <FederationLadder leaders={r.peerAdoption.leaders} />
              <p style={{ color: "var(--t2)", marginTop: "var(--space-4)", fontSize: 13, lineHeight: 1.55 }}>
                {r.peerAdoption.maturityNote}
              </p>
            </SectionCard>

            <SectionCard title={`Benchmarks · ${r.benchmarks.length} cited`}>
              <BenchmarkList items={r.benchmarks} />
            </SectionCard>

            <SectionCard title="Competitive landscape">
              <CompetitiveList items={r.competitive} />
            </SectionCard>

            <SectionCard title="Regulatory landscape">
              <RegulatoryList items={r.regulatory} />
            </SectionCard>

            <SectionCard title="Market sizing">
              <MarketFunnel
                tam={r.marketSizing.tam}
                sam={r.marketSizing.sam}
                som={r.marketSizing.som}
              />
            </SectionCard>

            <RecommendationFooter
              useCase={getUseCase(activeId)?.title ?? "this use case"}
              rate={r.peerAdoption.rate}
            />
          </>
        )}
      />
    </div>
  );
}

/* ─── Peer-proof hero band ───────────────────────────────────── */

function PeerProofHero({
  leaders,
  rate,
  useCaseTitle,
}: {
  leaders: string[];
  rate: string;
  useCaseTitle: string;
}) {
  const youCount = leaders.length;
  const dept = typeof window !== "undefined" ? getDepartment() : "AAA Texas";
  return (
    <div
      className="ws-card ws-card-pad-lg"
      style={{
        background:
          "linear-gradient(135deg, rgba(1,67,255,0.06), rgba(32,206,254,0.06) 60%, var(--white))",
        borderColor: "var(--blue-dim2)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "var(--space-5)",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: "var(--mono)",
            fontSize: 64,
            fontWeight: 600,
            color: "var(--blue)",
            lineHeight: 1,
            letterSpacing: "-0.03em",
            fontFeatureSettings: "'tnum','lnum'",
          }}
        >
          {youCount}
        </div>
        <div style={{ minWidth: 0 }}>
          <div className="ws-card-caption" style={{ color: "var(--blue)" }}>
            Federation peer proof
          </div>
          <h3
            style={{
              fontFamily: "var(--serif)",
              fontSize: 24,
              lineHeight: 1.2,
              color: "var(--t1)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              marginTop: 4,
            }}
          >
            {youCount} federation peers have already deployed {useCaseTitle}.
            <br />
            <span style={{ color: "var(--t2)" }}>{dept} hasn't.</span>
          </h3>
          <div
            style={{
              marginTop: "var(--space-3)",
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              alignItems: "center",
            }}
          >
            {leaders.slice(0, 5).map((l) => (
              <span key={l} className="ws-chip" data-tone="blue">
                {l}
              </span>
            ))}
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: 11,
                color: "var(--t3)",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginLeft: "var(--space-2)",
              }}
            >
              · {rate}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Federation maturity ladder ─────────────────────────────── */

const MATURITY_STAGES = [
  { key: "exploring", label: "Exploring" },
  { key: "piloting", label: "Piloting" },
  { key: "deploying", label: "Deploying" },
  { key: "scaling", label: "Scaling" },
  { key: "optimizing", label: "Optimizing" },
] as const;

function FederationLadder({ leaders }: { leaders: string[] }) {
  // Each "leader" passed in is treated as a deployed peer. We distribute them
  // across stages 3–5 (Deploying → Scaling → Optimizing) and plot the user
  // ("You · AAA Texas") at stage 1 (Exploring) so the gap is visible.
  const dept = typeof window !== "undefined" ? getDepartment() : "AAA Texas";

  const peers: { name: string; stage: number; isYou: boolean }[] = [
    { name: `You · ${dept}`, stage: 0, isYou: true },
    ...leaders.map((name, i) => ({
      name,
      stage: i === 0 ? 4 : i === 1 ? 4 : i === 2 ? 3 : i === 3 ? 3 : 2,
      isYou: false,
    })),
  ];

  return (
    <div className="ws-stack-4">
      {/* Stage labels */}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${MATURITY_STAGES.length}, 1fr)` }}>
        {MATURITY_STAGES.map((s) => (
          <div
            key={s.key}
            style={{
              fontSize: 10,
              fontFamily: "var(--mono)",
              color: "var(--t3)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            {s.label}
          </div>
        ))}
      </div>

      {/* Connector rail */}
      <div style={{ position: "relative", height: 4, marginTop: 6 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, var(--border) 0%, var(--border) 100%)",
            borderRadius: "var(--r-pill)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: `${(Math.max(...peers.map((p) => p.stage)) / 4) * 100}%`,
            background: "linear-gradient(90deg, var(--blue), var(--cyan))",
            borderRadius: "var(--r-pill)",
            opacity: 0.4,
          }}
        />
      </div>

      {/* Peer rows */}
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
        {peers.map((p) => (
          <li
            key={p.name}
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${MATURITY_STAGES.length}, 1fr)`,
              alignItems: "center",
            }}
          >
            {MATURITY_STAGES.map((_s, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "center", padding: "6px 0" }}>
                {i === p.stage && (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "4px 10px",
                      borderRadius: "var(--r-pill)",
                      background: p.isYou ? "var(--blue)" : "var(--white)",
                      color: p.isYou ? "var(--white)" : "var(--t1)",
                      border: `1px solid ${p.isYou ? "var(--blue)" : "var(--border)"}`,
                      fontSize: 12,
                      fontWeight: 600,
                      fontFamily: "var(--sans)",
                      whiteSpace: "nowrap",
                      boxShadow: p.isYou ? "0 4px 12px rgba(1,67,255,0.25)" : "none",
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "var(--r-pill)",
                        background: p.isYou ? "var(--white)" : "var(--green)",
                        flexShrink: 0,
                      }}
                    />
                    {p.name}
                  </span>
                )}
              </div>
            ))}
          </li>
        ))}
      </ul>

      {/* Gap callout */}
      <div
        style={{
          padding: "var(--space-3) var(--space-4)",
          background: "var(--amber-bg)",
          borderRadius: "var(--r-sm)",
          borderLeft: "3px solid var(--amber)",
          fontSize: 13,
          color: "var(--t1)",
          lineHeight: 1.55,
          marginTop: "var(--space-2)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--mono)",
            fontSize: 10,
            fontWeight: 700,
            color: "var(--amber)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginRight: "var(--space-2)",
          }}
        >
          Gap
        </span>
        4 maturity stages behind the federation leader · ~24 months of cumulative effort already proven inside AAA.
      </div>
    </div>
  );
}

/* ─── Benchmarks with relevance bars ─────────────────────────── */

function BenchmarkList({
  items,
}: {
  items: { claim: string; source: string; year: number; relevance: number }[];
}) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
      {items.map((b, i) => {
        const sType = inferSourceType(b.source);
        const pct = Math.round(b.relevance * 100);
        return (
          <li
            key={i}
            style={{
              padding: "var(--space-3) 0",
              borderBottom: i === items.length - 1 ? "none" : "1px solid var(--border-l)",
              display: "grid",
              gridTemplateColumns: "1fr 180px",
              gap: "var(--space-4)",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: 13.5, color: "var(--t1)", lineHeight: 1.55, marginBottom: 6 }}>
                {b.claim}
              </div>
              <div className="ws-row" style={{ gap: "var(--space-2)" }}>
                <span className="ws-badge" data-tone={sType.tone}>
                  {sType.label}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: "var(--t3)",
                    fontFamily: "var(--mono)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  {b.source} · {b.year}
                </span>
              </div>
            </div>
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 10,
                  fontFamily: "var(--mono)",
                  color: "var(--t3)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  fontWeight: 600,
                  marginBottom: 4,
                }}
              >
                <span>Relevance</span>
                <span style={{ color: "var(--t1)" }}>{pct}%</span>
              </div>
              <div className="ws-progress">
                <div
                  className="ws-progress-fill"
                  data-tone={pct >= 90 ? "green" : pct >= 70 ? "blue" : "amber"}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ─── Competitive landscape with deployment timing ───────────── */

function CompetitiveList({ items }: { items: { competitor: string; status: string }[] }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((c, i) => {
        const isDeployed = /deploy|live|active/i.test(c.status);
        const isPilot = /pilot|trial|test/i.test(c.status);
        const tone = isDeployed ? "amber" : isPilot ? "blue" : "muted";
        return (
          <li
            key={i}
            style={{
              padding: "var(--space-3) 0",
              borderBottom: i === items.length - 1 ? "none" : "1px solid var(--border-l)",
              display: "grid",
              gridTemplateColumns: "200px 1fr auto",
              gap: "var(--space-4)",
              alignItems: "center",
            }}
          >
            <strong style={{ color: "var(--t1)", fontSize: 14 }}>{c.competitor}</strong>
            <span style={{ color: "var(--t2)", fontSize: 13, lineHeight: 1.5 }}>{c.status}</span>
            <span className="ws-badge" data-tone={tone}>
              {isDeployed ? "Deployed" : isPilot ? "Pilot" : "Manual"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/* ─── Regulatory with directional arrows ─────────────────────── */

function RegulatoryList({
  items,
}: {
  items: { regulation: string; tailwindOrHeadwind: string; note: string }[];
}) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((reg, i) => {
        const isTailwind = reg.tailwindOrHeadwind === "tailwind";
        return (
          <li
            key={i}
            style={{
              padding: "var(--space-3) 0",
              borderBottom: i === items.length - 1 ? "none" : "1px solid var(--border-l)",
              display: "grid",
              gridTemplateColumns: "44px 1fr",
              gap: "var(--space-4)",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "var(--r-sm)",
                background: isTailwind ? "var(--green-bg)" : "var(--amber-bg)",
                color: isTailwind ? "var(--green-d)" : "var(--amber)",
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
              }}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                {isTailwind ? (
                  <path
                    d="M8 13V3M3.5 7.5L8 3l4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <path
                    d="M8 3v10M3.5 8.5L8 13l4.5-4.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </svg>
            </div>
            <div>
              <div className="ws-row" style={{ gap: "var(--space-2)" }}>
                <strong style={{ color: "var(--t1)", fontSize: 14 }}>{reg.regulation}</strong>
                <span
                  className="ws-badge"
                  data-tone={isTailwind ? "green" : "amber"}
                  style={{ textTransform: "uppercase" }}
                >
                  {reg.tailwindOrHeadwind}
                </span>
              </div>
              <div style={{ color: "var(--t2)", marginTop: 4, fontSize: 13, lineHeight: 1.55 }}>
                {reg.note}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ─── Market sizing funnel ───────────────────────────────────── */

function parseMagnitude(v: string): number {
  // Approximate parser: $2.1B → 2100, $320M → 320, $48M → 48.
  const num = parseFloat(v.replace(/[^0-9.]/g, ""));
  if (Number.isNaN(num)) return 0;
  if (/b/i.test(v)) return num * 1000;
  return num;
}

function MarketFunnel({ tam, sam, som }: { tam: string; sam: string; som: string }) {
  const tNum = parseMagnitude(tam);
  const sNum = parseMagnitude(sam);
  const oNum = parseMagnitude(som);
  const max = Math.max(tNum, sNum, oNum, 1);

  const rows: { label: string; sub: string; value: string; pct: number; tone: string }[] = [
    { label: "TAM", sub: "Total addressable", value: tam, pct: (tNum / max) * 100, tone: "blue" },
    { label: "SAM", sub: "Serviceable addressable", value: sam, pct: (sNum / max) * 100, tone: "purple" },
    { label: "SOM", sub: "Year-1 capturable", value: som, pct: (oNum / max) * 100, tone: "green" },
  ];

  return (
    <div className="ws-stack-3">
      {rows.map((r) => (
        <div key={r.label} style={{ display: "grid", gridTemplateColumns: "80px 1fr 110px", gap: "var(--space-3)", alignItems: "center" }}>
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "var(--t1)",
                fontFamily: "var(--mono)",
                letterSpacing: "0.06em",
              }}
            >
              {r.label}
            </div>
            <div
              style={{
                fontSize: 10,
                color: "var(--t3)",
                marginTop: 2,
                lineHeight: 1.3,
              }}
            >
              {r.sub}
            </div>
          </div>
          <div
            style={{
              height: 28,
              background: "var(--muted)",
              borderRadius: "var(--r-sm)",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <div
              style={{
                width: `${r.pct}%`,
                height: "100%",
                background:
                  r.tone === "blue"
                    ? "linear-gradient(90deg, var(--blue), var(--cyan))"
                    : r.tone === "purple"
                    ? "linear-gradient(90deg, var(--purple), #B07EFF)"
                    : "linear-gradient(90deg, var(--green-d), var(--green))",
                borderRadius: "var(--r-sm)",
                animation: "barGrow 800ms var(--ease)",
              }}
            />
          </div>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontWeight: 600,
              fontSize: 16,
              color: "var(--t1)",
              textAlign: "right",
              fontFeatureSettings: "'tnum','lnum'",
            }}
          >
            {r.value}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Recommendation footer ──────────────────────────────────── */

function RecommendationFooter({ useCase, rate }: { useCase: string; rate: string }) {
  return (
    <div
      style={{
        marginTop: "var(--space-3)",
        padding: "var(--space-5)",
        background: "var(--blue-dim)",
        border: "1px solid var(--blue-dim2)",
        borderRadius: "var(--r-md)",
      }}
    >
      <div className="ws-row" style={{ alignItems: "flex-start", gap: "var(--space-4)" }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "var(--r-sm)",
            background: "var(--blue)",
            color: "var(--white)",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
            fontFamily: "var(--mono)",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          →
        </div>
        <div style={{ flex: 1 }}>
          <div
            className="ws-card-caption"
            style={{ color: "var(--blue)", marginBottom: 2 }}
          >
            What this means · Recommendation
          </div>
          <div
            style={{
              fontFamily: "var(--serif)",
              fontSize: 18,
              color: "var(--t1)",
              lineHeight: 1.35,
              letterSpacing: "-0.01em",
            }}
          >
            Move {useCase} into the investment case now.
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 13,
              color: "var(--t2)",
              lineHeight: 1.55,
            }}
          >
            Federation peers have already proven the architecture · {rate.toLowerCase()} ·
            every quarter waiting compounds the gap. Plan → Invest is one click away.
          </div>
        </div>
      </div>
    </div>
  );
}
