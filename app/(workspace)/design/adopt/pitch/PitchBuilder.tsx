"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import {
  getPitchPager,
  PHASE_META,
  PITCH_PHASES,
  pitchCompletion,
  setHero,
  setOpenQuestions,
  setSlot,
  type PitchPager,
  type PitchPhase,
} from "@/lib/pitch-slots";

export function PitchBuilder() {
  const { activeId } = useWorkspaceState();
  const [pager, setPager] = useState<PitchPager | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Local editing state
  const [heroDraft, setHeroDraft] = useState("");
  const [openQDrafts, setOpenQDrafts] = useState<string[]>(["", "", ""]);
  const [editing, setEditing] = useState<PitchPhase | null>(null);
  const [editDraft, setEditDraft] = useState("");

  useEffect(() => {
    const p = getPitchPager(activeId);
    setPager(p);
    setHeroDraft(p?.hero ?? "");
    setOpenQDrafts([
      p?.openQuestions?.[0] ?? "",
      p?.openQuestions?.[1] ?? "",
      p?.openQuestions?.[2] ?? "",
    ]);
    setHydrated(true);
  }, [activeId]);

  const completion = useMemo(() => pitchCompletion(pager), [pager]);

  if (!hydrated) return null;

  if (!activeId) {
    return (
      <div className="ws-pitch-empty">
        <p>No active use case. Pick one from the sidebar to start building the pitch.</p>
      </div>
    );
  }

  if (!pager) return null;

  const commitHero = () => {
    setHero(activeId, heroDraft.trim());
    setPager(getPitchPager(activeId));
  };

  const commitSlot = (phase: PitchPhase) => {
    setSlot(activeId, phase, editDraft.trim(), "owner");
    setPager(getPitchPager(activeId));
    setEditing(null);
    setEditDraft("");
  };

  const commitOpenQuestions = () => {
    const cleaned = openQDrafts.map((q) => q.trim()).filter(Boolean);
    setOpenQuestions(activeId, cleaned);
    setPager(getPitchPager(activeId));
  };

  return (
    <div className="ws-pitch-builder">
      <div className="ws-pitch-progress">
        <div className="ws-pitch-progress-label">
          Pitch completion · {completion.filled}/{completion.total}
        </div>
        <div className="ws-pitch-progress-bar">
          <div
            className="ws-pitch-progress-fill"
            style={{ width: `${(completion.filled / completion.total) * 100}%` }}
          />
        </div>
      </div>

      <section className="ws-pitch-section">
        <div className="ws-pitch-section-head">
          <div className="ws-pitch-section-label">Hero couplet</div>
          <div className="ws-pitch-section-help">Two sentences. Problem + proposed AI use case.</div>
        </div>
        <textarea
          className="ws-pitch-hero-input"
          rows={3}
          value={heroDraft}
          onChange={(e) => setHeroDraft(e.target.value)}
          placeholder="e.g. Round Rock dispatch handles 2.4M roadside calls/yr at $83 Cost-per-Call. Autonomous triage on Capacity + DXC deflects 66% without an agent."
        />
        <div className="ws-pitch-section-actions">
          <button type="button" className="ws-pitch-btn" onClick={commitHero}>
            Save hero
          </button>
          {pager.hero && heroDraft.trim() !== pager.hero && (
            <span className="ws-pitch-unsaved">Unsaved changes</span>
          )}
        </div>
      </section>

      <section className="ws-pitch-section">
        <div className="ws-pitch-section-head">
          <div className="ws-pitch-section-label">Phase slots</div>
          <div className="ws-pitch-section-help">
            Each phase contributes one line. Empty slots route back to the phase that owns them.
          </div>
        </div>
        <ul className="ws-pitch-slot-list">
          {PITCH_PHASES.map((phase) => {
            const meta = PHASE_META[phase];
            const slot = pager.slots[phase];
            const isEditing = editing === phase;
            return (
              <li key={phase} className={`ws-pitch-slot${slot?.text ? " is-filled" : ""}`}>
                <div className="ws-pitch-slot-head">
                  <div className="ws-pitch-slot-label">{meta.label}</div>
                  <div className="ws-pitch-slot-sub">{meta.subtitle}</div>
                </div>
                {isEditing ? (
                  <div className="ws-pitch-slot-edit">
                    <textarea
                      rows={2}
                      value={editDraft}
                      onChange={(e) => setEditDraft(e.target.value)}
                      placeholder={`One line · ≤ 140 chars`}
                      maxLength={140}
                    />
                    <div className="ws-pitch-slot-actions">
                      <button type="button" className="ws-pitch-btn" onClick={() => commitSlot(phase)}>
                        Save
                      </button>
                      <button
                        type="button"
                        className="ws-pitch-btn-link"
                        onClick={() => {
                          setEditing(null);
                          setEditDraft("");
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : slot?.text ? (
                  <div className="ws-pitch-slot-body">
                    <div className="ws-pitch-slot-text">{slot.text}</div>
                    <div className="ws-pitch-slot-actions">
                      <span className="ws-pitch-slot-source" data-source={slot.source}>
                        {slot.source}
                      </span>
                      <button
                        type="button"
                        className="ws-pitch-btn-link"
                        onClick={() => {
                          setEditing(phase);
                          setEditDraft(slot.text);
                        }}
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="ws-pitch-slot-body">
                    <div className="ws-pitch-slot-missing">Not yet filled</div>
                    <div className="ws-pitch-slot-actions">
                      <Link href={meta.route} className="ws-pitch-btn-link">
                        Open {meta.subtitle.split(" (")[1]?.replace(")", "") ?? "phase"} →
                      </Link>
                      <button
                        type="button"
                        className="ws-pitch-btn-link"
                        onClick={() => {
                          setEditing(phase);
                          setEditDraft("");
                        }}
                      >
                        Or write inline
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="ws-pitch-section">
        <div className="ws-pitch-section-head">
          <div className="ws-pitch-section-label">Open questions</div>
          <div className="ws-pitch-section-help">
            Up to three. Public on the 1-pager. The absence of polish is itself credibility.
          </div>
        </div>
        {openQDrafts.map((q, i) => (
          <input
            key={i}
            type="text"
            className="ws-pitch-q-input"
            value={q}
            placeholder={`Open question ${i + 1}`}
            onChange={(e) => {
              const next = [...openQDrafts];
              next[i] = e.target.value;
              setOpenQDrafts(next);
            }}
            maxLength={180}
          />
        ))}
        <div className="ws-pitch-section-actions">
          <button type="button" className="ws-pitch-btn" onClick={commitOpenQuestions}>
            Save open questions
          </button>
        </div>
      </section>
    </div>
  );
}
