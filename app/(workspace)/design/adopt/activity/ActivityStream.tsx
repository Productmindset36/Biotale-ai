"use client";

import { useEffect, useMemo, useState } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import {
  listFeedback,
  ensureSeeded as seedFeedback,
  type Feedback,
} from "@/lib/feedback-store";
import {
  listEndorsements,
  ensureSeeded as seedEndorsements,
  refreshEndorsement,
  type Endorsement,
} from "@/lib/endorsements-store";

type Event =
  | { kind: "feedback"; at: number; data: Feedback }
  | { kind: "endorsement"; at: number; data: Endorsement };

function ageLabel(ts: number): string {
  const ms = Date.now() - ts;
  const days = Math.floor(ms / (24 * 60 * 60 * 1000));
  if (days >= 1) return `${days}d ago`;
  const hours = Math.floor(ms / (60 * 60 * 1000));
  if (hours >= 1) return `${hours}h ago`;
  const mins = Math.floor(ms / (60 * 1000));
  return `${mins}m ago`;
}

function describeFeedback(f: Feedback): string {
  if (f.kind === "reaction") {
    const m: Record<string, string> = { up: "reacted 👍", think: "reacted 🤔", down: "reacted 👎" };
    return `${f.authorName} ${m[f.body] ?? f.body} on §${f.section}`;
  }
  if (f.kind === "vote") return `${f.authorName} voted ${f.body} on §${f.section}`;
  return `${f.authorName} commented on §${f.section}: "${f.body.slice(0, 80)}${f.body.length > 80 ? "…" : ""}"`;
}

function describeEndorsement(e: Endorsement): string {
  const tail = e.pullQuote ? ` — "${e.pullQuote}"` : "";
  return `${e.endorserName} (${e.endorserRole ?? "—"}) ${e.level === "sponsor" ? "is sponsoring" : e.level === "co-own" ? "is co-owning" : e.level === "pilot" ? "is piloting" : "endorsed"}${e.scope !== "whole-case" ? ` §${e.scope}` : ""}${tail}`;
}

export function ActivityStream() {
  const { activeId } = useWorkspaceState();
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [endorsements, setEndorsements] = useState<Endorsement[]>([]);

  useEffect(() => {
    if (!activeId) return;
    seedFeedback(activeId);
    seedEndorsements(activeId);
    const refresh = () => {
      setFeedback(listFeedback(activeId));
      setEndorsements(listEndorsements(activeId));
    };
    refresh();
    const onStorage = (e: StorageEvent) => {
      if (e.key?.includes(activeId)) refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [activeId]);

  const events: Event[] = useMemo(() => {
    const fbE: Event[] = feedback.map((f) => ({ kind: "feedback", at: f.createdAt, data: f }));
    const enE: Event[] = endorsements.map((e) => ({ kind: "endorsement", at: e.refreshedAt ?? e.createdAt, data: e }));
    return [...fbE, ...enE].sort((a, b) => b.at - a.at);
  }, [feedback, endorsements]);

  if (!activeId) return null;

  return (
    <div className="ws-activity">
      {events.length === 0 ? (
        <div className="ws-pitch-empty"><p>No activity yet.</p></div>
      ) : (
        <ul className="ws-activity-list">
          {events.map((ev, i) => (
            <li key={i} className="ws-activity-item" data-kind={ev.kind}>
              <div className="ws-activity-dot" aria-hidden="true" />
              <div className="ws-activity-body">
                <div className="ws-activity-line">
                  {ev.kind === "feedback" ? describeFeedback(ev.data) : describeEndorsement(ev.data)}
                </div>
                <div className="ws-activity-meta">
                  {ageLabel(ev.at)}
                  {ev.kind === "endorsement" && ev.data.level !== "sponsor" && (
                    <button
                      type="button"
                      className="ws-pitch-btn-link"
                      onClick={() => {
                        refreshEndorsement(activeId, ev.data.id);
                        setEndorsements(listEndorsements(activeId));
                      }}
                    >
                      Send refresh ping
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
