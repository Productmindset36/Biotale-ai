"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listFeedback, ensureSeeded as seedFeedback } from "@/lib/feedback-store";
import { listEndorsements, ensureSeeded as seedEndorsements } from "@/lib/endorsements-store";
import { calculateScore } from "@/lib/adoption-score";
import { getPitchPager } from "@/lib/pitch-slots";
import { computeNextMove, type NextMove } from "@/lib/next-move";

export function NextMoveCard({ useCaseId }: { useCaseId: string | null }) {
  const [next, setNext] = useState<NextMove | null>(null);

  useEffect(() => {
    if (!useCaseId) return;
    seedFeedback(useCaseId);
    seedEndorsements(useCaseId);

    const compute = () => {
      const pager = getPitchPager(useCaseId);
      const feedback = listFeedback(useCaseId);
      const endorsements = listEndorsements(useCaseId);
      const score = calculateScore({ feedback, endorsements });
      setNext(computeNextMove({ pager, feedback, endorsements, score }));
    };

    compute();
    const onStorage = (e: StorageEvent) => {
      if (e.key?.includes(useCaseId)) compute();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", compute);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", compute);
    };
  }, [useCaseId]);

  if (!useCaseId || !next) return null;

  return (
    <div className="ws-nextmove">
      <div className="ws-nextmove-eyebrow">Recommended next move</div>
      <div className="ws-nextmove-headline">{next.headline}</div>
      <p className="ws-nextmove-detail">{next.detail}</p>
      <Link href={next.href} className="ws-nextmove-cta">
        {next.cta} →
      </Link>
    </div>
  );
}
