"use client";

import { useMemo } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { AgentPanel, PageHeader, SectionCard } from "../../_components/AgentPanel";

type BuildResult = {
  businessBlueprint: { trigger: string; steps: { lane: string; step: string }[]; outputs: string[] };
  technicalBlueprint: {
    agents: { name: string; type: string; status: string; rationale: string }[];
    tools: { name: string; type: string; status: string }[];
    models: { name: string; provider: string; rationale: string }[];
    dataFlow: string;
  };
  gaps: string[];
};

export default function BuildPage() {
  const { getDraft } = useWorkspaceState();
  const discover = useMemo(() => getDraft<{ result?: unknown }>("discover"), [getDraft]);

  return (
    <>
      <PageHeader
        eyebrow="Design → Build"
        title="Business + technical blueprint"
        lede="The Architecture Agent produces a swim-lane process flow, a technical agent/tool/model selection, and flags gaps where new components must be built vs reused from the registry."
      />

      <AgentPanel<BuildResult>
        agent="architecture"
        phase="build"
        inputs={{ useCase: discover?.result }}
        buttonLabel="Run Architecture Agent"
        emptyHint="No architecture yet. Run the agent to produce blueprints and component selection."
        render={(r) => (
          <>
            <SectionCard title="Business blueprint">
              <div style={{ fontSize: 13, color: "var(--t2)", marginBottom: "var(--space-3)" }}>
                <span className="ws-metric-label" style={{ marginRight: 8 }}>Trigger</span>
                {r.businessBlueprint.trigger}
              </div>
              <ol style={{ paddingLeft: 0, listStyle: "none", margin: 0 }}>
                {r.businessBlueprint.steps.map((s, i) => (
                  <li
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "140px 32px 1fr",
                      gap: "var(--space-3)",
                      padding: "var(--space-2) 0",
                      borderTop: i === 0 ? "none" : "1px solid var(--border-l)",
                      fontSize: 13,
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 10,
                        fontFamily: "var(--mono)",
                        color: "var(--t3)",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        fontWeight: 600,
                      }}
                    >
                      {s.lane}
                    </span>
                    <span
                      style={{
                        color: "var(--blue)",
                        fontWeight: 600,
                        fontFamily: "var(--mono)",
                        fontSize: 13,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ color: "var(--t1)", lineHeight: 1.55 }}>{s.step}</span>
                  </li>
                ))}
              </ol>
              <div style={{ marginTop: "var(--space-3)", fontSize: 12, color: "var(--t2)" }}>
                <span className="ws-metric-label" style={{ marginRight: 8 }}>Outputs</span>
                {r.businessBlueprint.outputs.join(" · ")}
              </div>
            </SectionCard>

            <SectionCard title="Technical blueprint — Agents">
              {r.technicalBlueprint.agents.map((a, i) => (
                <div
                  key={i}
                  style={{
                    padding: "var(--space-3) 0",
                    borderTop: i === 0 ? "none" : "1px solid var(--border-l)",
                    fontSize: 13,
                    display: "grid",
                    gridTemplateColumns: "1fr 100px 90px",
                    gap: "var(--space-3)",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <strong style={{ color: "var(--t1)" }}>{a.name}</strong>
                    <div style={{ color: "var(--t2)", fontSize: 12, marginTop: 2, lineHeight: 1.5 }}>
                      {a.rationale}
                    </div>
                  </div>
                  <span className="ws-chip" data-tone="muted">{a.type}</span>
                  <StatusTag status={a.status} />
                </div>
              ))}
            </SectionCard>

            <SectionCard title="Tools">
              {r.technicalBlueprint.tools.map((t, i) => (
                <div
                  key={i}
                  style={{
                    padding: "var(--space-2) 0",
                    borderTop: i === 0 ? "none" : "1px solid var(--border-l)",
                    fontSize: 13,
                    display: "grid",
                    gridTemplateColumns: "1fr 120px 90px",
                    gap: "var(--space-3)",
                    alignItems: "center",
                  }}
                >
                  <strong style={{ color: "var(--t1)" }}>{t.name}</strong>
                  <span className="ws-chip" data-tone="muted">{t.type}</span>
                  <StatusTag status={t.status} />
                </div>
              ))}
            </SectionCard>

            <SectionCard title="Models">
              {r.technicalBlueprint.models.map((m, i) => (
                <div
                  key={i}
                  style={{
                    padding: "var(--space-2) 0",
                    borderTop: i === 0 ? "none" : "1px solid var(--border-l)",
                    fontSize: 13,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <strong style={{ color: "var(--t1)" }}>{m.name}</strong>
                    <span
                      style={{
                        color: "var(--t3)",
                        fontSize: 11,
                        fontFamily: "var(--mono)",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {m.provider}
                    </span>
                  </div>
                  <div style={{ color: "var(--t2)", fontSize: 12, marginTop: 4, lineHeight: 1.5 }}>
                    {m.rationale}
                  </div>
                </div>
              ))}
              <div className="ws-alert" data-tone="info" style={{ marginTop: "var(--space-3)" }}>
                <span>
                  <strong>Data flow:</strong> {r.technicalBlueprint.dataFlow}
                </span>
              </div>
            </SectionCard>

            {r.gaps.length > 0 && (
              <SectionCard title="Gaps — needs build">
                <ul style={{ paddingLeft: 18, color: "var(--amber)", fontSize: 13 }}>
                  {r.gaps.map((g, i) => (
                    <li key={i} style={{ padding: "var(--space-1) 0" }}>{g}</li>
                  ))}
                </ul>
              </SectionCard>
            )}
          </>
        )}
      />
    </>
  );
}

function StatusTag({ status }: { status: string }) {
  const reuse = status === "reuse";
  return (
    <span className="ws-badge" data-tone={reuse ? "green" : "amber"}>
      {reuse ? "♻ reuse" : "+ build"}
    </span>
  );
}
