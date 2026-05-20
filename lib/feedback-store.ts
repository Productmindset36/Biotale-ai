/**
 * Feedback store — localStorage CRUD for the demo. Mirrors the §10 data
 * model from skill-adoption.md. Real-mode Prisma persistence is deferred.
 */

import type { PitchPhase } from "@/lib/pitch-slots";

export type FeedbackKind = "reaction" | "comment" | "vote";
export type ReactionType = "up" | "think" | "down";
export type VoteType = "for" | "against" | "needs-work";
export type FeedbackState =
  | "open"
  | "acknowledged"
  | "cleared"
  | "agent-proposed"
  | "applied"
  | "dismissed";

export type FeedbackSection = PitchPhase | "hero" | "whole-case";

export type Feedback = {
  id: string;
  caseId: string;
  authorName: string;
  authorRole?: string;
  section: FeedbackSection;
  kind: FeedbackKind;
  body: string;            // for reaction: ReactionType; for vote: VoteType; for comment: prose
  state: FeedbackState;
  dismissalReason?: string;
  refinementId?: string;
  createdAt: number;
  updatedAt: number;
};

const STORAGE_KEY = (caseId: string) => `ws.feedback.${caseId}`;
const SEEDED_KEY = (caseId: string) => `ws.feedback.${caseId}.seeded`;

function isBrowser() {
  return typeof window !== "undefined";
}

function readAll(caseId: string): Feedback[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY(caseId));
    if (!raw) return [];
    return JSON.parse(raw) as Feedback[];
  } catch {
    return [];
  }
}

function writeAll(caseId: string, list: Feedback[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY(caseId), JSON.stringify(list));
    window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY(caseId) }));
  } catch {
    /* quota */
  }
}

export function listFeedback(caseId: string): Feedback[] {
  return readAll(caseId);
}

export function listFeedbackByState(caseId: string, state: FeedbackState): Feedback[] {
  return readAll(caseId).filter((f) => f.state === state);
}

export function addFeedback(
  caseId: string,
  input: Omit<Feedback, "id" | "caseId" | "state" | "createdAt" | "updatedAt">
): Feedback {
  const now = Date.now();
  const fb: Feedback = {
    id: `fb_${now}_${Math.random().toString(36).slice(2, 8)}`,
    caseId,
    state: "open",
    createdAt: now,
    updatedAt: now,
    ...input,
  };
  const list = readAll(caseId);
  list.push(fb);
  writeAll(caseId, list);
  return fb;
}

export function updateFeedbackState(
  caseId: string,
  id: string,
  next: FeedbackState,
  extra?: Partial<Feedback>
): void {
  const list = readAll(caseId);
  const i = list.findIndex((f) => f.id === id);
  if (i < 0) return;
  list[i] = { ...list[i], state: next, updatedAt: Date.now(), ...(extra ?? {}) };
  writeAll(caseId, list);
}

export function clearFeedback(caseId: string): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(STORAGE_KEY(caseId));
}

/* ─── AAA demo seed (called once per case on first read) ─────────── */

type SeedSpec = Omit<Feedback, "id" | "caseId" | "createdAt" | "updatedAt"> & {
  ageDays: number;
};

const DEMO_FEEDBACK_SEED: Record<string, SeedSpec[]> = {
  uc_aaa_ers_triage_v1: [
    { authorName: "Julia Lindqvist", authorRole: "VP Operations",  section: "operating",   kind: "comment",  body: "FTE redeployment plan needs to address Premier-tier carve-outs explicitly.", state: "open", ageDays: 2 },
    { authorName: "Sarah Mitchell",  authorRole: "CFO",            section: "numbers",     kind: "vote",     body: "for",   state: "cleared",      ageDays: 5 },
    { authorName: "Michael Tanaka",  authorRole: "CTO",            section: "architecture",kind: "comment",  body: "DXC VIN lookup confidence threshold — what's the fallback when below 0.6?", state: "acknowledged", ageDays: 6 },
    { authorName: "Anika Kapoor",    authorRole: "CCO",            section: "compliance",  kind: "reaction", body: "up",    state: "open",         ageDays: 1 },
    { authorName: "David Rodriguez", authorRole: "CRO",            section: "whole-case",  kind: "reaction", body: "up",    state: "open",         ageDays: 1 },
    { authorName: "Julia Lindqvist", authorRole: "VP Operations",  section: "whole-case",  kind: "vote",     body: "needs-work", state: "open",   ageDays: 1 },
  ],
  uc_aaa_field_service_v1: [
    { authorName: "Michael Tanaka",  authorRole: "CTO",            section: "architecture",kind: "vote",     body: "for", state: "cleared", ageDays: 4 },
    { authorName: "David Rodriguez", authorRole: "CRO",            section: "operating",   kind: "comment", body: "AAR network technician opt-in vs required — strong opinion needed.", state: "open", ageDays: 2 },
  ],
  uc_aaa_claims_vca_v1: [
    { authorName: "Sarah Mitchell",  authorRole: "CFO",            section: "numbers",     kind: "vote",     body: "for", state: "cleared", ageDays: 6 },
    { authorName: "Anika Kapoor",    authorRole: "CCO",            section: "compliance",  kind: "comment", body: "GLBA Safeguards interaction with Mitratech legal hold needs a written-up answer.", state: "open", ageDays: 3 },
  ],
  uc_aaa_threat_defense_v1: [
    { authorName: "Michael Tanaka",  authorRole: "CTO",            section: "architecture",kind: "comment", body: "Federation log residency — is cross-club routing on the table?", state: "open", ageDays: 2 },
  ],
};

export function ensureSeeded(caseId: string): void {
  if (!isBrowser()) return;
  if (window.localStorage.getItem(SEEDED_KEY(caseId)) === "1") return;
  const seed = DEMO_FEEDBACK_SEED[caseId];
  if (!seed) {
    window.localStorage.setItem(SEEDED_KEY(caseId), "1");
    return;
  }
  const now = Date.now();
  const list: Feedback[] = seed.map((s, idx) => {
    const created = now - s.ageDays * 24 * 60 * 60 * 1000;
    return {
      id: `fb_seed_${caseId}_${idx}`,
      caseId,
      authorName: s.authorName,
      authorRole: s.authorRole,
      section: s.section,
      kind: s.kind,
      body: s.body,
      state: s.state,
      createdAt: created,
      updatedAt: created,
    };
  });
  writeAll(caseId, list);
  window.localStorage.setItem(SEEDED_KEY(caseId), "1");
}
