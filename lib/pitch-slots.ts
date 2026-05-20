/**
 * Pitch slots — the spine of the case 1-pager.
 *
 * Eight phase-owned lines + a hero couplet + up to 3 owner-authored
 * open questions. Every phase agent contributes one line; the 1-pager
 * is always live and visibly incomplete until all phases run.
 *
 * Persistence (demo mode): localStorage. Persistence (real mode): would
 * be Prisma — deferred to a later iteration. For demo cases the AAA
 * catalog ships pre-seeded pitch lines.
 */

import { AAA_CATALOG, getUseCase } from "@/lib/aaa-catalog";

export const PITCH_PHASES = [
  "hook",          // discover
  "validation",    // research
  "numbers",       // invest
  "compliance",    // govern
  "architecture",  // build
  "operating",     // context
  "coalition",     // adopt (auto-derived)
  "readiness",     // solution
] as const;

export type PitchPhase = (typeof PITCH_PHASES)[number];

export type PitchSlot = {
  text: string;
  source: "seed" | "agent" | "owner";
  updatedAt: number;
};

export type PitchSlots = Partial<Record<PitchPhase, PitchSlot>>;

export type PitchPager = {
  title: string;
  hero: string;
  slots: PitchSlots;
  openQuestions: string[];
};

const STORAGE_KEY = (id: string) => `ws.pitch.${id}`;

/* ─── AAA seed pitch lines ────────────────────────────────────────── */

type SeedPitch = Omit<PitchPager, "title">;

const AAA_PITCH_SEED: Record<string, SeedPitch> = {
  uc_aaa_ers_triage_v1: {
    hero:
      "Round Rock dispatch handles 2.4M roadside calls/yr at $83 Cost-per-Call. Autonomous triage on Capacity + DXC + Amazon Lex deflects 66% of those calls without an agent.",
    slots: {
      hook: { text: "2.4M calls/yr · $83 CPC · 9.4-min AHT · 18% redispatch rate.", source: "seed", updatedAt: 0 },
      validation: { text: "AAA Washington and ACG already run this. Capacity has handled 30M+ federation calls.", source: "seed", updatedAt: 0 },
      numbers: { text: "$4.7M Yr-1 · 5-month payback · 218% IRR · Score 92.", source: "seed", updatedAt: 0 },
      compliance: { text: "PCI-DSS tokenized voice payments · Texas §545.157 hazard broadcast aligned.", source: "seed", updatedAt: 0 },
      architecture: { text: "Reuses Capacity Virtual Agent + DXC VIN lookup + Amazon Lex + AWS Connect. One new orchestrator agent.", source: "seed", updatedAt: 0 },
      operating: { text: "Redeploys 14 dispatch FTE to Premier service. No net hire.", source: "seed", updatedAt: 0 },
      coalition: { text: "12 endorsers across 4 functions. Sponsor: ACE COO.", source: "seed", updatedAt: 0 },
      readiness: { text: "PRD final, eval green, ready for Round Rock pilot Q3.", source: "seed", updatedAt: 0 },
    },
    openQuestions: [
      "Summer heat-wave volume spikes — do we throttle dispatch or surge agent capacity?",
      "Premier-member fallback behavior when confidence drops below threshold?",
      "AAA Washington's Antigena integration — federate or run parallel?",
    ],
  },
  uc_aaa_field_service_v1: {
    hero:
      "Manual technician scheduling at Round Rock averages 11–17 min per booking. Salesforce Agentforce deflects 30% of inbound 'where's my tech' calls and predictively re-routes the field.",
    slots: {
      hook: { text: "240 contracted techs · 11–17 min/transaction · 30% attrition.", source: "seed", updatedAt: 0 },
      validation: { text: "CPI Security ran this on Agentforce — 30% deflection on 'where's my technician'.", source: "seed", updatedAt: 0 },
      numbers: { text: "$2.1M Yr-1 · 7-month payback · 164% IRR · Score 89.", source: "seed", updatedAt: 0 },
      compliance: { text: "Texas tech licensing intact · ADAS calibration standards preserved.", source: "seed", updatedAt: 0 },
      architecture: { text: "Salesforce Agentforce + AAR network API + mobile tech co-pilot.", source: "seed", updatedAt: 0 },
      operating: { text: "Tech admin overhead drops from 33% to 18% of paid hours. Same headcount.", source: "seed", updatedAt: 0 },
      coalition: { text: "8 endorsers. Pilot live with Round Rock AAR network.", source: "seed", updatedAt: 0 },
      readiness: { text: "Pilot running. Production go/no-go pending Premier-member CSAT review.", source: "seed", updatedAt: 0 },
    },
    openQuestions: [
      "AAR network technician acceptance — opt-in or required for Round Rock?",
      "Storm-day re-routing override — fully autonomous or human-gated?",
    ],
  },
  uc_aaa_claims_vca_v1: {
    hero:
      "CSAA adjusters spend 40% of paid hours on data entry. OCR + classification into NetSuite cuts claims sit-time from 4–6 days to under a day, and surfaces fraud anomalies pre-payout.",
    slots: {
      hook: { text: "4–6 day claims sit-time · 40% adjuster hours on OCR/data entry.", source: "seed", updatedAt: 0 },
      validation: { text: "Forrester TEI: P&C Claims Automation, 2025. CSAA VCA reference deployed.", source: "seed", updatedAt: 0 },
      numbers: { text: "$3.4M Yr-1 · 8-month payback · 142% IRR · Score 86.", source: "seed", updatedAt: 0 },
      compliance: { text: "GLBA Safeguards Rule (FTC) · NetSuite audit trail · Mitratech legal hold.", source: "seed", updatedAt: 0 },
      architecture: { text: "OCR + classification model + NetSuite write-through. Coupa AP integration.", source: "seed", updatedAt: 0 },
      operating: { text: "Adjuster Home-Flex enabled. FTE shifts to member-facing work, no headcount change.", source: "seed", updatedAt: 0 },
      coalition: { text: "Active — 6 endorsers, CSAA CFO sponsoring.", source: "seed", updatedAt: 0 },
      readiness: { text: "Architecture validated. Awaiting GLBA review sign-off before pilot expansion.", source: "seed", updatedAt: 0 },
    },
    openQuestions: [
      "Fraud anomaly threshold — false-positive rate tolerable for adjuster review?",
      "Legacy paper-claim backlog migration plan?",
    ],
  },
  uc_aaa_threat_defense_v1: {
    hero:
      "AAA Washington's Darktrace Antigena baseline blocked autonomous threats federation-wide. Rolling that posture to AAA Texas closes a critical exposure window for member identity data.",
    slots: {
      hook: { text: "Federation-wide SOC fragmentation · Antigena baseline only in Washington.", source: "seed", updatedAt: 0 },
      validation: { text: "AAA Washington autonomous-SOC reference · Darktrace federation deployment data.", source: "seed", updatedAt: 0 },
      numbers: { text: "$1.8M Yr-1 risk-adjusted avoidance · Score 88.", source: "seed", updatedAt: 0 },
      compliance: { text: "Norton 360 member-identity coverage + GLBA · CSAA NetSuite isolation.", source: "seed", updatedAt: 0 },
      architecture: { text: "Darktrace Antigena + federation log aggregation + Norton 360 endpoint.", source: "seed", updatedAt: 0 },
      operating: { text: "Existing SOC team operates with auto-response gating. No new hire required.", source: "seed", updatedAt: 0 },
      coalition: { text: "Federation CISO engaged. CCO endorsement pending policy review.", source: "seed", updatedAt: 0 },
      readiness: { text: "Architecture cloned from Washington. Awaiting AAA Inc federation sign-off.", source: "seed", updatedAt: 0 },
    },
    openQuestions: [
      "Auto-response gating — what categories permit autonomous block vs human-in-loop?",
      "Federation log residency — cross-club routing acceptable to legal?",
    ],
  },
};

/* ─── Getters / setters ───────────────────────────────────────────── */

function isBrowser() {
  return typeof window !== "undefined";
}

function readUserPager(useCaseId: string): SeedPitch | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY(useCaseId));
    if (!raw) return null;
    return JSON.parse(raw) as SeedPitch;
  } catch {
    return null;
  }
}

function writeUserPager(useCaseId: string, pager: SeedPitch): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY(useCaseId), JSON.stringify(pager));
  } catch {
    /* quota — swallow */
  }
}

export function getPitchPager(useCaseId: string | null | undefined): PitchPager | null {
  if (!useCaseId) return null;

  const summary = getUseCase(useCaseId);
  const title = summary?.title ?? `Use case ${useCaseId.slice(0, 8)}`;

  // Demo (AAA) cases: prefer user-edited overrides on top of seed.
  if (useCaseId.startsWith("uc_aaa_")) {
    const seed = AAA_PITCH_SEED[useCaseId];
    const user = readUserPager(useCaseId);
    if (!seed && !user) return { title, hero: "", slots: {}, openQuestions: [] };
    return {
      title,
      hero: user?.hero ?? seed?.hero ?? "",
      slots: { ...(seed?.slots ?? {}), ...(user?.slots ?? {}) },
      openQuestions: user?.openQuestions ?? seed?.openQuestions ?? [],
    };
  }

  // User-created cases: localStorage only.
  const user = readUserPager(useCaseId) ?? { hero: "", slots: {}, openQuestions: [] };
  return { title, hero: user.hero, slots: user.slots, openQuestions: user.openQuestions };
}

export function setHero(useCaseId: string, hero: string): void {
  const current = readUserPager(useCaseId) ?? { hero: "", slots: {}, openQuestions: [] };
  writeUserPager(useCaseId, { ...current, hero });
}

export function setSlot(useCaseId: string, phase: PitchPhase, text: string, source: PitchSlot["source"] = "owner"): void {
  const current = readUserPager(useCaseId) ?? { hero: "", slots: {}, openQuestions: [] };
  writeUserPager(useCaseId, {
    ...current,
    slots: { ...current.slots, [phase]: { text, source, updatedAt: Date.now() } },
  });
}

export function setOpenQuestions(useCaseId: string, questions: string[]): void {
  const current = readUserPager(useCaseId) ?? { hero: "", slots: {}, openQuestions: [] };
  writeUserPager(useCaseId, { ...current, openQuestions: questions.slice(0, 3) });
}

/* ─── Completion summary (used by the slot builder) ───────────────── */

export function pitchCompletion(pager: PitchPager | null): { filled: number; total: number } {
  if (!pager) return { filled: 0, total: PITCH_PHASES.length };
  let filled = 0;
  for (const p of PITCH_PHASES) {
    if (pager.slots[p]?.text) filled++;
  }
  return { filled, total: PITCH_PHASES.length };
}

/* ─── UI metadata: each phase ↔ which workspace route fills it ──── */

export const PHASE_META: Record<PitchPhase, { label: string; subtitle: string; route: string; required: boolean }> = {
  hook:          { label: "The hook",          subtitle: "Problem + scope (Discover)",      route: "/plan/discover",    required: true },
  validation:    { label: "The validation",    subtitle: "Market + peer (Research)",        route: "/plan/research",    required: true },
  numbers:       { label: "The numbers",       subtitle: "NPV · IRR · payback (Invest)",    route: "/plan/invest",      required: true },
  compliance:    { label: "The compliance",    subtitle: "Posture + risks (Govern)",        route: "/design/govern",    required: true },
  architecture:  { label: "The architecture",  subtitle: "Agents + tools + models (Build)", route: "/design/build",     required: false },
  operating:     { label: "The operating",     subtitle: "People + cost + KPIs (Context)",  route: "/design/context",   required: false },
  coalition:     { label: "The coalition",     subtitle: "Endorsers + sponsor (auto)",      route: "/design/adopt/coalition", required: false },
  readiness:     { label: "The readiness",     subtitle: "PRD + eval (Solution)",           route: "/execute/solution", required: true },
};

/**
 * Humanize a feedback section key — same shape as PHASE_META labels but also
 * covers "hero" and "whole-case" since feedback can target those too.
 */
export function sectionLabel(section: string): string {
  if (section === "hero") return "Hero couplet";
  if (section === "whole-case") return "Whole case";
  return (PHASE_META as Record<string, { label: string }>)[section]?.label ?? section;
}

export { AAA_CATALOG };
