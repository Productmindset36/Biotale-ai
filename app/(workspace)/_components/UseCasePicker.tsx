"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getActiveUseCaseId,
  setActiveUseCaseId,
  getMode,
  setMode,
  type WorkspaceMode,
} from "@/lib/workspace-state";
import { AAA_CATALOG, type AAASummary } from "@/lib/aaa-catalog";

const ONBOARDING_KEY = "ws.onboarding-completed";
const DRAFT_PREFIX = "ws.draft.";

type UseCaseRow = {
  id: string;
  title: string;
  subtitle: string;
  score: number | null;
  source: "demo" | "user";
};

function readUserUseCases(): UseCaseRow[] {
  if (typeof window === "undefined") return [];
  const rows: UseCaseRow[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (!key?.startsWith(DRAFT_PREFIX) || !key.endsWith(".discover")) continue;
    const id = key.slice(DRAFT_PREFIX.length, -".discover".length);
    if (id.startsWith("uc_aaa_")) continue;
    try {
      const raw = window.localStorage.getItem(key);
      const parsed = raw ? (JSON.parse(raw) as { title?: string; objective?: string }) : null;
      rows.push({
        id,
        title: parsed?.title ?? `Use case ${id.slice(0, 8)}`,
        subtitle: parsed?.objective ?? "User-created draft",
        score: null,
        source: "user",
      });
    } catch {
      // skip malformed draft
    }
  }
  return rows;
}

function toRow(uc: AAASummary): UseCaseRow {
  return {
    id: uc.id,
    title: uc.title,
    subtitle: `${uc.team} · Score ${uc.score}`,
    score: uc.score,
    source: "demo",
  };
}

export function UseCasePicker() {
  const router = useRouter();
  const ref = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [mode, setModeState] = useState<WorkspaceMode>("demo");
  const [activeId, setActiveIdState] = useState<string | null>(null);
  const [userRows, setUserRows] = useState<UseCaseRow[]>([]);

  useEffect(() => {
    setModeState(getMode());
    setActiveIdState(getActiveUseCaseId());
    setUserRows(readUserUseCases());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    setUserRows(readUserUseCases());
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

  const rows: UseCaseRow[] = useMemo(() => {
    if (mode === "real") return userRows;
    return [...AAA_CATALOG.map(toRow), ...userRows];
  }, [mode, userRows]);

  const active = rows.find((r) => r.id === activeId) ?? null;

  const choose = (id: string) => {
    setActiveUseCaseId(id);
    setActiveIdState(id);
    setOpen(false);
    router.refresh();
  };

  const startNew = () => {
    const id = `uc_user_${Date.now().toString(36)}`;
    setActiveUseCaseId(id);
    setActiveIdState(id);
    setOpen(false);
    router.push("/plan/discover");
  };

  const flipMode = (next: WorkspaceMode) => {
    if (next === mode) return;
    if (next === "real") {
      const onboarded =
        typeof window !== "undefined" &&
        window.localStorage.getItem(ONBOARDING_KEY) === "1";
      if (!onboarded) {
        window.location.href = "/onboarding.html";
        return;
      }
      // Leaving demo: don't carry an AAA-seeded active id into real mode.
      if (activeId?.startsWith("uc_aaa_")) {
        setActiveUseCaseId(null);
        setActiveIdState(null);
      }
    }
    setMode(next);
    setModeState(next);
    router.refresh();
  };

  const triggerTitle = hydrated
    ? active?.title ?? (mode === "real" ? "No use case yet" : "Pick a use case")
    : "Pick a use case";
  const triggerSubtitle = hydrated
    ? active?.subtitle ?? (mode === "real" ? "Start in Discover →" : "Demo data")
    : "Demo data";

  return (
    <div className="ws-ucpicker" ref={ref}>
      <button
        type="button"
        className="ws-ucpicker-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        suppressHydrationWarning
      >
        <span className="ws-ucpicker-mark" aria-hidden="true">✦</span>
        <span className="ws-ucpicker-text">
          <span className="ws-ucpicker-title">{triggerTitle}</span>
          <span className="ws-ucpicker-sub">{triggerSubtitle}</span>
        </span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true" className="ws-ucpicker-chevron">
          <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="ws-ucpicker-menu" role="listbox" aria-label="Use cases">
          <div className="ws-ucpicker-menu-head">
            <span>Use cases</span>
            <span className="ws-ucpicker-mode-tag">{mode === "real" ? "Real" : "Demo"}</span>
          </div>

          {rows.length === 0 && (
            <div className="ws-ucpicker-empty">
              {mode === "real"
                ? "No use cases yet. Create one to start vibe-coding it end to end."
                : "Demo catalog is empty."}
            </div>
          )}

          {rows.map((row) => {
            const isActive = row.id === activeId;
            return (
              <button
                key={row.id}
                type="button"
                role="option"
                aria-selected={isActive}
                className={`ws-ucpicker-option${isActive ? " is-active" : ""}`}
                onClick={() => choose(row.id)}
              >
                <div className="ws-ucpicker-option-main">
                  <span className="ws-ucpicker-option-title">{row.title}</span>
                  <span className="ws-ucpicker-option-sub">{row.subtitle}</span>
                </div>
                {row.source === "demo" && <span className="ws-ucpicker-badge">demo</span>}
                {isActive && <span className="ws-ucpicker-check" aria-hidden="true">✓</span>}
              </button>
            );
          })}

          <button type="button" className="ws-ucpicker-new" onClick={startNew}>
            <span aria-hidden="true">＋</span> New use case
          </button>

          <div className="ws-ucpicker-modebar" role="group" aria-label="Data mode">
            <div className="ws-ucpicker-modebar-label">Data</div>
            <div className="ws-ucpicker-modebar-pills">
              <button
                type="button"
                className={`ws-ucpicker-mode-pill${mode === "demo" ? " is-on" : ""}`}
                aria-pressed={mode === "demo"}
                onClick={() => flipMode("demo")}
              >
                Demo
              </button>
              <button
                type="button"
                className={`ws-ucpicker-mode-pill${mode === "real" ? " is-on" : ""}`}
                aria-pressed={mode === "real"}
                onClick={() => flipMode("real")}
              >
                Real
              </button>
            </div>
            <div className="ws-ucpicker-mode-hint">
              {mode === "demo"
                ? "AAA Texas seed visible."
                : "Only your own use cases. AAA hidden."}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
