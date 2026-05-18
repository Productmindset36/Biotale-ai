import type { PhaseCompletion, WorkspacePhase } from "@/lib/workspace-state";

const DESIGN_PHASES: { key: WorkspacePhase; label: string }[] = [
  { key: "govern", label: "Govern" },
  { key: "build", label: "Build" },
  { key: "context", label: "Context" },
  { key: "adopt", label: "Adopt" },
];

const EXECUTE_PHASES: { key: WorkspacePhase; label: string }[] = [
  { key: "prototype", label: "Prototype" },
  { key: "solution", label: "Solution" },
];

export function PhaseProgress({ completion }: { completion: PhaseCompletion }) {
  const phases = [...DESIGN_PHASES, ...EXECUTE_PHASES];
  return (
    <div className="ws-strip-progress" aria-label="Phase progress">
      {phases.map((p) => (
        <span
          key={p.key}
          className="ws-strip-phase"
          data-status={completion[p.key] ? "done" : "pending"}
          title={`${p.label}: ${completion[p.key] ? "done" : "pending"}`}
        >
          <span className="ws-strip-phase-dot" />
          {p.label}
        </span>
      ))}
    </div>
  );
}
