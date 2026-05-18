"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";

type Props = {
  phase: "design" | "execute";
  initialUnlocked: boolean;
  children: ReactNode;
};

/**
 * LockGate — wraps a sidebar group whose lock state depends on workspace
 * progress. On the server, `initialUnlocked` is read from the cookie, so the
 * first paint matches reality. On the client, we keep it in sync with
 * localStorage changes (including cross-tab `storage` events).
 *
 * The visual mutation happens through a `data-locked` attribute on the
 * wrapper, plus disabling child <a> elements. We don't unmount on lock state
 * change — that would cause layout shift.
 */
export function LockGate({ phase, initialUnlocked, children }: Props) {
  const { designUnlocked, executeUnlocked } = useWorkspaceState();
  const liveUnlocked = phase === "design" ? designUnlocked : executeUnlocked;
  const [unlocked, setUnlocked] = useState(initialUnlocked);

  useEffect(() => {
    setUnlocked(liveUnlocked);
  }, [liveUnlocked]);

  return (
    <div data-lock-phase={phase} data-unlocked={unlocked ? "true" : "false"}>
      {children}
    </div>
  );
}
