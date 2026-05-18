"use client";

import { useRouter } from "next/navigation";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { getUseCase } from "@/lib/aaa-catalog";
import { PhaseProgress } from "./PhaseProgress";

/**
 * Active use case context strip. Rendered by design/layout.tsx and
 * execute/layout.tsx (NOT by the workspace layout) so Plan and Registry
 * pages don't show it.
 */
export function UseCaseStrip() {
  const router = useRouter();
  const { activeId, completion, lastPhase } = useWorkspaceState();

  if (!activeId) {
    return (
      <div className="ws-strip-empty">
        <span>No active use case.</span>
        <button
          type="button"
          className="ws-strip-switch"
          onClick={() => router.push("/plan/invest")}
        >
          Pick one →
        </button>
      </div>
    );
  }

  const catalogEntry = getUseCase(activeId);
  const title =
    catalogEntry?.title ?? readTitleFromDraft(activeId) ?? `Use case ${activeId.slice(0, 8)}`;

  return (
    <section className="ws-strip" aria-label="Active use case">
      <div className="ws-strip-head">
        <div className="ws-strip-meta">Active use case</div>
        <div className="ws-strip-title">{title}</div>
      </div>
      <PhaseProgress completion={completion} />
      <button
        type="button"
        className="ws-strip-switch"
        onClick={() => router.push("/plan/invest")}
      >
        Switch ↓
      </button>
    </section>
  );
}

function readTitleFromDraft(id: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`ws.draft.${id}.discover`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { title?: string };
    return parsed.title ?? null;
  } catch {
    return null;
  }
}
