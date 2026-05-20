"use client";

import { useEffect, useMemo, useState } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import {
  listFeedback,
  updateFeedbackState,
  ensureSeeded as seedFeedback,
  type Feedback,
} from "@/lib/feedback-store";
import { sectionLabel } from "@/lib/pitch-slots";

type View = "needs-decision" | "queued-for-agent" | "done";

function reactionEmoji(body: string): string {
  return body === "up" ? "👍" : body === "think" ? "🤔" : "👎";
}

function ageLabel(ts: number): string {
  const ms = Date.now() - ts;
  const days = Math.floor(ms / (24 * 60 * 60 * 1000));
  if (days >= 1) return `${days}d ago`;
  const hours = Math.floor(ms / (60 * 60 * 1000));
  if (hours >= 1) return `${hours}h ago`;
  const mins = Math.floor(ms / (60 * 1000));
  return `${Math.max(1, mins)}m ago`;
}

function inBucket(f: Feedback, view: View): boolean {
  if (view === "needs-decision") return f.state === "open" || f.state === "acknowledged";
  if (view === "queued-for-agent") return f.state === "cleared" || f.state === "agent-proposed";
  return f.state === "applied" || f.state === "dismissed";
}

export function InboxPanel() {
  const { activeId } = useWorkspaceState();
  const [items, setItems] = useState<Feedback[]>([]);
  const [view, setView] = useState<View>("needs-decision");
  const [dismissingId, setDismissingId] = useState<string | null>(null);
  const [dismissReason, setDismissReason] = useState("");

  useEffect(() => {
    if (!activeId) return;
    seedFeedback(activeId);
    setItems(listFeedback(activeId));
    const refresh = () => setItems(listFeedback(activeId));
    const onStorage = (e: StorageEvent) => {
      if (e.key?.startsWith(`ws.feedback.${activeId}`)) refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [activeId]);

  const counts = useMemo(() => {
    let needsDecision = 0;
    let queued = 0;
    let done = 0;
    let reactions = 0;
    let votes = 0;
    for (const f of items) {
      if (f.kind === "reaction") reactions++;
      else if (f.kind === "vote") votes++;
      if (inBucket(f, "needs-decision")) needsDecision++;
      else if (inBucket(f, "queued-for-agent")) queued++;
      else if (inBucket(f, "done")) done++;
    }
    return { needsDecision, queued, done, reactions, votes };
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((f) => inBucket(f, view)).sort((a, b) => b.createdAt - a.createdAt);
  }, [items, view]);

  if (!activeId) {
    return <div className="ws-pitch-empty"><p>No active use case.</p></div>;
  }

  const act = (id: string, next: Feedback["state"], extra?: Partial<Feedback>) => {
    updateFeedbackState(activeId, id, next, extra);
    setItems(listFeedback(activeId));
  };

  const confirmDismiss = () => {
    if (!dismissingId || !dismissReason.trim()) return;
    act(dismissingId, "dismissed", { dismissalReason: dismissReason.trim() });
    setDismissingId(null);
    setDismissReason("");
  };

  return (
    <div className="ws-inbox">
      {/* PIPELINE — three buckets, click to switch */}
      <div className="ws-inbox-pipeline" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={view === "needs-decision"}
          className={`ws-inbox-bucket${view === "needs-decision" ? " is-active" : ""}`}
          onClick={() => setView("needs-decision")}
        >
          <div className="ws-inbox-bucket-count">{counts.needsDecision}</div>
          <div className="ws-inbox-bucket-label">Needs your decision</div>
          <div className="ws-inbox-bucket-help">New comments, reactions, and votes.</div>
        </button>
        <div className="ws-inbox-arrow" aria-hidden="true">→</div>
        <button
          type="button"
          role="tab"
          aria-selected={view === "queued-for-agent"}
          className={`ws-inbox-bucket${view === "queued-for-agent" ? " is-active" : ""}`}
          onClick={() => setView("queued-for-agent")}
        >
          <div className="ws-inbox-bucket-count">{counts.queued}</div>
          <div className="ws-inbox-bucket-label">With the agent</div>
          <div className="ws-inbox-bucket-help">Comments you sent to clustering.</div>
        </button>
        <div className="ws-inbox-arrow" aria-hidden="true">→</div>
        <button
          type="button"
          role="tab"
          aria-selected={view === "done"}
          className={`ws-inbox-bucket${view === "done" ? " is-active" : ""}`}
          onClick={() => setView("done")}
        >
          <div className="ws-inbox-bucket-count">{counts.done}</div>
          <div className="ws-inbox-bucket-label">Done</div>
          <div className="ws-inbox-bucket-help">Applied or dismissed.</div>
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="ws-inbox-empty">
          {view === "needs-decision" && (
            <>
              <strong>Inbox zero.</strong> When colleagues react or comment on the share link, you'll see them here.
            </>
          )}
          {view === "queued-for-agent" && (
            <>
              Nothing queued for the agent yet. Hit <em>Send to agent</em> on a comment to start clustering.
            </>
          )}
          {view === "done" && (
            <>
              No decisions made yet. As you Apply or Dismiss feedback, it lands here.
            </>
          )}
        </div>
      ) : (
        <ul className="ws-inbox-list">
          {filtered.map((f) => {
            const isDismissing = dismissingId === f.id;
            return (
              <li key={f.id} className="ws-inbox-item" data-kind={f.kind}>
                <div className="ws-inbox-item-head">
                  <div>
                    <strong>{f.authorName}</strong>
                    {f.authorRole && <span className="ws-inbox-item-role"> · {f.authorRole}</span>}
                  </div>
                  <span className="ws-inbox-item-age">{ageLabel(f.createdAt)}</span>
                </div>
                <div className="ws-inbox-item-context">
                  On <strong>{sectionLabel(f.section)}</strong>
                </div>
                <div className="ws-inbox-item-body">
                  {f.kind === "reaction" && <span>{reactionEmoji(f.body)} reaction</span>}
                  {f.kind === "vote" && <span>Voted <strong>{f.body}</strong></span>}
                  {f.kind === "comment" && <span>"{f.body}"</span>}
                </div>

                {f.state === "dismissed" && f.dismissalReason && (
                  <div className="ws-inbox-item-reason">
                    <strong>Dismissed:</strong> {f.dismissalReason}
                  </div>
                )}

                {view === "needs-decision" && (
                  <>
                    {!isDismissing && (
                      <div className="ws-inbox-item-actions">
                        {f.kind === "comment" ? (
                          <>
                            <button type="button" className="ws-pitch-btn" onClick={() => act(f.id, "cleared")}>
                              Send to agent
                            </button>
                            <button type="button" className="ws-pitch-btn-link" onClick={() => act(f.id, "applied")}>
                              Mark done
                            </button>
                            <button type="button" className="ws-pitch-btn-link" onClick={() => setDismissingId(f.id)}>
                              Dismiss…
                            </button>
                          </>
                        ) : (
                          <>
                            <button type="button" className="ws-pitch-btn-link" onClick={() => act(f.id, "applied")}>
                              Mark seen
                            </button>
                          </>
                        )}
                      </div>
                    )}
                    {isDismissing && (
                      <div className="ws-inbox-dismiss">
                        <input
                          type="text"
                          placeholder="Why are you dismissing? (1 line, shown publicly)"
                          value={dismissReason}
                          onChange={(e) => setDismissReason(e.target.value)}
                          maxLength={240}
                          autoFocus
                        />
                        <button type="button" className="ws-pitch-btn" onClick={confirmDismiss}>
                          Confirm
                        </button>
                        <button type="button" className="ws-pitch-btn-link" onClick={() => { setDismissingId(null); setDismissReason(""); }}>
                          Cancel
                        </button>
                      </div>
                    )}
                  </>
                )}

                {view === "queued-for-agent" && (
                  <div className="ws-inbox-item-status">
                    {f.state === "cleared" ? "Waiting to be clustered." : "Agent has proposed a refinement."}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
