"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getActiveUseCaseId,
  setActiveUseCaseId as setActiveImpl,
  getPhaseCompletion,
  markPhaseComplete as markCompleteImpl,
  unmarkPhaseComplete as unmarkCompleteImpl,
  getPhaseDraft,
  setPhaseDraft as setPhaseDraftImpl,
  clearPhaseDraft as clearPhaseDraftImpl,
  subscribeToWorkspaceChanges,
  isDesignUnlocked,
  isExecuteUnlocked,
  lastActivePhase,
  type PhaseCompletion,
  type WorkspacePhase,
} from "@/lib/workspace-state";

type Snapshot = {
  activeId: string | null;
  completion: PhaseCompletion;
};

function readSnapshot(): Snapshot {
  const activeId = getActiveUseCaseId();
  const completion = activeId ? getPhaseCompletion(activeId) : {};
  return { activeId, completion };
}

/**
 * useWorkspaceState — reactive accessor for the workspace's active use case
 * and phase completion. Updates on localStorage changes from this tab AND
 * other tabs (via the `storage` event).
 *
 * Returns a stable bag of accessors + setters. Pages can call individual
 * functions without worrying about re-renders cascading.
 */
export function useWorkspaceState() {
  const [snap, setSnap] = useState<Snapshot>({ activeId: null, completion: {} });

  // Hydrate from localStorage after mount (avoids SSR mismatch).
  useEffect(() => {
    setSnap(readSnapshot());
    const unsubscribe = subscribeToWorkspaceChanges(() => setSnap(readSnapshot()));

    // Also re-read on focus — handles the case where the user mutated state
    // in this tab via a child component that called a setter outside this hook.
    const onFocus = () => setSnap(readSnapshot());
    window.addEventListener("focus", onFocus);

    return () => {
      unsubscribe();
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  const setActiveUseCaseId = useCallback((id: string | null) => {
    setActiveImpl(id);
    setSnap(readSnapshot());
  }, []);

  const markPhaseComplete = useCallback((phase: WorkspacePhase) => {
    if (!snap.activeId) return;
    markCompleteImpl(snap.activeId, phase);
    setSnap(readSnapshot());
  }, [snap.activeId]);

  const unmarkPhaseComplete = useCallback((phase: WorkspacePhase) => {
    if (!snap.activeId) return;
    unmarkCompleteImpl(snap.activeId, phase);
    setSnap(readSnapshot());
  }, [snap.activeId]);

  const setDraft = useCallback(<T,>(phase: WorkspacePhase, data: T) => {
    if (!snap.activeId) return;
    setPhaseDraftImpl(snap.activeId, phase, data);
  }, [snap.activeId]);

  const getDraft = useCallback(<T,>(phase: WorkspacePhase): T | null => {
    if (!snap.activeId) return null;
    return getPhaseDraft<T>(snap.activeId, phase);
  }, [snap.activeId]);

  const clearDraft = useCallback((phase: WorkspacePhase) => {
    if (!snap.activeId) return;
    clearPhaseDraftImpl(snap.activeId, phase);
  }, [snap.activeId]);

  return {
    activeId: snap.activeId,
    completion: snap.completion,
    designUnlocked: isDesignUnlocked(snap.completion, snap.activeId),
    executeUnlocked: isExecuteUnlocked(snap.completion, snap.activeId),
    lastPhase: lastActivePhase(snap.completion),
    setActiveUseCaseId,
    markPhaseComplete,
    unmarkPhaseComplete,
    setDraft,
    getDraft,
    clearDraft,
  };
}
