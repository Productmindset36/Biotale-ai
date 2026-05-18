"use client";

import { useEffect, useRef, useState } from "react";
import type { Citation, CitationType } from "@/lib/aaa-catalog";

const TYPE_TONE: Record<CitationType, string> = {
  vendor: "blue",
  partner: "purple",
  regulation: "amber",
  research: "green",
  internal: "muted",
};

const TYPE_LABEL: Record<CitationType, string> = {
  vendor: "Vendor",
  partner: "Partner",
  regulation: "Reg",
  research: "Research",
  internal: "Internal",
};

/**
 * Full citation list. Renders as a labeled "Sources" section — used in the
 * Discover live intelligence panel and anywhere we want to expose references
 * inline.
 */
export function Citations({
  sources,
  title = "Sources",
  compact = false,
}: {
  sources: Citation[];
  title?: string;
  compact?: boolean;
}) {
  if (!sources || sources.length === 0) return null;
  return (
    <div className={compact ? "ws-citations is-compact" : "ws-citations"}>
      <div className="ws-citations-head">
        <span>{title}</span>
        <span className="ws-citations-count">{sources.length}</span>
      </div>
      <ol className="ws-citations-list">
        {sources.map((c, i) => (
          <li key={`${c.label}-${i}`} className="ws-citation">
            <span className="ws-citation-num">{i + 1}</span>
            <div className="ws-citation-body">
              <div className="ws-citation-label">
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer">
                    {c.label}
                  </a>
                ) : (
                  c.label
                )}
                {c.year != null && <span className="ws-citation-year">· {c.year}</span>}
              </div>
              {c.detail && <div className="ws-citation-detail">{c.detail}</div>}
            </div>
            <span className="ws-badge" data-tone={TYPE_TONE[c.type]} style={{ flexShrink: 0 }}>
              {TYPE_LABEL[c.type]}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Tiny pill that shows "n sources" and reveals the full citation list in a
 * floating popover on click. Used on cards where space is tight.
 */
export function CitationsPill({ sources }: { sources: Citation[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!sources || sources.length === 0) return null;

  return (
    <div className="ws-cite-pill-wrap" ref={ref}>
      <button
        type="button"
        className="ws-cite-pill"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          setOpen((v) => !v);
        }}
        title={`${sources.length} source${sources.length === 1 ? "" : "s"}`}
      >
        <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M5 2h6a2 2 0 0 1 2 2v10l-3-2-2 2-2-2-3 2V4a2 2 0 0 1 2-2z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>
          {sources.length} {sources.length === 1 ? "source" : "sources"}
        </span>
      </button>
      {open && (
        <div className="ws-cite-pop" role="dialog" aria-label="Sources">
          <Citations sources={sources} compact />
        </div>
      )}
    </div>
  );
}
