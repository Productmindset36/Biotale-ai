/**
 * Acknowledgement score + decay.
 *
 * Composite signal. Different actions weighted differently and decayed at
 * different half-lives. Score is then divided by a federation baseline so
 * the headline is relative ("you have 76 vs federation 100 baseline").
 *
 * Pure function — pass in feedback + endorsements + baseline.
 */

import type { Feedback, ReactionType } from "@/lib/feedback-store";
import type { Endorsement } from "@/lib/endorsements-store";

const DAY_MS = 24 * 60 * 60 * 1000;

// Weights from skill-adoption.md §9.
const WEIGHT = {
  reactionUp: 1,
  reactionThink: 1,
  reactionDown: -1,
  comment: 5,
  voteFor: 3,
  voteAgainst: -2,
  voteNeedsWork: 1,
  endorse: 15,
  sponsor: 50,
  coOwn: 100,
  pilot: 100,
};

// Half-life in days, also from §9.
const HALF_LIFE = {
  reaction: 30,
  vote: 60,
  endorsement: 90,
  sponsorship: Infinity,
};

function decay(ageMs: number, halfLifeDays: number): number {
  if (halfLifeDays === Infinity) return 1;
  const ageDays = ageMs / DAY_MS;
  return Math.pow(0.5, ageDays / halfLifeDays);
}

export type ScoreBreakdown = {
  raw: number;
  reactions: number;
  votes: number;
  comments: number;
  endorsements: number;
  sponsorships: number;
  total: number;
  baseline: number;
  ratio: number;       // total / baseline, ×100 in UI
  decayingSoon: number; // count of endorsements within 14 days of half-life
};

export function calculateScore(opts: {
  feedback: Feedback[];
  endorsements: Endorsement[];
  baseline?: number;
  now?: number;
}): ScoreBreakdown {
  const now = opts.now ?? Date.now();
  const baseline = opts.baseline ?? 100; // federation average placeholder

  let reactions = 0;
  let votes = 0;
  let comments = 0;

  for (const f of opts.feedback) {
    if (f.state === "dismissed") continue;
    const age = now - f.createdAt;

    if (f.kind === "reaction") {
      const k = f.body as ReactionType;
      const w =
        k === "up" ? WEIGHT.reactionUp :
        k === "think" ? WEIGHT.reactionThink :
        WEIGHT.reactionDown;
      reactions += w * decay(age, HALF_LIFE.reaction);
    } else if (f.kind === "vote") {
      const v = f.body as string;
      const w =
        v === "for" ? WEIGHT.voteFor :
        v === "against" ? WEIGHT.voteAgainst :
        WEIGHT.voteNeedsWork;
      votes += w * decay(age, HALF_LIFE.vote);
    } else if (f.kind === "comment") {
      // Comments don't decay — but resolved comments still count as evidence
      // the case engaged with the org. Open comments count fully; cleared /
      // applied count fully; dismissed already filtered above.
      comments += WEIGHT.comment;
    }
  }

  let endorsements = 0;
  let sponsorships = 0;
  let decayingSoon = 0;

  for (const e of opts.endorsements) {
    if (e.revokedAt) continue;
    const created = e.refreshedAt ?? e.createdAt;
    const age = now - created;

    if (e.level === "sponsor") {
      sponsorships += WEIGHT.sponsor * decay(age, HALF_LIFE.sponsorship);
    } else if (e.level === "co-own") {
      sponsorships += WEIGHT.coOwn;
    } else if (e.level === "pilot") {
      sponsorships += WEIGHT.pilot;
    } else {
      // standard endorse
      const d = decay(age, HALF_LIFE.endorsement);
      endorsements += WEIGHT.endorse * d;
      // 14 days from half-life threshold
      const ageDays = age / DAY_MS;
      if (HALF_LIFE.endorsement - ageDays < 14 && d > 0) decayingSoon++;
    }
  }

  const total = Math.max(0, reactions + votes + comments + endorsements + sponsorships);
  return {
    raw: total,
    reactions: Math.round(reactions),
    votes: Math.round(votes),
    comments: Math.round(comments),
    endorsements: Math.round(endorsements),
    sponsorships: Math.round(sponsorships),
    total: Math.round(total),
    baseline,
    ratio: Math.round((total / baseline) * 100),
    decayingSoon,
  };
}
