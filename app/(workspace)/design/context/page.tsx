"use client";

import { useMemo } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { AgentPanel, PageHeader, SectionCard } from "../../_components/AgentPanel";

type OpModelResult = {
  people: { role: string; count: number; skills: string[]; type: "new-hire" | "redeploy" }[];
  costs: {
    llmApi: string;
    infrastructure: string;
    personnel: string;
    monitoring: string;
    governance: string;
    yr1Total: string;
    steadyState: string;
  };
  metrics: { name: string; threshold: string; frequency: string }[];
  support: { escalation: string; humanInLoopSla: string; incidentResponse: string };
  improvement: { feedbackLoop: string; retrainingCadence: string; evalSchedule: string };
};

export default function ContextPage() {
  const { getDraft } = useWorkspaceState();
  const discover = useMemo(
    () => getDraft<{ result?: { extractedSignals?: unknown[] } }>("discover"),
    [getDraft]
  );

  return (
    <>
      <PageHeader
        eyebrow="Design → Context"
        title="The operating model"
        lede="The Operating Model Agent defines what it takes to run this use case in production: people, run costs, success metrics, support model, and the continuous-improvement loop."
      />

      <AgentPanel<OpModelResult>
        agent="opmodel"
        phase="context"
        inputs={{ useCase: discover?.result, volume: discover?.result?.extractedSignals }}
        buttonLabel="Run Operating Model Agent"
        emptyHint="No operating model yet. Run the agent to size the team, costs, metrics, and support."
        render={(r) => (
          <>
            <SectionCard title="People">
              {r.people.map((p, i) => (
                <div
                  key={i}
                  style={{
                    padding: "var(--space-3) 0",
                    borderTop: i === 0 ? "none" : "1px solid var(--border-l)",
                    fontSize: 13,
                    display: "grid",
                    gridTemplateColumns: "1fr 80px 110px",
                    gap: "var(--space-3)",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <strong style={{ color: "var(--t1)" }}>{p.role}</strong>
                    <div style={{ color: "var(--t2)", fontSize: 12, marginTop: 2 }}>
                      {p.skills.join(" · ")}
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: 18,
                      color: "var(--blue)",
                      fontWeight: 600,
                      fontFeatureSettings: "'tnum'",
                    }}
                  >
                    ×{p.count}
                  </span>
                  <span className="ws-badge" data-tone={p.type === "redeploy" ? "green" : "blue"}>
                    {p.type === "redeploy" ? "redeploy" : "new hire"}
                  </span>
                </div>
              ))}
            </SectionCard>

            <SectionCard title="Run costs">
              <div className="ws-grid-3">
                <Cost label="LLM API" v={r.costs.llmApi} />
                <Cost label="Infrastructure" v={r.costs.infrastructure} />
                <Cost label="Personnel" v={r.costs.personnel} />
                <Cost label="Monitoring" v={r.costs.monitoring} />
                <Cost label="Governance" v={r.costs.governance} />
                <div />
              </div>
              <hr className="ws-divider" />
              <div className="ws-grid-2">
                <Cost label="Year-1 total" v={r.costs.yr1Total} tone="blue" />
                <Cost label="Steady state" v={r.costs.steadyState} tone="blue" />
              </div>
            </SectionCard>

            <SectionCard title="Metrics">
              <table className="ws-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Threshold</th>
                    <th>Frequency</th>
                  </tr>
                </thead>
                <tbody>
                  {r.metrics.map((m, i) => (
                    <tr key={i}>
                      <td>{m.name}</td>
                      <td style={{ fontFamily: "var(--mono)", color: "var(--green-d)" }}>{m.threshold}</td>
                      <td>{m.frequency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </SectionCard>

            <SectionCard title="Support & operations">
              <div className="ws-stack-3" style={{ fontSize: 13 }}>
                <KeyVal label="Escalation" value={r.support.escalation} />
                <KeyVal label="Human-in-loop SLA" value={r.support.humanInLoopSla} />
                <KeyVal label="Incident response" value={r.support.incidentResponse} />
              </div>
            </SectionCard>

            <SectionCard title="Improvement loop">
              <div className="ws-stack-3" style={{ fontSize: 13 }}>
                <KeyVal label="Feedback loop" value={r.improvement.feedbackLoop} />
                <KeyVal label="Retraining" value={r.improvement.retrainingCadence} />
                <KeyVal label="Evals" value={r.improvement.evalSchedule} />
              </div>
            </SectionCard>
          </>
        )}
      />
    </>
  );
}

function KeyVal({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "var(--space-3)" }}>
      <span className="ws-metric-label">{label}</span>
      <span style={{ color: "var(--t1)", lineHeight: 1.55 }}>{value}</span>
    </div>
  );
}

function Cost({ label, v, tone }: { label: string; v: string; tone?: "blue" }) {
  return (
    <div className="ws-metric">
      <span className="ws-metric-label">{label}</span>
      <div className="ws-metric-value" data-tone={tone === "blue" ? "blue" : undefined}>{v}</div>
    </div>
  );
}
