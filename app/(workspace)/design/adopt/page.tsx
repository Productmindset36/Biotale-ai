"use client";

import { useMemo, useState } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { AgentPanel, PageHeader, SectionCard } from "../../_components/AgentPanel";
import { CasePager } from "../../_components/CasePager";
import { ScoreCard } from "./_components/ScoreCard";
import { CoalitionMosaic } from "./_components/CoalitionMosaic";
import { NextMoveCard } from "./_components/NextMoveCard";
import { ShareDialog } from "./_components/ShareDialog";
import { AdoptWelcome } from "./_components/AdoptWelcome";
import { WhyCard } from "./_components/WhyCard";

type AdoptionResult = {
  stakeholders: { role: string; type: string; influence: string; engagement: string }[];
  comms: { audience: string; message: string; channel: string; timing: string }[];
  literacy: { audience: string; level: string; resources: string[]; owner: string }[];
  timeline: { phase: string; milestones: string[]; owner: string; duration: string }[];
};

const PHASE_TONES = ["blue", "purple", "green", "amber"] as const;

export default function AdoptPage() {
  const { activeId, getDraft } = useWorkspaceState();
  const discover = useMemo(() => getDraft<{ result?: unknown }>("discover"), [getDraft]);
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Adopt · Overview"
        title="Your case at a glance."
        lede="The 1-pager, who's endorsed, and the one thing you should do next."
      />

      <AdoptWelcome />

      <div className="ws-adopt-overview-grid">
        <div className="ws-adopt-overview-main">
          <NextMoveCard useCaseId={activeId} />
          <SectionCard title="1-pager preview">
            <CasePager useCaseId={activeId} mode="preview" onShare={() => setShareOpen(true)} />
          </SectionCard>
        </div>
        <aside className="ws-adopt-overview-side">
          <ScoreCard useCaseId={activeId} />
          <CoalitionMosaic useCaseId={activeId} />
        </aside>
      </div>

      <AgentPanel<AdoptionResult>
        agent="adoption"
        phase="adopt"
        inputs={{ useCase: discover?.result, orgContext: "Mid-market financial services" }}
        buttonLabel="Run Adoption Agent"
        emptyHint="No adoption plan yet. Run the agent to map stakeholders, comms, literacy, and timeline."
        render={(r) => (
          <>
            <SectionCard title="Stakeholder map">
              <table className="ws-table">
                <thead>
                  <tr>
                    <th>Role</th>
                    <th style={{ width: 110 }}>Type</th>
                    <th style={{ width: 110 }}>Influence</th>
                    <th>Engagement</th>
                  </tr>
                </thead>
                <tbody>
                  {r.stakeholders.map((s, i) => (
                    <tr key={i}>
                      <td>{s.role}</td>
                      <td><span className="ws-badge">{s.type}</span></td>
                      <td>
                        <span className="ws-badge" data-tone={s.influence === "high" ? "blue" : undefined}>
                          {s.influence}
                        </span>
                      </td>
                      <td style={{ color: "var(--t2)" }}>{s.engagement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </SectionCard>

            <SectionCard title="Communications plan">
              {r.comms.map((c, i) => (
                <div
                  key={i}
                  style={{
                    padding: "var(--space-3) 0",
                    borderTop: i === 0 ? "none" : "1px solid var(--border-l)",
                    fontSize: 13,
                    display: "grid",
                    gridTemplateColumns: "160px 1fr 140px 120px",
                    gap: "var(--space-3)",
                    alignItems: "baseline",
                  }}
                >
                  <strong style={{ color: "var(--t1)" }}>{c.audience}</strong>
                  <span style={{ color: "var(--t2)", lineHeight: 1.55 }}>{c.message}</span>
                  <span style={{ color: "var(--t3)", fontSize: 12, fontFamily: "var(--mono)" }}>{c.channel}</span>
                  <span className="ws-badge" data-tone="blue">{c.timing}</span>
                </div>
              ))}
            </SectionCard>

            <SectionCard title="AI literacy plan">
              {r.literacy.map((l, i) => (
                <div
                  key={i}
                  style={{
                    padding: "var(--space-3) 0",
                    borderTop: i === 0 ? "none" : "1px solid var(--border-l)",
                    fontSize: 13,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ color: "var(--t1)" }}>{l.audience}</strong>
                    <span className="ws-badge" data-tone="blue">{l.level}</span>
                  </div>
                  <div style={{ color: "var(--t2)", fontSize: 12, marginTop: 4, lineHeight: 1.5 }}>
                    {l.resources.join(" · ")}{" "}
                    <span style={{ color: "var(--t3)" }}>· owner: {l.owner}</span>
                  </div>
                </div>
              ))}
            </SectionCard>

            <SectionCard title="Adoption timeline">
              <div className="ws-grid-4">
                {r.timeline.map((t, i) => {
                  const tone = PHASE_TONES[i % PHASE_TONES.length];
                  return (
                    <div key={i} className="ws-card ws-card-pad-sm ws-card-rule" data-tone={tone}>
                      <div className="ws-card-caption">{t.phase}</div>
                      <div
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: 18,
                          color: "var(--t1)",
                          marginTop: 2,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {t.duration}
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
                        {t.milestones.map((m, j) => (
                          <li key={j}>{m}</li>
                        ))}
                      </ul>
                      <div
                        style={{
                          marginTop: "var(--space-2)",
                          fontSize: 10,
                          color: "var(--t3)",
                          fontFamily: "var(--mono)",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        owner · {t.owner}
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionCard>
          </>
        )}
      />

      <ShareDialog open={shareOpen} onClose={() => setShareOpen(false)} />
    </>
  );
}
