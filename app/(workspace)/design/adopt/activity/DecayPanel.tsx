"use client";

import { useEffect, useState } from "react";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import {
  listEndorsements,
  refreshEndorsement,
  ensureSeeded as seedEndorsements,
  type Endorsement,
} from "@/lib/endorsements-store";

const DAY_MS = 24 * 60 * 60 * 1000;
const HALF_LIFE_DAYS = 90;
const WARN_WINDOW_DAYS = 14;

function ageDays(ts: number): number {
  return Math.floor((Date.now() - ts) / DAY_MS);
}

export function DecayPanel() {
  const { activeId } = useWorkspaceState();
  const [endorsements, setEndorsements] = useState<Endorsement[]>([]);

  useEffect(() => {
    if (!activeId) return;
    seedEndorsements(activeId);
    setEndorsements(listEndorsements(activeId));
    const onStorage = (e: StorageEvent) => {
      if (e.key?.startsWith(`ws.endorsements.${activeId}`)) {
        setEndorsements(listEndorsements(activeId));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [activeId]);

  if (!activeId) return null;

  const decayable = endorsements.filter((e) => e.level === "endorse");
  const atRisk = decayable.filter((e) => {
    const created = e.refreshedAt ?? e.createdAt;
    const age = ageDays(created);
    return HALF_LIFE_DAYS - age < WARN_WINDOW_DAYS;
  });

  if (atRisk.length === 0) {
    return (
      <div className="ws-pitch-empty">
        <p>No endorsements within {WARN_WINDOW_DAYS} days of half-life. Coalition is fresh.</p>
      </div>
    );
  }

  return (
    <ul className="ws-decay-list">
      {atRisk.map((e) => {
        const created = e.refreshedAt ?? e.createdAt;
        const age = ageDays(created);
        const remaining = Math.max(0, HALF_LIFE_DAYS - age);
        return (
          <li key={e.id} className="ws-decay-item">
            <div className="ws-decay-meta">
              <strong>{e.endorserName}</strong>
              {e.endorserRole && <span className="ws-decay-role"> · {e.endorserRole}</span>}
              <span className="ws-decay-section">§{e.scope}</span>
            </div>
            <div className="ws-decay-age">Endorsed {age} days ago · {remaining} day{remaining === 1 ? "" : "s"} until half-life</div>
            <button
              type="button"
              className="ws-pitch-btn"
              onClick={() => {
                refreshEndorsement(activeId, e.id);
                setEndorsements(listEndorsements(activeId));
              }}
            >
              Send refresh ping
            </button>
          </li>
        );
      })}
    </ul>
  );
}
