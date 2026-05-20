"use client";

import { useEffect, useState } from "react";
import {
  listEndorsements,
  ensureSeeded as seedEndorsements,
  type Endorsement,
} from "@/lib/endorsements-store";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function levelTone(level: Endorsement["level"]): string {
  if (level === "sponsor") return "blue";
  if (level === "co-own" || level === "pilot") return "purple";
  return "muted";
}

export function CoalitionMosaic({ useCaseId }: { useCaseId: string | null }) {
  const [endorsements, setEndorsements] = useState<Endorsement[]>([]);

  useEffect(() => {
    if (!useCaseId) return;
    seedEndorsements(useCaseId);
    setEndorsements(listEndorsements(useCaseId));
    const onStorage = (e: StorageEvent) => {
      if (e.key?.startsWith(`ws.endorsements.${useCaseId}`)) {
        setEndorsements(listEndorsements(useCaseId));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [useCaseId]);

  if (!useCaseId) return null;

  const sponsors = endorsements.filter((e) => e.level === "sponsor" || e.level === "co-own" || e.level === "pilot").length;
  const standard = endorsements.length - sponsors;

  return (
    <div className="ws-mosaic">
      <div className="ws-mosaic-head">
        <div className="ws-mosaic-label">Coalition</div>
        <div className="ws-mosaic-stat">
          {endorsements.length} endorsers · {sponsors} sponsor/co-own/pilot · {standard} endorse
        </div>
      </div>
      {endorsements.length === 0 ? (
        <div className="ws-mosaic-empty">No endorsements yet. Share the 1-pager to start the coalition.</div>
      ) : (
        <ul className="ws-mosaic-grid">
          {endorsements.slice(0, 12).map((e) => (
            <li
              key={e.id}
              className="ws-mosaic-cell"
              data-tone={levelTone(e.level)}
              title={`${e.endorserName} · ${e.endorserRole ?? "—"}\n${e.pullQuote ?? ""}`}
            >
              <div className="ws-mosaic-avatar">{initials(e.endorserName)}</div>
              <div className="ws-mosaic-meta">
                <span className="ws-mosaic-name">{e.endorserName}</span>
                {e.endorserRole && <span className="ws-mosaic-role">{e.endorserRole}</span>}
              </div>
              <span className="ws-mosaic-level">{e.level}</span>
            </li>
          ))}
        </ul>
      )}
      {endorsements.some((e) => e.pullQuote) && (
        <div className="ws-mosaic-quotes">
          {endorsements
            .filter((e) => e.pullQuote)
            .slice(0, 2)
            .map((e) => (
              <blockquote key={e.id} className="ws-mosaic-quote">
                <span className="ws-mosaic-quote-body">“{e.pullQuote}”</span>
                <span className="ws-mosaic-quote-author">— {e.endorserName}, {e.endorserRole}</span>
              </blockquote>
            ))}
        </div>
      )}
    </div>
  );
}
