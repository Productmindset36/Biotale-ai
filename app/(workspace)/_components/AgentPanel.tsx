"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import type { AgentName } from "@/lib/agent-prompts";
import type { WorkspacePhase } from "@/lib/workspace-state";
import { getMockResponse } from "@/app/api/agent/mocks";

type Props<T> = {
  agent: AgentName;
  phase: WorkspacePhase;
  inputs: Record<string, unknown>;
  buttonLabel: string;
  busyLabel?: string;
  render: (result: T) => ReactNode;
  emptyHint?: string;
  onComplete?: (result: T) => void;
};

/**
 * Shared shell for any "press button → call /api/agent → render output → mark
 * phase complete" page. Persists the latest result to localStorage so the page
 * can be reopened and the last output is restored.
 */
export function AgentPanel<T>({
  agent,
  phase,
  inputs,
  buttonLabel,
  busyLabel = "Running…",
  render,
  emptyHint = "No output yet. Click Run to invoke the agent.",
  onComplete,
}: Props<T>) {
  const { activeId, getDraft, setDraft, markPhaseComplete } = useWorkspaceState();
  const [result, setResult] = useState<T | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  useEffect(() => {
    const draft = getDraft<{ result?: T }>(phase);
    if (draft?.result) {
      setResult(draft.result);
      return;
    }
    // No saved draft — preload the AAA mock so the page is never empty.
    // The catalog dispatches on `useCaseId`, so passing activeId here gives
    // each use case its own per-phase payload when the user switches.
    try {
      const mock = getMockResponse(agent, { ...inputs, useCaseId: activeId }) as T;
      setResult(mock);
    } catch {
      /* fall through — empty state will render */
    }
  }, [getDraft, phase, agent, activeId]);

  const run = useCallback(async () => {
    if (!activeId) {
      setError("Pick an active use case from Plan → Invest before running this agent.");
      return;
    }
    setBusy(true);
    setError(null);
    setWarning(null);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ agent, useCaseId: activeId, inputs }),
      });
      if (!res.ok) throw new Error(`Agent ${agent} failed: ${res.status}`);
      const data = (await res.json()) as T & { _warning?: string };
      if (data._warning) setWarning(data._warning);
      setResult(data);
      setDraft<{ result: T }>(phase, { result: data });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setBusy(false);
    }
  }, [activeId, agent, inputs, phase, setDraft]);

  const completePhase = useCallback(() => {
    if (!result) return;
    markPhaseComplete(phase);
    onComplete?.(result);
  }, [markPhaseComplete, onComplete, phase, result]);

  return (
    <div className="ws-stack-4">
      <div className="ws-row">
        <button
          type="button"
          onClick={run}
          disabled={busy || !activeId}
          className="ws-btn ws-btn-primary"
        >
          {busy ? busyLabel : result ? `Re-run ${agent}` : buttonLabel}
        </button>
        {result && (
          <button
            type="button"
            onClick={completePhase}
            className="ws-btn ws-btn-success"
          >
            Mark {phase} complete ✓
          </button>
        )}
      </div>

      {error && <div className="ws-alert" data-tone="error">{error}</div>}
      {warning && (
        <div className="ws-alert" data-tone="warn" style={{ fontFamily: "var(--mono)", fontSize: 12 }}>
          {warning}
        </div>
      )}

      <div className="ws-card" style={{ minHeight: 200 }}>
        {result ? render(result) : <div className="ws-empty">{emptyHint}</div>}
      </div>
    </div>
  );
}

/* ─── shared display primitives ─────────────────────────────── */

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="ws-page-header">
      <div className="ws-eyebrow">{eyebrow}</div>
      <h1 className="ws-h1">{title}</h1>
      <p className="ws-lede">{lede}</p>
    </header>
  );
}

export function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <div className="ws-subhead">{title}</div>
      <div className="ws-subbody">{children}</div>
    </section>
  );
}
