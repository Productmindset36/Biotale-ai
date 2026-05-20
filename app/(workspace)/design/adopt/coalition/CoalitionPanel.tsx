"use client";

import { useEffect, useState } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import {
  getCandidates,
  computeMVC,
  askLabel,
  adkarLabel,
  type Candidate,
  type MVCSlot,
} from "@/lib/coalition-suggest";
import { getPitchPager } from "@/lib/pitch-slots";
import {
  addEndorsement,
  ensureSeeded as seedEndorsements,
} from "@/lib/endorsements-store";

export function CoalitionPanel() {
  const { activeId } = useWorkspaceState();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [mvc, setMVC] = useState<{ slots: MVCSlot[]; filled: number; total: number } | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [draftEdit, setDraftEdit] = useState<{ id: string; text: string } | null>(null);

  useEffect(() => {
    if (!activeId) {
      setHydrated(true);
      return;
    }
    seedEndorsements(activeId);
    setCandidates(getCandidates(activeId));
    setMVC(computeMVC(activeId, getPitchPager(activeId)));
    setHydrated(true);
  }, [activeId]);

  if (!hydrated) return null;
  if (!activeId) {
    return <div className="ws-pitch-empty"><p>No active use case. Pick one from the sidebar.</p></div>;
  }

  const recordContact = (c: Candidate) => {
    addEndorsement(activeId, {
      endorserName: c.name,
      endorserRole: c.role,
      scope: "whole-case",
      level: "endorse",
    });
    setMVC(computeMVC(activeId, getPitchPager(activeId)));
  };

  return (
    <div className="ws-coalition">
      {mvc && (
        <section className="ws-mvc">
          <header className="ws-mvc-head">
            <div className="ws-mvc-label">Minimum Viable Coalition</div>
            <div className="ws-mvc-stat">
              {mvc.filled}/{mvc.total} slots filled
            </div>
          </header>
          <ul className="ws-mvc-slot-list">
            {mvc.slots.map((s) => (
              <li key={s.ask} className={`ws-mvc-slot${s.filledByEndorsement ? " is-filled" : ""}`}>
                <div className="ws-mvc-slot-label">{s.label}</div>
                <div className="ws-mvc-slot-desc">{s.description}</div>
                <div className="ws-mvc-slot-state">
                  {s.filledByEndorsement
                    ? <span className="ws-mvc-slot-name">✓ {s.filledByEndorsement.name}{s.filledByEndorsement.role ? ` · ${s.filledByEndorsement.role}` : ""}</span>
                    : s.filledBy
                      ? <span className="ws-mvc-slot-suggest">Suggest: {s.filledBy.name}</span>
                      : <span className="ws-mvc-slot-empty">No suggestion yet</span>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="ws-candidates">
        <div className="ws-candidates-head">
          <div className="ws-candidates-label">Recommended first conversations</div>
          <div className="ws-candidates-stat">{candidates.length} candidates</div>
        </div>

        {candidates.length === 0 ? (
          <div className="ws-pitch-empty"><p>No candidates seeded for this case yet.</p></div>
        ) : (
          <ul className="ws-candidate-list">
            {candidates.map((c) => {
              const open = expanded === c.id;
              const editingMe = draftEdit?.id === c.id;
              const draftText = editingMe ? draftEdit!.text : c.draftMessage;
              return (
                <li key={c.id} className={`ws-candidate${open ? " is-open" : ""}`}>
                  <div className="ws-candidate-row">
                    <div className="ws-candidate-avatar">
                      {c.name
                        .split(/\s+/)
                        .map((p) => p[0])
                        .filter(Boolean)
                        .slice(0, 2)
                        .join("")
                        .toUpperCase()}
                    </div>
                    <div className="ws-candidate-meta">
                      <div className="ws-candidate-name">{c.name}</div>
                      <div className="ws-candidate-role">{c.role}</div>
                      <div className="ws-candidate-why">{c.whyThem}</div>
                    </div>
                    <div className="ws-candidate-tags">
                      <span className="ws-candidate-ask" data-ask={c.ask}>{askLabel(c.ask)}</span>
                      <span className="ws-candidate-adkar" title={`ADKAR · ${adkarLabel(c.adkar)}`}>{adkarLabel(c.adkar)}</span>
                    </div>
                    <button
                      type="button"
                      className="ws-pitch-btn-link"
                      onClick={() => setExpanded(open ? null : c.id)}
                    >
                      {open ? "Collapse" : "Draft message"}
                    </button>
                  </div>
                  {open && (
                    <div className="ws-candidate-draft">
                      <textarea
                        rows={4}
                        value={draftText}
                        onChange={(e) =>
                          setDraftEdit({ id: c.id, text: e.target.value })
                        }
                      />
                      <div className="ws-candidate-draft-actions">
                        <button
                          type="button"
                          className="ws-pitch-btn"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(draftText);
                            } catch {
                              /* ignore */
                            }
                            recordContact(c);
                            setExpanded(null);
                            setDraftEdit(null);
                          }}
                        >
                          Copy + mark as sent
                        </button>
                        <button
                          type="button"
                          className="ws-pitch-btn-link"
                          onClick={() => {
                            setDraftEdit(null);
                            setExpanded(null);
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
