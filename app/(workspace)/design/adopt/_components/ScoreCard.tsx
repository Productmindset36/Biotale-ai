"use client";

import { useEffect, useState } from "react";
import { listFeedback, ensureSeeded as seedFeedback } from "@/lib/feedback-store";
import { listEndorsements, ensureSeeded as seedEndorsements } from "@/lib/endorsements-store";
import { calculateScore, type ScoreBreakdown } from "@/lib/adoption-score";

export function ScoreCard({ useCaseId }: { useCaseId: string | null }) {
  const [score, setScore] = useState<ScoreBreakdown | null>(null);

  useEffect(() => {
    if (!useCaseId) return;
    seedFeedback(useCaseId);
    seedEndorsements(useCaseId);
    setScore(
      calculateScore({
        feedback: listFeedback(useCaseId),
        endorsements: listEndorsements(useCaseId),
      })
    );
    const refresh = () => {
      setScore(
        calculateScore({
          feedback: listFeedback(useCaseId),
          endorsements: listEndorsements(useCaseId),
        })
      );
    };
    const onStorage = (e: StorageEvent) => {
      if (!e.key) return;
      if (e.key.startsWith(`ws.feedback.${useCaseId}`) || e.key.startsWith(`ws.endorsements.${useCaseId}`)) {
        refresh();
      }
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", refresh);
    };
  }, [useCaseId]);

  if (!useCaseId || !score) {
    return (
      <div className="ws-scorecard ws-scorecard-empty">
        <div className="ws-scorecard-label">Acknowledgement</div>
        <div className="ws-scorecard-number">—</div>
        <p className="ws-scorecard-note">Pick a use case to see the score.</p>
      </div>
    );
  }

  const tone =
    score.ratio >= 100 ? "blue" :
    score.ratio >= 60 ? "green" :
    score.ratio >= 30 ? "amber" :
    "muted";

  return (
    <div className="ws-scorecard" data-tone={tone}>
      <div className="ws-scorecard-label">Acknowledgement</div>
      <div className="ws-scorecard-number">{score.total}</div>
      <div className="ws-scorecard-baseline">
        vs federation baseline {score.baseline} · {score.ratio}%
      </div>
      <ul className="ws-scorecard-breakdown">
        <li><span>Sponsorships</span><strong>{score.sponsorships}</strong></li>
        <li><span>Endorsements</span><strong>{score.endorsements}</strong></li>
        <li><span>Comments</span><strong>{score.comments}</strong></li>
        <li><span>Votes</span><strong>{score.votes}</strong></li>
        <li><span>Reactions</span><strong>{score.reactions}</strong></li>
      </ul>
      {score.decayingSoon > 0 && (
        <div className="ws-scorecard-warn">
          {score.decayingSoon} endorsement{score.decayingSoon > 1 ? "s" : ""} approaching half-life · refresh ping
        </div>
      )}
    </div>
  );
}
