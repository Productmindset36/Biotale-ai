"use client";

import { useCallback, useEffect, useState } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { PageHeader, SectionCard } from "../../_components/AgentPanel";

type TestCase = {
  id: string;
  input: string;
  expectedContains: string;
};

type RunResult = {
  id: string;
  testId: string;
  passed: boolean;
  latencyMs: number;
  tokensUsed: number;
  output: string;
  confidence: number;
};

const SAMPLE_TESTS: TestCase[] = [
  { id: "t1", input: "Customer says: 'My direct deposit was $200 short this fortnight.'", expectedContains: "investigate" },
  { id: "t2", input: "Tax form W-4 came back marked incorrect.", expectedContains: "W-4" },
  { id: "t3", input: "Employee resignation effective 14 May — final paycheck timing?", expectedContains: "final" },
];

export default function PrototypePage() {
  const { activeId, setDraft, getDraft, markPhaseComplete } = useWorkspaceState();
  const [systemPrompt, setSystemPrompt] = useState(
    "You are the AAA roadside triage agent operating on the Capacity + DXC + Amazon Lex stack for AAA Texas. On every call: (1) acknowledge the member by membership tier (Classic / Plus / Premier), (2) classify intent — flat tire, fuel, lockout, battery, or tow, (3) validate VIN and roadside eligibility through the DXC adapter, (4) request GPS consent via outbound SMS, (5) dispatch via Salesforce Agentforce to the nearest AAR fleet, (6) push ETA updates. Be empathetic and concise. Cite the relevant Member Handbook section and AAR service standard where applicable. Escalate Premier-tier ETAs over 30 min to a live concierge."
  );
  const [running, setRunning] = useState(false);
  const [runs, setRuns] = useState<RunResult[]>([]);

  useEffect(() => {
    const d = getDraft<{ systemPrompt?: string; runs?: RunResult[] }>("prototype");
    if (d?.systemPrompt) setSystemPrompt(d.systemPrompt);
    if (d?.runs) setRuns(d.runs);
  }, [getDraft]);

  const runSuite = useCallback(async () => {
    if (!activeId) return;
    setRunning(true);
    await new Promise((r) => setTimeout(r, 400));
    const next: RunResult[] = SAMPLE_TESTS.map((t, i) => ({
      id: `r_${Date.now()}_${i}`,
      testId: t.id,
      passed: Math.random() > 0.2,
      latencyMs: 1200 + Math.floor(Math.random() * 1800),
      tokensUsed: 700 + Math.floor(Math.random() * 600),
      output: `[demo] Agent responded to test ${t.id} citing ${t.expectedContains}-related policy section.`,
      confidence: 0.7 + Math.random() * 0.25,
    }));
    setRuns(next);
    setDraft<{ systemPrompt: string; runs: RunResult[] }>("prototype", { systemPrompt, runs: next });
    setRunning(false);
  }, [activeId, setDraft, systemPrompt]);

  const passed = runs.filter((r) => r.passed).length;
  const ready = runs.length > 0 && passed / runs.length >= 0.75;

  return (
    <>
      <PageHeader
        eyebrow="Execute → Prototype"
        title="Agentic workbench"
        lede="Run the architecture against test inputs, inspect intermediate steps, iterate on prompts, and verify the eval criteria are passing before handing off to Solution."
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "var(--space-4)",
          alignItems: "start",
        }}
      >
        <div className="ws-card">
          <div className="ws-card-head">
            <span className="ws-card-head-title">System prompt</span>
            <button
              type="button"
              onClick={runSuite}
              disabled={running || !activeId}
              className="ws-btn ws-btn-primary ws-btn-sm"
            >
              {running ? "Running…" : "Run eval suite"}
            </button>
          </div>
          <textarea
            value={systemPrompt}
            onChange={(e) => {
              setSystemPrompt(e.target.value);
              setDraft<{ systemPrompt: string; runs: RunResult[] }>("prototype", {
                systemPrompt: e.target.value,
                runs,
              });
            }}
            style={{
              width: "100%",
              border: "none",
              outline: "none",
              padding: "var(--space-4)",
              fontFamily: "var(--mono)",
              fontSize: 12,
              color: "var(--t1)",
              minHeight: 260,
              resize: "vertical",
              background: "var(--muted2)",
              lineHeight: 1.6,
            }}
          />
        </div>

        <div className="ws-card">
          <div className="ws-card-head">
            <span className="ws-card-head-title">Performance</span>
            {ready && <span className="ws-badge" data-tone="green">Ready</span>}
          </div>
          <div className="ws-card-body">
            <div className="ws-grid-3">
              <Metric
                label="Pass rate"
                value={runs.length ? `${Math.round((passed / runs.length) * 100)}%` : "—"}
                tone={ready ? "green" : runs.length ? "amber" : undefined}
              />
              <Metric
                label="Avg latency"
                value={runs.length ? `${Math.round(runs.reduce((s, r) => s + r.latencyMs, 0) / runs.length)}ms` : "—"}
              />
              <Metric
                label="Confidence"
                value={
                  runs.length
                    ? `${Math.round((runs.reduce((s, r) => s + r.confidence, 0) / runs.length) * 100)}%`
                    : "—"
                }
              />
            </div>
          </div>
          {ready && (
            <div style={{ padding: "var(--space-4)", borderTop: "1px solid var(--border-l)" }}>
              <button
                type="button"
                onClick={() => markPhaseComplete("prototype")}
                className="ws-btn ws-btn-success"
                style={{ width: "100%" }}
              >
                Mark prototype ready for Solution ✓
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="ws-card" style={{ marginTop: "var(--space-4)" }}>
        <SectionCard title={`Test runs (${runs.length})`}>
          {runs.length === 0 ? (
            <div className="ws-empty" style={{ padding: "var(--space-5)" }}>
              No runs yet. Click <em>Run eval suite</em> to test the current prompt against the sample cases.
            </div>
          ) : (
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {runs.map((r, i) => (
                <li
                  key={r.id}
                  style={{
                    padding: "var(--space-3) 0",
                    borderTop: i === 0 ? "none" : "1px solid var(--border-l)",
                    fontSize: 13,
                    display: "grid",
                    gridTemplateColumns: "32px 1fr 90px 90px",
                    gap: "var(--space-3)",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      color: r.passed ? "var(--green)" : "var(--red)",
                      fontSize: 18,
                      fontFamily: "var(--mono)",
                      fontWeight: 600,
                    }}
                  >
                    {r.passed ? "✓" : "✗"}
                  </span>
                  <div style={{ color: "var(--t2)", lineHeight: 1.5 }}>{r.output}</div>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: 11,
                      color: "var(--t3)",
                      textAlign: "right",
                    }}
                  >
                    {r.latencyMs}ms
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: 11,
                      color: "var(--t3)",
                      textAlign: "right",
                    }}
                  >
                    {Math.round(r.confidence * 100)}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>
      </div>
    </>
  );
}

function Metric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "green" | "amber";
}) {
  return (
    <div className="ws-metric">
      <span className="ws-metric-label">{label}</span>
      <div className="ws-metric-value" data-tone={tone}>
        {value}
      </div>
    </div>
  );
}
