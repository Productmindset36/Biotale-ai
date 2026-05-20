"use client";

import { useState } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { getPitchPager } from "@/lib/pitch-slots";
import {
  toSlackCard,
  toEmailBody,
  toExecBriefing,
  toFiveSlideDeck,
  type ArtifactKind,
} from "@/lib/pitch-artifacts";

const TABS: { kind: ArtifactKind; label: string; subtitle: string }[] = [
  { kind: "slack", label: "Slack card", subtitle: "60 words + inline CTAs" },
  { kind: "email", label: "Email 1-pager", subtitle: "Body of a sendable email" },
  { kind: "exec", label: "Executive briefing", subtitle: "Leads with payback" },
  { kind: "deck", label: "5-slide deck", subtitle: "Story arc" },
];

export function PitchToolkit() {
  const { activeId } = useWorkspaceState();
  const [kind, setKind] = useState<ArtifactKind>("slack");

  if (!activeId) return null;
  const pager = getPitchPager(activeId);
  if (!pager) return null;

  const artifact = (() => {
    switch (kind) {
      case "slack": return toSlackCard(pager);
      case "email": return toEmailBody(pager);
      case "exec":  return toExecBriefing(pager);
      case "deck":  return toFiveSlideDeck(pager);
    }
  })();

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(artifact);
    } catch {
      /* clipboard denied */
    }
  };

  return (
    <div className="ws-toolkit">
      <div className="ws-toolkit-tabs" role="tablist">
        {TABS.map((t) => {
          const active = t.kind === kind;
          return (
            <button
              key={t.kind}
              type="button"
              role="tab"
              aria-selected={active}
              className={`ws-toolkit-tab${active ? " is-active" : ""}`}
              onClick={() => setKind(t.kind)}
            >
              <span className="ws-toolkit-tab-label">{t.label}</span>
              <span className="ws-toolkit-tab-sub">{t.subtitle}</span>
            </button>
          );
        })}
      </div>
      <div className="ws-toolkit-preview">
        <pre className="ws-toolkit-output">{artifact}</pre>
        <div className="ws-toolkit-actions">
          <button type="button" className="ws-pitch-btn" onClick={copyToClipboard}>
            Copy to clipboard
          </button>
        </div>
      </div>
    </div>
  );
}
