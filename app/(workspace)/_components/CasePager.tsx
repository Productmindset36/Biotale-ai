"use client";

import { useEffect, useState } from "react";
import {
  getPitchPager,
  PHASE_META,
  PITCH_PHASES,
  pitchCompletion,
  type PitchPager,
  type PitchPhase,
} from "@/lib/pitch-slots";
import {
  addFeedback,
  listFeedback,
  ensureSeeded as seedFeedback,
  type Feedback,
  type ReactionType,
} from "@/lib/feedback-store";
import {
  addEndorsement,
  ensureSeeded as seedEndorsements,
} from "@/lib/endorsements-store";

type Mode = "workspace" | "share" | "preview";

export function CasePager({
  useCaseId,
  mode = "workspace",
  onShare,
}: {
  useCaseId: string | null;
  mode?: Mode;
  onShare?: () => void;
}) {
  const [pager, setPager] = useState<PitchPager | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [feedbackForCase, setFeedbackForCase] = useState<Feedback[]>([]);
  const [identity, setIdentity] = useState<{ name: string; role: string }>({ name: "", role: "" });
  const [commentSection, setCommentSection] = useState<PitchPhase | "hero" | "whole-case" | null>(null);
  const [commentBody, setCommentBody] = useState("");
  const [showEndorse, setShowEndorse] = useState(false);
  const [endorseQuote, setEndorseQuote] = useState("");

  useEffect(() => {
    setPager(getPitchPager(useCaseId));
    if (useCaseId) {
      seedFeedback(useCaseId);
      seedEndorsements(useCaseId);
      setFeedbackForCase(listFeedback(useCaseId));
    }
    setHydrated(true);
  }, [useCaseId]);

  const refreshFeedback = () => {
    if (useCaseId) setFeedbackForCase(listFeedback(useCaseId));
  };

  const interactive = mode === "share";

  const requireIdentity = (): boolean => {
    if (identity.name.trim()) return true;
    const name = window.prompt("Your name (visible to the use case owner):");
    if (!name) return false;
    const role = window.prompt("Your role (optional):") ?? "";
    setIdentity({ name: name.trim(), role: role.trim() });
    return true;
  };

  const handleReaction = (kind: ReactionType) => {
    if (!useCaseId || !requireIdentity()) return;
    addFeedback(useCaseId, {
      authorName: identity.name,
      authorRole: identity.role || undefined,
      section: "whole-case",
      kind: "reaction",
      body: kind,
    });
    refreshFeedback();
  };

  const submitComment = () => {
    if (!useCaseId || !commentSection || !commentBody.trim() || !requireIdentity()) return;
    addFeedback(useCaseId, {
      authorName: identity.name,
      authorRole: identity.role || undefined,
      section: commentSection,
      kind: "comment",
      body: commentBody.trim(),
    });
    setCommentSection(null);
    setCommentBody("");
    refreshFeedback();
  };

  const submitEndorse = (level: "endorse" | "co-own") => {
    if (!useCaseId || !requireIdentity()) return;
    addEndorsement(useCaseId, {
      endorserName: identity.name,
      endorserRole: identity.role || undefined,
      scope: "whole-case",
      level,
      pullQuote: endorseQuote.trim() || undefined,
    });
    setShowEndorse(false);
    setEndorseQuote("");
  };

  // Re-read on focus so edits made on the Pitch route reflect here.
  useEffect(() => {
    if (mode === "share") return;
    const onFocus = () => setPager(getPitchPager(useCaseId));
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [useCaseId, mode]);

  if (!hydrated || !useCaseId) {
    return (
      <div className="ws-pager ws-pager-empty">
        <p>No active use case. Pick one from the sidebar.</p>
      </div>
    );
  }

  if (!pager) {
    return (
      <div className="ws-pager ws-pager-empty">
        <p>Use case not found.</p>
      </div>
    );
  }

  const { filled, total } = pitchCompletion(pager);

  return (
    <article className="ws-pager" aria-label="Case 1-pager">
      <header className="ws-pager-hero">
        <div className="ws-pager-eyebrow">
          <span>Case 1-pager</span>
          <span className="ws-pager-completion">
            {filled}/{total} slots filled
          </span>
        </div>
        <h2 className="ws-pager-title">{pager.title}</h2>
        {pager.hero ? (
          <p className="ws-pager-lede">{pager.hero}</p>
        ) : (
          <p className="ws-pager-lede ws-pager-lede-missing">
            Hero couplet not set. Owner: write 2 sentences (problem + proposed AI use case).
          </p>
        )}
      </header>

      <section className="ws-pager-why">
        <div className="ws-pager-section-label">Why it works</div>
        <ol className="ws-pager-why-list">
          <PagerSlot phase="hook" slot={pager.slots.hook} />
          <PagerSlot phase="validation" slot={pager.slots.validation} />
          <PagerSlot phase="numbers" slot={pager.slots.numbers} />
        </ol>
      </section>

      <section className="ws-pager-rows">
        <PagerRow phase="compliance" slot={pager.slots.compliance} />
        <PagerRow phase="architecture" slot={pager.slots.architecture} />
        <PagerRow phase="operating" slot={pager.slots.operating} />
        <PagerRow phase="readiness" slot={pager.slots.readiness} />
      </section>

      <section className="ws-pager-coalition-block">
        <div className="ws-pager-section-label">Coalition</div>
        {pager.slots.coalition?.text ? (
          <p className="ws-pager-coalition-line">{pager.slots.coalition.text}</p>
        ) : (
          <p className="ws-pager-coalition-line ws-pager-missing-line">
            Coalition snapshot will populate as endorsers accumulate.
          </p>
        )}
      </section>

      {pager.openQuestions.length > 0 && (
        <section className="ws-pager-open-questions">
          <div className="ws-pager-section-label">Open questions</div>
          <ul className="ws-pager-question-list">
            {pager.openQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </section>
      )}

      {interactive && feedbackForCase.length > 0 && (
        <section className="ws-pager-feedback-summary">
          <div className="ws-pager-section-label">Recent feedback ({feedbackForCase.length})</div>
          <ul className="ws-pager-feedback-list">
            {feedbackForCase.slice(0, 5).map((f) => (
              <li key={f.id} className="ws-pager-feedback-item">
                <strong>{f.authorName}</strong>
                {f.authorRole && <span> · {f.authorRole}</span>}
                {": "}
                <span>
                  {f.kind === "reaction"
                    ? `${f.body === "up" ? "👍" : f.body === "think" ? "🤔" : "👎"} on §${f.section}`
                    : f.kind === "vote"
                      ? `voted ${f.body} on §${f.section}`
                      : f.body}
                </span>
                {f.state === "dismissed" && f.dismissalReason && (
                  <div className="ws-pager-dismissed">Owner dismissed: {f.dismissalReason}</div>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="ws-pager-cta-row">
        {interactive ? (
          <>
            <button type="button" className="ws-pager-cta" data-tone="muted" onClick={() => handleReaction("up")}>👍</button>
            <button type="button" className="ws-pager-cta" data-tone="muted" onClick={() => handleReaction("think")}>🤔</button>
            <button type="button" className="ws-pager-cta" data-tone="muted" onClick={() => handleReaction("down")}>👎</button>
            <button type="button" className="ws-pager-cta" onClick={() => setCommentSection("whole-case")}>Comment</button>
            <button type="button" className="ws-pager-cta" data-tone="blue" onClick={() => setShowEndorse(true)}>Endorse</button>
            <button type="button" className="ws-pager-cta" data-tone="blue" onClick={() => submitEndorse("co-own")}>I'd co-own this</button>
          </>
        ) : (
          <>
            <span className="ws-pager-cta-note">CTAs (react / comment / endorse) shown on the public share view.</span>
            {onShare && (
              <button type="button" className="ws-pager-cta" data-tone="blue" onClick={onShare}>
                Share link →
              </button>
            )}
          </>
        )}
      </footer>

      {interactive && commentSection && (
        <div className="ws-pager-comment-overlay" onClick={() => setCommentSection(null)}>
          <div className="ws-pager-comment-box" onClick={(e) => e.stopPropagation()}>
            <div className="ws-pager-comment-head">Comment on §{commentSection}</div>
            <textarea
              rows={3}
              value={commentBody}
              onChange={(e) => setCommentBody(e.target.value)}
              placeholder="What's on your mind?"
              maxLength={500}
              autoFocus
            />
            <div className="ws-pager-comment-actions">
              <button type="button" className="ws-pitch-btn" onClick={submitComment} disabled={!commentBody.trim()}>
                Send
              </button>
              <button type="button" className="ws-pitch-btn-link" onClick={() => setCommentSection(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {interactive && showEndorse && (
        <div className="ws-pager-comment-overlay" onClick={() => setShowEndorse(false)}>
          <div className="ws-pager-comment-box" onClick={(e) => e.stopPropagation()}>
            <div className="ws-pager-comment-head">Endorse this case</div>
            <input
              type="text"
              value={endorseQuote}
              onChange={(e) => setEndorseQuote(e.target.value)}
              placeholder="Optional pull-quote (≤ 140 chars)"
              maxLength={140}
            />
            <div className="ws-pager-comment-actions">
              <button type="button" className="ws-pitch-btn" onClick={() => submitEndorse("endorse")}>
                Endorse
              </button>
              <button type="button" className="ws-pitch-btn-link" onClick={() => setShowEndorse(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

function PagerSlot({ phase, slot }: { phase: PitchPhase; slot: { text: string } | undefined }) {
  const meta = PHASE_META[phase];
  return (
    <li className="ws-pager-why-item">
      <div className="ws-pager-why-label">{meta.label}</div>
      {slot?.text ? (
        <div className="ws-pager-why-body">{slot.text}</div>
      ) : (
        <div className="ws-pager-why-missing">
          <span>—</span>
          <a href={meta.route} className="ws-pager-why-link">
            Fill from {meta.subtitle.split(" (")[1]?.replace(")", "") ?? "phase"}
          </a>
        </div>
      )}
    </li>
  );
}

function PagerRow({ phase, slot }: { phase: PitchPhase; slot: { text: string } | undefined }) {
  const meta = PHASE_META[phase];
  return (
    <div className="ws-pager-row">
      <div className="ws-pager-row-label">{meta.label.replace("The ", "")}</div>
      {slot?.text ? (
        <div className="ws-pager-row-body">{slot.text}</div>
      ) : (
        <div className="ws-pager-row-body ws-pager-missing-line">
          —{" "}
          <a href={meta.route} className="ws-pager-row-link">
            fill from {meta.subtitle.toLowerCase()}
          </a>
        </div>
      )}
    </div>
  );
}
