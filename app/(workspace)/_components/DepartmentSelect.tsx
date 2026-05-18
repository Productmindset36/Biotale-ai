"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sidebar department selector. The company profile (AAA federation) is
 * immutable — only the operating department / regional club is changeable.
 * Selection persists in localStorage; pages can read it via `getDepartment()`.
 */

const STORAGE_KEY = "ws.dept";
const DEFAULT_DEPT = "AAA Texas";

export const DEPARTMENT_OPTIONS: { value: string; description: string }[] = [
  { value: "AAA Texas", description: "Round Rock branch · Auto Club Enterprises affiliate" },
  { value: "AAA Washington", description: "Federation autonomous-SOC reference (Darktrace Antigena)" },
  { value: "The Auto Club Group", description: "Consolidated regional club · Midwest + SE" },
  { value: "Auto Club Enterprises", description: "Consolidated regional · parent of AAA Texas + CA + NM + OK" },
  { value: "CSAA Insurance Group", description: "Federation insurance entity · NetSuite + Coupa + Mitratech" },
  { value: "AAA Inc · Heathrow FL", description: "National umbrella · brand, advocacy, federation coordination" },
];

export function getDepartment(): string {
  if (typeof window === "undefined") return DEFAULT_DEPT;
  return window.localStorage.getItem(STORAGE_KEY) ?? DEFAULT_DEPT;
}

export function DepartmentSelect() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(DEFAULT_DEPT);
  const [hydrated, setHydrated] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setValue(getDepartment());
    setHydrated(true);
  }, []);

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

  const choose = (v: string) => {
    setValue(v);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, v);
    }
    setOpen(false);
  };

  return (
    <div className="ws-dept" ref={ref}>
      <button
        type="button"
        className="ws-dept-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        // Avoid SSR/CSR mismatch flicker — render default until hydrated.
        suppressHydrationWarning
      >
        <span className="ws-dept-value">{hydrated ? value : DEFAULT_DEPT}</span>
        <svg
          width="9"
          height="9"
          viewBox="0 0 10 10"
          fill="none"
          className="ws-dept-chevron"
          aria-hidden="true"
        >
          <path
            d="M2 3.5L5 6.5L8 3.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div className="ws-dept-menu" role="listbox" aria-label="Operating department">
          <div className="ws-dept-menu-head">Switch department</div>
          {DEPARTMENT_OPTIONS.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                className={`ws-dept-option${active ? " is-active" : ""}`}
                onClick={() => choose(opt.value)}
              >
                <div className="ws-dept-option-label">{opt.value}</div>
                <div className="ws-dept-option-desc">{opt.description}</div>
                {active && <span className="ws-dept-option-check">✓</span>}
              </button>
            );
          })}
          <div className="ws-dept-menu-foot">
            Company · AAA Federation
            <span className="ws-badge ws-dept-locked-badge">Locked</span>
          </div>
        </div>
      )}
    </div>
  );
}
