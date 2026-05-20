"use client";

import { useEffect, useState } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import {
  listFeedbackByState,
  updateFeedbackState,
  ensureSeeded as seedFeedback,
  type Feedback,
} from "@/lib/feedback-store";
import { PHASE_META, setSlot, type PitchPhase } from "@/lib/pitch-slots";

type ClusteredProposal = {
  section: PitchPhase | "hero" | "whole-case";
  count: number;
  proposed: string;
  sources: Feedback[];
};

function clusterAndDraft(feedback: Feedback[]): ClusteredProposal[] {
  if (feedback.length === 0) return [];
  // Group cleared comments by section. Demo-grade clustering — real version
  // would use embeddings.
  const groups = new Map<string, Feedback[]>();
  for (const f of feedback) {
    if (f.kind !== "comment") continue;
    const k = String(f.section);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(f);
  }
  const result: ClusteredProposal[] = [];
  for (const [section, items] of groups) {
    if (items.length === 0) continue;
    // Synthesize a single proposed paragraph from the comments.
    const bullets = items.map((f) => f.body).slice(0, 3);
    const proposed = `Refinement (agent draft, ${items.length} source${items.length > 1 ? "s" : ""}): ${bullets.join(" · ")}`;
    result.push({
      section: section as ClusteredProposal["section"],
      count: items.length,
      proposed,
      sources: items,
    });
  }
  return result;
}

export function RefinementInbox() {
  const { activeId } = useWorkspaceState();
  const [cleared, setCleared] = useState<Feedback[]>([]);
  const [proposals, setProposals] = useState<ClusteredProposal[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    if (!activeId) return;
    seedFeedback(activeId);
    setCleared(listFeedbackByState(activeId, "cleared"));
  }, [activeId]);

  const runAgent = () => {
    if (!activeId) return;
    const proposals = clusterAndDraft(cleared);
    setProposals(proposals);
    // Mark sources as agent-proposed.
    for (const p of proposals) {
      for (const f of p.sources) {
        updateFeedbackState(activeId, f.id, "agent-proposed");
      }
    }
    setCleared(listFeedbackByState(activeId, "cleared"));
  };

  const applyProposal = (idx: number) => {
    if (!activeId) return;
    const p = proposals[idx];
    if (!p) return;
    if (p.section === "hero" || p.section === "whole-case") {
      // Whole-case proposals don't slot — owner uses the text as guidance.
    } else {
      setSlot(activeId, p.section as PitchPhase, editingIndex === idx ? editText : p.proposed, "agent");
    }
    for (const f of p.sources) {
      updateFeedbackState(activeId, f.id, "applied");
    }
    setProposals(proposals.filter((_, i) => i !== idx));
    setEditingIndex(null);
  };

  const rejectProposal = (idx: number) => {
    if (!activeId) return;
    const p = proposals[idx];
    if (!p) return;
    for (const f of p.sources) {
      updateFeedbackState(activeId, f.id, "cleared");
    }
    setProposals(proposals.filter((_, i) => i !== idx));
    setCleared(listFeedbackByState(activeId, "cleared"));
  };

  if (!activeId) return null;

  return (
    <div className="ws-refinement">
      <div className="ws-refinement-head">
        <div className="ws-refinement-stat">
          {cleared.length} cleared comment{cleared.length === 1 ? "" : "s"} ready for the agent
        </div>
        <button
          type="button"
          className="ws-pitch-btn"
          onClick={runAgent}
          disabled={cleared.length === 0}
        >
          Process with agent
        </button>
      </div>

      {proposals.length === 0 ? (
        <div className="ws-pitch-empty">
          <p>
            {cleared.length === 0
              ? "No cleared comments yet. Clear feedback in the queue above first."
              : "Click Process to cluster and draft refinements."}
          </p>
        </div>
      ) : (
        <ul className="ws-refinement-list">
          {proposals.map((p, i) => {
            const sectionLabel = p.section === "hero" || p.section === "whole-case"
              ? p.section
              : PHASE_META[p.section as PitchPhase]?.label ?? p.section;
            return (
              <li key={i} className="ws-refinement-item">
                <div className="ws-refinement-section">{sectionLabel}</div>
                <div className="ws-refinement-count">
                  Clustered from {p.count} comment{p.count > 1 ? "s" : ""}
                </div>
                {editingIndex === i ? (
                  <textarea
                    rows={3}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                ) : (
                  <div className="ws-refinement-proposed">{p.proposed}</div>
                )}
                <details className="ws-refinement-sources">
                  <summary>Source comments ({p.sources.length})</summary>
                  <ul>
                    {p.sources.map((s) => (
                      <li key={s.id}>
                        <strong>{s.authorName}:</strong> {s.body}
                      </li>
                    ))}
                  </ul>
                </details>
                <div className="ws-refinement-actions">
                  <button type="button" className="ws-pitch-btn" onClick={() => applyProposal(i)}>
                    Apply
                  </button>
                  {editingIndex === i ? (
                    <button type="button" className="ws-pitch-btn-link" onClick={() => setEditingIndex(null)}>
                      Cancel edit
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="ws-pitch-btn-link"
                      onClick={() => { setEditingIndex(i); setEditText(p.proposed); }}
                    >
                      Edit before apply
                    </button>
                  )}
                  <button type="button" className="ws-pitch-btn-link" onClick={() => rejectProposal(i)}>
                    Reject
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
