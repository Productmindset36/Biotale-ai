"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Sidebar footer user menu. Click the user tile to reveal:
 *   - Reset onboarding (re-runs the chat flow)
 *   - Clear workspace state (use case drafts, dept selection, etc.)
 *   - Sign out (placeholder; wires to Clerk later)
 */
export function UserMenu({
  name,
  role,
  initials,
}: {
  name: string;
  role: string;
  initials: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const resetOnboarding = () => {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem("ws.onboarding");
    window.localStorage.removeItem("ws.onboarding-completed");
    setOpen(false);
    router.push("/onboarding/chat");
  };

  const clearWorkspace = () => {
    if (typeof window === "undefined") return;
    if (!window.confirm("Clear all workspace state? Active use case, drafts, and dept selection will be reset.")) {
      return;
    }
    // Wipe every ws.* key so the next visit re-seeds AAA defaults.
    const keys = Object.keys(window.localStorage).filter((k) => k.startsWith("ws."));
    for (const k of keys) window.localStorage.removeItem(k);
    setOpen(false);
    router.refresh();
    window.location.href = "/dashboard";
  };

  return (
    <div className="ws-user-menu" ref={ref}>
      <button
        type="button"
        className="ws-user-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <div className="ws-user-avatar">{initials}</div>
        <div className="ws-user-meta">
          <span className="ws-user-name">{name}</span>
          <span className="ws-user-role">{role}</span>
        </div>
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          className="ws-user-chevron"
          aria-hidden="true"
        >
          <path
            d="M2 6.5L5 3.5L8 6.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div className="ws-user-popup" role="menu">
          <div className="ws-user-popup-head">
            <div className="ws-user-popup-name">{name}</div>
            <div className="ws-user-popup-role">{role}</div>
          </div>
          <button type="button" className="ws-user-item" onClick={resetOnboarding} role="menuitem">
            <span className="ws-user-item-label">Reset onboarding</span>
            <span className="ws-user-item-desc">Re-run the 5-question chat flow</span>
          </button>
          <button type="button" className="ws-user-item" onClick={clearWorkspace} role="menuitem">
            <span className="ws-user-item-label">Clear workspace state</span>
            <span className="ws-user-item-desc">Reset active use case, drafts, and dept</span>
          </button>
          <div className="ws-user-popup-sep" />
          <button type="button" className="ws-user-item is-muted" disabled role="menuitem">
            <span className="ws-user-item-label">Sign out</span>
            <span className="ws-user-item-desc">Wire to Clerk · coming soon</span>
          </button>
        </div>
      )}
    </div>
  );
}
