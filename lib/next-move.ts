/**
 * Recommended Next Move logic — the dashboard's top CTA. Composed
 * deterministically from the current state (the Adoption Agent can later
 * override with a more contextual suggestion).
 */

import type { Feedback } from "@/lib/feedback-store";
import type { Endorsement } from "@/lib/endorsements-store";
import type { ScoreBreakdown } from "@/lib/adoption-score";
import { pitchCompletion, type PitchPager } from "@/lib/pitch-slots";

export type NextMove = {
  headline: string;
  detail: string;
  cta: string;
  href: string;
};

export function computeNextMove(opts: {
  pager: PitchPager | null;
  feedback: Feedback[];
  endorsements: Endorsement[];
  score: ScoreBreakdown;
}): NextMove {
  const { pager, feedback, endorsements, score } = opts;
  const completion = pitchCompletion(pager);

  // 1. Pitch slots incomplete — the protagonist can't pitch what isn't built.
  if (completion.filled < 3) {
    return {
      headline: "Fill the first three pitch slots",
      detail: "You can't pitch what isn't written yet. Knock out hook · validation · numbers from Plan first.",
      cta: "Open Pitch builder",
      href: "/design/adopt/pitch",
    };
  }

  // 2. Cleared comments piling up — agent can process them.
  const clearedComments = feedback.filter((f) => f.state === "cleared" && f.kind === "comment");
  if (clearedComments.length >= 5) {
    return {
      headline: "Run the agent on your inbox",
      detail: `${clearedComments.length} cleared comments are queued. The Adoption Agent will cluster them and propose refinements.`,
      cta: "Open Inbox",
      href: "/design/adopt/inbox",
    };
  }

  // 3. Decaying endorsements — refresh.
  if (score.decayingSoon > 0) {
    return {
      headline: `Refresh ${score.decayingSoon} endorsement${score.decayingSoon > 1 ? "s" : ""}`,
      detail: "Endorsements are approaching half-life. A one-click ping keeps the coalition warm.",
      cta: "Open Activity",
      href: "/design/adopt/activity",
    };
  }

  // 4. Score crossed CFO threshold.
  if (score.total >= 60 && completion.filled >= 6) {
    return {
      headline: "Take this to the CFO",
      detail: "Acknowledgement score is past the executive threshold and your pitch is substantively complete.",
      cta: "Open Executive briefing",
      href: "/design/adopt/pitch",
    };
  }

  // 5. Open feedback awaiting acknowledgement.
  const openFeedback = feedback.filter((f) => f.state === "open").length;
  if (openFeedback > 0) {
    return {
      headline: `Acknowledge ${openFeedback} new feedback ${openFeedback === 1 ? "item" : "items"}`,
      detail: "Reading is the first step. Acknowledge so contributors know you heard them.",
      cta: "Open Inbox",
      href: "/design/adopt/inbox",
    };
  }

  // 6. Coalition gaps.
  if (endorsements.length < 6) {
    return {
      headline: "Build the coalition",
      detail: "Minimum Viable Coalition needs 6 named endorsers. You have " + endorsements.length + ".",
      cta: "Open Coalition",
      href: "/design/adopt/coalition",
    };
  }

  // 7. Open Questions stale.
  if ((pager?.openQuestions.length ?? 0) === 0) {
    return {
      headline: "Add 1–3 Open Questions",
      detail: "A pitch that names what you haven't solved is more credible than one that doesn't.",
      cta: "Edit Open Questions",
      href: "/design/adopt/pitch",
    };
  }

  return {
    headline: "Keep iterating",
    detail: "The case is moving. Watch the Activity stream for the next thing that needs your attention.",
    cta: "Open Activity",
    href: "/design/adopt/activity",
  };
}
