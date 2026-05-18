"use client";

import { useMemo } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { AgentPanel, PageHeader, SectionCard } from "../../_components/AgentPanel";

type GovernResult = {
  registryMatch: { found: boolean; matchedId?: string; similarity?: number };
  complianceChecklist: { step: string; owner: string; regulation: string; status: string }[];
  risks: { risk: string; likelihood: string; impact: string; mitigation: string }[];
  guardrails: { name: string; rule: string; enforcement: string }[];
  dataResidency: string;
  humanInTheLoop: string;
};

export default function GovernPage() {
  const { getDraft } = useWorkspaceState();
  const discover = useMemo(() => getDraft<{ result?: unknown }>("discover"), [getDraft]);

  return (
    <>
      <PageHeader
        eyebrow="Design → Govern"
        title="Compliance, risk, and guardrails"
        lede="The Governance Agent checks the registry for matches, generates a step-by-step compliance plan, identifies risks with mitigations, and recommends the guardrails the agent architecture must enforce."
      />

      <AgentPanel<GovernResult>
        agent="govern"
        phase="govern"
        inputs={{ useCase: discover?.result, regulatory: ["GDPR", "EU AI Act"] }}
        buttonLabel="Run Governance Agent"
        emptyHint="No governance plan yet. Run the agent to produce the compliance checklist, risk register, and guardrails."
        render={(r) => (
          <>
            <SectionCard title="Registry match">
              {r.registryMatch.found ? (
                <div className="ws-alert" data-tone="info">
                  <span>
                    Existing entry found — link to <strong>{r.registryMatch.matchedId}</strong>{" "}
                    <span style={{ fontFamily: "var(--mono)", color: "var(--t3)" }}>
                      ({Math.round((r.registryMatch.similarity ?? 0) * 100)}% similar)
                    </span>
                  </span>
                </div>
              ) : (
                <div style={{ fontSize: 13, color: "var(--t2)" }}>
                  No existing registry entry matched. A new entry will be created.
                </div>
              )}
            </SectionCard>

            <SectionCard title="Compliance checklist">
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {r.complianceChecklist.map((c, i) => (
                  <li
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "20px 1fr 140px 120px",
                      gap: "var(--space-3)",
                      padding: "var(--space-3) 0",
                      borderBottom: i === r.complianceChecklist.length - 1 ? "none" : "1px solid var(--border-l)",
                      fontSize: 13,
                      alignItems: "center",
                    }}
                  >
                    <input type="checkbox" disabled />
                    <span style={{ color: "var(--t1)" }}>{c.step}</span>
                    <span
                      style={{
                        fontSize: 11,
                        color: "var(--t3)",
                        fontFamily: "var(--mono)",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {c.regulation}
                    </span>
                    <span className="ws-badge" data-tone="blue">
                      {c.owner}
                    </span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard title="Risk register">
              <table className="ws-table">
                <thead>
                  <tr>
                    <th>Risk</th>
                    <th style={{ width: 90 }}>Likelihood</th>
                    <th style={{ width: 90 }}>Impact</th>
                    <th>Mitigation</th>
                  </tr>
                </thead>
                <tbody>
                  {r.risks.map((rk, i) => (
                    <tr key={i}>
                      <td>{rk.risk}</td>
                      <td><span className="ws-badge" data-tone={tone(rk.likelihood)}>{rk.likelihood}</span></td>
                      <td><span className="ws-badge" data-tone={tone(rk.impact)}>{rk.impact}</span></td>
                      <td style={{ color: "var(--t2)" }}>{rk.mitigation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </SectionCard>

            <SectionCard title="Guardrails">
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {r.guardrails.map((g, i) => (
                  <li
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "180px 1fr 90px",
                      gap: "var(--space-3)",
                      padding: "var(--space-3) 0",
                      borderBottom: i === r.guardrails.length - 1 ? "none" : "1px solid var(--border-l)",
                      fontSize: 13,
                    }}
                  >
                    <strong style={{ color: "var(--t1)" }}>{g.name}</strong>
                    <span style={{ color: "var(--t2)", lineHeight: 1.5 }}>{g.rule}</span>
                    <span
                      className="ws-badge"
                      data-tone={g.enforcement === "block" ? "red" : g.enforcement === "warn" ? "amber" : "muted"}
                    >
                      {g.enforcement}
                    </span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard title="Data handling">
              <div className="ws-grid-2">
                <div>
                  <div className="ws-metric-label">Data residency</div>
                  <div style={{ fontSize: 13, color: "var(--t1)", marginTop: 4 }}>{r.dataResidency}</div>
                </div>
                <div>
                  <div className="ws-metric-label">Human-in-the-loop</div>
                  <div style={{ fontSize: 13, color: "var(--t1)", marginTop: 4 }}>{r.humanInTheLoop}</div>
                </div>
              </div>
            </SectionCard>
          </>
        )}
      />
    </>
  );
}

function tone(level: string): "red" | "amber" | "muted" {
  return level === "high" ? "red" : level === "med" ? "amber" : "muted";
}
