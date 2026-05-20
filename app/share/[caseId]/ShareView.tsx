"use client";

import { useEffect, useState } from "react";
import { CasePager } from "../../(workspace)/_components/CasePager";
import { ensureSeeded as seedFeedback } from "@/lib/feedback-store";
import { ensureSeeded as seedEndorsements } from "@/lib/endorsements-store";
import { ScoreCard } from "../../(workspace)/design/adopt/_components/ScoreCard";
import { CoalitionMosaic } from "../../(workspace)/design/adopt/_components/CoalitionMosaic";
import type { ShareScope } from "@/lib/share-token";

export function ShareView({ caseId, scope }: { caseId: string; scope: ShareScope }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    seedFeedback(caseId);
    seedEndorsements(caseId);
    setReady(true);
  }, [caseId]);

  if (!ready) return null;

  return (
    <main className="ws-share-page">
      <header className="ws-share-header">
        <div className="ws-share-brand">adapteam.ai</div>
        <div className="ws-share-eyebrow">
          {scope === "view"
            ? "Read-only — react to acknowledge"
            : scope === "comment"
              ? "You can comment on any section"
              : "You can endorse, comment, or co-own"}
        </div>
      </header>

      <div className="ws-share-grid">
        <div className="ws-share-main">
          <CasePager useCaseId={caseId} mode="share" />
        </div>
        <aside className="ws-share-side">
          <ScoreCard useCaseId={caseId} />
          <CoalitionMosaic useCaseId={caseId} />
        </aside>
      </div>

      <footer className="ws-share-footer">
        Powered by adapteam.ai — a case shaped by the people it serves.
      </footer>
    </main>
  );
}
