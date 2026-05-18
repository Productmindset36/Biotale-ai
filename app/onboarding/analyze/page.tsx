"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOnboarding } from "@/lib/hooks/useOnboarding";
import { AAA_CATALOG } from "@/lib/aaa-catalog";

const STEPS = [
  { label: "Pulling federation peer data", note: "4 sibling clubs", ms: 1200 },
  { label: "Mapping signals to your dept", note: "Automotive Services", ms: 1200 },
  { label: "Sizing financial impact", note: "7 candidate use cases", ms: 1400 },
  { label: "Drafting investment quadrant placement", note: "Cost Bleed → Moonshot", ms: 1200 },
  { label: "Loading registry assets", note: "12 reusable across the federation", ms: 1000 },
];

export default function AnalyzePage() {
  const router = useRouter();
  const { answers, hydrated } = useOnboarding();
  const [stepIndex, setStepIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (stepIndex >= STEPS.length) {
      // Brief pause before revealing.
      const t = setTimeout(() => setDone(true), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStepIndex((i) => i + 1), STEPS[stepIndex].ms);
    return () => clearTimeout(t);
  }, [stepIndex, done]);

  // Derive headline numbers from the catalog.
  const totals = useMemo(() => {
    const parseDollars = (v: string) => {
      const m = v.match(/\$?([\d.]+)\s*M/);
      return m ? parseFloat(m[1]) : 0;
    };
    const yr1 = AAA_CATALOG.reduce((sum, uc) => sum + parseDollars(uc.yr1Savings), 0);
    return {
      useCaseCount: AAA_CATALOG.length,
      yr1Total: `$${yr1.toFixed(1)}M`,
      registryAssets: 12,
    };
  }, []);

  // Greet by first name when we have it.
  const firstName = (hydrated && answers.name) ? answers.name.split(" ")[0] : "there";
  const deptLabel = hydrated && answers.dept ? answers.dept : "your dept";

  return (
    <div className="ob-analyze">
      {!done && (
        <>
          <div className="ob-analyze-spinner">
            <svg width="48" height="48" viewBox="0 0 31.72 40" fill="none" aria-hidden="true">
              <path
                d="M31.72 19.98c-6.46-6.46-16.98-6.46-23.45 0l-5.85 5.85c-3.23 3.23-3.23 8.47 0 11.7 3.23 3.24 8.47 3.24 11.7 0l17.6-17.55z"
                fill="#0143FF"
              />
              <path
                d="M31.72 19.98c-6.46 6.47-16.98 6.47-23.45 0l-5.85-5.85c-3.23-3.23-3.23-8.47 0-11.7 3.23-3.24 8.47-3.24 11.7 0l17.6 17.55z"
                fill="#20CEFE"
              />
            </svg>
          </div>
          <h1 className="ob-analyze-title">Analyzing AAA Texas for {firstName}…</h1>
          <p className="ob-analyze-sub">
            Pulling federation data, mapping it to {deptLabel}, and pre-loading your workspace.
          </p>
          <div className="ob-analyze-steps" aria-live="polite">
            {STEPS.map((s, i) => {
              const state = i < stepIndex ? "done" : i === stepIndex ? "active" : "pending";
              return (
                <div key={i} className={`ob-step is-${state}`}>
                  <span className="ob-step-mark">{state === "done" ? "✓" : i + 1}</span>
                  <span>
                    {s.label}
                    <span style={{ color: "var(--t3)", marginLeft: 8 }}>· {s.note}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}

      {done && (
        <div className="ob-reveal">
          <div className="ob-reveal-card">
            <div className="ob-reveal-eyebrow">Analysis complete · {deptLabel}</div>
            <h1 className="ob-reveal-title">
              We found {totals.useCaseCount} AI use cases for AAA Texas.
            </h1>
            <p className="ob-reveal-sub">
              {totals.yr1Total} of Year-1 savings on the table. Your workspace is pre-loaded
              with peer benchmarks, financial models, governance plans, and architecture — drawn
              from prior work across the federation.
            </p>

            <div className="ob-reveal-metrics">
              <div>
                <div className="ob-reveal-metric-label">Use cases</div>
                <div className="ob-reveal-metric-value" data-tone="blue">
                  {totals.useCaseCount}
                </div>
              </div>
              <div>
                <div className="ob-reveal-metric-label">Yr-1 savings</div>
                <div className="ob-reveal-metric-value" data-tone="green">
                  {totals.yr1Total}
                </div>
              </div>
              <div>
                <div className="ob-reveal-metric-label">Registry assets</div>
                <div className="ob-reveal-metric-value">{totals.registryAssets}</div>
              </div>
            </div>

            <Link href="/dashboard" className="ob-reveal-cta">
              Open my dashboard →
            </Link>

            <div
              style={{
                marginTop: "var(--space-5)",
                fontSize: 11,
                color: "var(--t3)",
                fontFamily: "var(--mono)",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Pre-loaded · resume anywhere · federation reuse on
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
