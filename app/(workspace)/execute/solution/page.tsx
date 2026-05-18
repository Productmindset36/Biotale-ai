"use client";

import { useMemo } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { AgentPanel, PageHeader, SectionCard } from "../../_components/AgentPanel";

type PRDResult = {
  executiveSummary: string;
  problemStatement: string;
  objective: string;
  financialJustification: string;
  architecture: string;
  governance: string;
  operatingModel: string;
  adoption: string;
  acceptanceCriteria: string[];
  outOfScope: string[];
  projectPlan: { phase: string; duration: string; milestones: string[] }[];
  deploymentSpec: {
    infrastructure: string;
    integrations: string[];
    security: string;
    monitoring: string;
    rollback: string;
  };
};

const PHASE_TONES = ["blue", "purple", "green", "amber"] as const;

export default function SolutionPage() {
  const { getDraft } = useWorkspaceState();
  const inputs = useMemo(
    () => ({
      useCase: getDraft<{ result?: unknown }>("discover")?.result,
      discover: getDraft("discover"),
      research: getDraft("research"),
      invest: getDraft("invest"),
      govern: getDraft("govern"),
      build: getDraft("build"),
      context: getDraft("context"),
      adopt: getDraft("adopt"),
      prototype: getDraft("prototype"),
    }),
    [getDraft]
  );

  return (
    <>
      <PageHeader
        eyebrow="Execute → Solution"
        title="Synthesize the PRD"
        lede="The PRD Agent pulls every prior phase's outputs into a single board-ready Product Requirements Document — plus a phased project plan and the production deployment spec."
      />

      <AgentPanel<PRDResult>
        agent="prd"
        phase="solution"
        inputs={inputs}
        buttonLabel="Synthesize PRD"
        emptyHint="No PRD yet. Run the agent once Discover → Adopt are complete to get a synthesised handoff document."
        render={(r) => (
          <>
            <SectionCard title="Executive summary">
              <p style={{ fontSize: 14, color: "var(--t1)", lineHeight: 1.65 }}>{r.executiveSummary}</p>
            </SectionCard>

            <SectionCard title="Problem & objective">
              <div className="ws-stack-3" style={{ fontSize: 13 }}>
                <KeyVal label="Problem" value={r.problemStatement} />
                <KeyVal label="Objective" value={r.objective} />
              </div>
            </SectionCard>

            <SectionCard title="Justification & architecture">
              <div className="ws-stack-3" style={{ fontSize: 13 }}>
                <KeyVal label="Financials" value={r.financialJustification} />
                <KeyVal label="Architecture" value={r.architecture} />
              </div>
            </SectionCard>

            <SectionCard title="Governance, operations, adoption">
              <div className="ws-stack-3" style={{ fontSize: 13 }}>
                <KeyVal label="Governance" value={r.governance} />
                <KeyVal label="Operating model" value={r.operatingModel} />
                <KeyVal label="Adoption" value={r.adoption} />
              </div>
            </SectionCard>

            <SectionCard title="Acceptance criteria">
              <ul style={{ paddingLeft: 18, fontSize: 13, color: "var(--t1)", lineHeight: 1.7 }}>
                {r.acceptanceCriteria.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard title="Out of scope">
              <ul style={{ paddingLeft: 18, fontSize: 13, color: "var(--t2)", lineHeight: 1.7 }}>
                {r.outOfScope.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard title="Project plan">
              <div className="ws-grid-4">
                {r.projectPlan.map((p, i) => {
                  const tone = PHASE_TONES[i % PHASE_TONES.length];
                  return (
                    <div key={i} className="ws-card ws-card-pad-sm ws-card-rule" data-tone={tone}>
                      <div className="ws-card-caption">{p.phase}</div>
                      <div
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: 17,
                          color: "var(--t1)",
                          marginTop: 2,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {p.duration}
                      </div>
                      <ul
                        style={{
                          paddingLeft: 18,
                          marginTop: "var(--space-2)",
                          color: "var(--t2)",
                          fontSize: 12,
                          lineHeight: 1.6,
                        }}
                      >
                        {p.milestones.map((m, j) => (
                          <li key={j}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </SectionCard>

            <SectionCard title="Deployment spec">
              <div className="ws-stack-3" style={{ fontSize: 13 }}>
                <KeyVal label="Infrastructure" value={r.deploymentSpec.infrastructure} />
                <KeyVal label="Integrations" value={r.deploymentSpec.integrations.join(" · ")} />
                <KeyVal label="Security" value={r.deploymentSpec.security} />
                <KeyVal label="Monitoring" value={r.deploymentSpec.monitoring} />
                <KeyVal label="Rollback" value={r.deploymentSpec.rollback} />
              </div>
            </SectionCard>

            <div className="ws-alert" data-tone="success" style={{ marginTop: "var(--space-4)" }}>
              <span>✓ Solution complete. This PRD is the handoff to the engineering team.</span>
            </div>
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
