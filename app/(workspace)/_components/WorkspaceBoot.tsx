"use client";

import { useEffect } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { useMode } from "@/lib/hooks/useMode";

/**
 * One-shot boot effect: on first visit, seed a default AAA Texas active use
 * case so every workspace page renders with content. Subsequent visits respect
 * whatever the user has done — we only set things that aren't already set.
 *
 * The actual per-phase result payloads are filled by each page's mock fallback
 * (AgentPanel reaches into app/api/agent/mocks when no draft exists). This
 * component only owns the active-id pointer and the Design-unlock state.
 */
const DEFAULT_ACTIVE_ID = "uc_aaa_ers_triage_v1";
const PRE_COMPLETED_PHASES = ["discover", "research", "invest"] as const;

export function WorkspaceBoot() {
  const { activeId, completion, setActiveUseCaseId, markPhaseComplete } = useWorkspaceState();
  const mode = useMode();

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Real mode = no demo seed. User picks/creates their own use case via the
    // sidebar picker or the Discover flow.
    if (mode === "real") return;
    if (!activeId) {
      setActiveUseCaseId(DEFAULT_ACTIVE_ID);
    }
  }, [activeId, setActiveUseCaseId, mode]);

  useEffect(() => {
    if (mode === "real") return;
    if (!activeId) return;
    if (activeId !== DEFAULT_ACTIVE_ID) return;
    for (const p of PRE_COMPLETED_PHASES) {
      if (!completion[p]) markPhaseComplete(p);
    }
  }, [activeId, completion, markPhaseComplete, mode]);

  return null;
}
