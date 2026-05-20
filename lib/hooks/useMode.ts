"use client";

import { useEffect, useState } from "react";
import {
  getMode,
  subscribeToWorkspaceChanges,
  type WorkspaceMode,
} from "@/lib/workspace-state";

/**
 * Reactive accessor for the workspace data mode (demo ↔ real).
 * Returns "demo" during SSR (matches DEFAULT_MODE) and hydrates from
 * localStorage on mount. Subscribes to cross-tab/local changes.
 */
export function useMode(): WorkspaceMode {
  const [mode, setModeState] = useState<WorkspaceMode>("demo");

  useEffect(() => {
    setModeState(getMode());
    const unsubscribe = subscribeToWorkspaceChanges(() => setModeState(getMode()));
    const onFocus = () => setModeState(getMode());
    window.addEventListener("focus", onFocus);
    return () => {
      unsubscribe();
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  return mode;
}
