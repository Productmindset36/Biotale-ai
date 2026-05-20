"use client";

import { useEffect, useState } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import type { ShareScope } from "@/lib/share-token";

const SCOPES: { value: ShareScope; label: string; description: string }[] = [
  { value: "view",    label: "View only",       description: "Read the 1-pager. No interactions." },
  { value: "comment", label: "Comment",         description: "React + section-anchored comments." },
  { value: "endorse", label: "Endorse / co-own", description: "Full participation including endorse." },
];

export function ShareDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { activeId } = useWorkspaceState();
  const [scope, setScope] = useState<ShareScope>("comment");
  const [link, setLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setLink(null);
      setCopied(false);
    }
  }, [open]);

  if (!open || !activeId) return null;

  const mint = async () => {
    setCopied(false);
    const res = await fetch("/api/share", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ caseId: activeId, scope }),
    });
    if (!res.ok) return;
    const data = (await res.json()) as { token: string };
    const url = `${window.location.origin}/share/${activeId}?token=${data.token}`;
    setLink(url);
  };

  const copy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="ws-sharedialog-overlay" onClick={onClose}>
      <div className="ws-sharedialog" onClick={(e) => e.stopPropagation()}>
        <header className="ws-sharedialog-head">
          <div className="ws-sharedialog-title">Share the 1-pager</div>
          <button type="button" className="ws-pitch-btn-link" onClick={onClose}>
            Close
          </button>
        </header>

        <div className="ws-sharedialog-body">
          <div className="ws-sharedialog-label">Permission</div>
          <div className="ws-sharedialog-scopes">
            {SCOPES.map((s) => {
              const active = s.value === scope;
              return (
                <button
                  key={s.value}
                  type="button"
                  className={`ws-sharedialog-scope${active ? " is-active" : ""}`}
                  onClick={() => setScope(s.value)}
                >
                  <div className="ws-sharedialog-scope-label">{s.label}</div>
                  <div className="ws-sharedialog-scope-desc">{s.description}</div>
                </button>
              );
            })}
          </div>

          {link ? (
            <div className="ws-sharedialog-link">
              <input type="text" readOnly value={link} onFocus={(e) => e.target.select()} />
              <button type="button" className="ws-pitch-btn" onClick={copy}>
                {copied ? "Copied" : "Copy link"}
              </button>
            </div>
          ) : (
            <div className="ws-sharedialog-actions">
              <button type="button" className="ws-pitch-btn" onClick={mint}>
                Generate link
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
