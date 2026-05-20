/**
 * Endorsements store — localStorage CRUD. Endorsement is the most-quoted
 * signal on the 1-pager; the coalition mosaic and the Acknowledgement
 * Score both lean on it.
 */

import type { PitchPhase } from "@/lib/pitch-slots";

export type EndorsementLevel = "endorse" | "sponsor" | "co-own" | "pilot";
export type EndorsementScope = "whole-case" | PitchPhase;

export type Endorsement = {
  id: string;
  caseId: string;
  endorserName: string;
  endorserRole?: string;
  scope: EndorsementScope;
  level: EndorsementLevel;
  pullQuote?: string;
  createdAt: number;
  refreshedAt?: number;
  revokedAt?: number;
};

const STORAGE_KEY = (caseId: string) => `ws.endorsements.${caseId}`;
const SEEDED_KEY = (caseId: string) => `ws.endorsements.${caseId}.seeded`;

function isBrowser() {
  return typeof window !== "undefined";
}

function readAll(caseId: string): Endorsement[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY(caseId));
    if (!raw) return [];
    return JSON.parse(raw) as Endorsement[];
  } catch {
    return [];
  }
}

function writeAll(caseId: string, list: Endorsement[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY(caseId), JSON.stringify(list));
    window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY(caseId) }));
  } catch {
    /* quota */
  }
}

export function listEndorsements(caseId: string): Endorsement[] {
  return readAll(caseId).filter((e) => !e.revokedAt);
}

export function addEndorsement(
  caseId: string,
  input: Omit<Endorsement, "id" | "caseId" | "createdAt">
): Endorsement {
  const now = Date.now();
  const e: Endorsement = {
    id: `en_${now}_${Math.random().toString(36).slice(2, 8)}`,
    caseId,
    createdAt: now,
    ...input,
  };
  const list = readAll(caseId);
  list.push(e);
  writeAll(caseId, list);
  return e;
}

export function refreshEndorsement(caseId: string, id: string): void {
  const list = readAll(caseId);
  const i = list.findIndex((e) => e.id === id);
  if (i < 0) return;
  list[i] = { ...list[i], refreshedAt: Date.now() };
  writeAll(caseId, list);
}

export function revokeEndorsement(caseId: string, id: string): void {
  const list = readAll(caseId);
  const i = list.findIndex((e) => e.id === id);
  if (i < 0) return;
  list[i] = { ...list[i], revokedAt: Date.now() };
  writeAll(caseId, list);
}

/* ─── AAA seed: prefill demo coalitions ──────────────────────────── */

type SeedSpec = Omit<Endorsement, "id" | "caseId" | "createdAt"> & {
  ageDays: number;
};

const DEMO_ENDORSEMENTS_SEED: Record<string, SeedSpec[]> = {
  uc_aaa_ers_triage_v1: [
    { endorserName: "Sarah Mitchell",  endorserRole: "CFO",                       scope: "whole-case", level: "sponsor", pullQuote: "Payback inside 6 months. Hard to argue with.",     ageDays: 5 },
    { endorserName: "Michael Tanaka",  endorserRole: "CTO",                       scope: "architecture", level: "endorse", pullQuote: "Federation-proven stack. Low integration risk.", ageDays: 8 },
    { endorserName: "Anika Kapoor",    endorserRole: "CCO",                       scope: "compliance",   level: "endorse", pullQuote: "Texas §545.157 alignment is clean.",              ageDays: 12 },
    { endorserName: "Julia Lindqvist", endorserRole: "VP Operations",             scope: "operating",    level: "endorse",                                                              ageDays: 4 },
    { endorserName: "David Rodriguez", endorserRole: "CRO",                       scope: "whole-case", level: "endorse",                                                              ageDays: 3 },
    { endorserName: "Priya Anand",     endorserRole: "Dispatch Operations Lead",  scope: "operating",    level: "champion" as any,                                                      ageDays: 7 },
    { endorserName: "Tom Reyes",       endorserRole: "Round Rock Branch Manager", scope: "whole-case", level: "pilot",   pullQuote: "I'll pilot this in Round Rock.",                  ageDays: 6 },
    { endorserName: "Lina Park",       endorserRole: "FinOps Manager",            scope: "numbers",      level: "endorse",                                                              ageDays: 9 },
    { endorserName: "Hugo Vasquez",    endorserRole: "Federation Architect",      scope: "architecture", level: "endorse",                                                              ageDays: 14 },
    { endorserName: "Ifeoma Okeke",    endorserRole: "AAA Washington SOC Lead",   scope: "compliance",   level: "endorse",                                                              ageDays: 18 },
    { endorserName: "Brian Walsh",     endorserRole: "ACE COO",                   scope: "whole-case", level: "sponsor", pullQuote: "Aligned with the federation modernisation roadmap.", ageDays: 11 },
    { endorserName: "Maria Costa",     endorserRole: "CSAA Adjuster",             scope: "operating",    level: "endorse",                                                              ageDays: 6 },
  ],
  uc_aaa_field_service_v1: [
    { endorserName: "David Rodriguez", endorserRole: "CRO",                       scope: "whole-case", level: "sponsor", ageDays: 4 },
    { endorserName: "Tom Reyes",       endorserRole: "Round Rock Branch Manager", scope: "operating",  level: "pilot",   ageDays: 3 },
    { endorserName: "Hugo Vasquez",    endorserRole: "Federation Architect",      scope: "architecture", level: "endorse", ageDays: 9 },
  ],
  uc_aaa_claims_vca_v1: [
    { endorserName: "Sarah Mitchell",  endorserRole: "CFO",                       scope: "whole-case", level: "sponsor", ageDays: 7 },
    { endorserName: "Anika Kapoor",    endorserRole: "CCO",                       scope: "compliance",   level: "endorse", ageDays: 5 },
  ],
  uc_aaa_threat_defense_v1: [
    { endorserName: "Ifeoma Okeke",    endorserRole: "AAA Washington SOC Lead",   scope: "compliance",   level: "endorse", ageDays: 22 },
  ],
};

export function ensureSeeded(caseId: string): void {
  if (!isBrowser()) return;
  if (window.localStorage.getItem(SEEDED_KEY(caseId)) === "1") return;
  const seed = DEMO_ENDORSEMENTS_SEED[caseId];
  if (!seed) {
    window.localStorage.setItem(SEEDED_KEY(caseId), "1");
    return;
  }
  const now = Date.now();
  const list: Endorsement[] = seed.map((s, idx) => {
    const created = now - s.ageDays * 24 * 60 * 60 * 1000;
    return {
      id: `en_seed_${caseId}_${idx}`,
      caseId,
      endorserName: s.endorserName,
      endorserRole: s.endorserRole,
      scope: s.scope,
      level: (s.level === ("champion" as EndorsementLevel)) ? "endorse" : s.level,
      pullQuote: s.pullQuote,
      createdAt: created,
    };
  });
  writeAll(caseId, list);
  window.localStorage.setItem(SEEDED_KEY(caseId), "1");
}
