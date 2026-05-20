/**
 * Coalition routing engine — surfaces 5–8 named candidates with a typed
 * ask, a draft message, and an ADKAR tag. Demo mode: scripted per use case.
 * Real mode: deferred to v1.1 (would query directory + prior shipped UCs).
 */

import type { AAASummary } from "@/lib/aaa-catalog";
import type { PitchPager } from "@/lib/pitch-slots";
import { listEndorsements } from "@/lib/endorsements-store";

export type TypedAsk =
  | "champion-tech"
  | "endorse-financial"
  | "pilot-team"
  | "compliance-review"
  | "operating-model"
  | "sponsor";

export type ADKARStage = "A" | "D" | "K" | "Ab" | "R";

export type Candidate = {
  id: string;
  name: string;
  role: string;
  whyThem: string;
  ask: TypedAsk;
  adkar: ADKARStage;
  draftMessage: string;
};

const ASK_LABEL: Record<TypedAsk, string> = {
  "champion-tech": "Champion this technically",
  "endorse-financial": "Endorse the financial case",
  "pilot-team": "Pilot it in your team",
  "compliance-review": "Sign off on the compliance posture",
  "operating-model": "Validate the operating model",
  "sponsor": "Sponsor this case publicly",
};

const ADKAR_LABEL: Record<ADKARStage, string> = {
  A: "Awareness",
  D: "Desire",
  K: "Knowledge",
  Ab: "Ability",
  R: "Reinforcement",
};

export function askLabel(ask: TypedAsk): string {
  return ASK_LABEL[ask];
}

export function adkarLabel(stage: ADKARStage): string {
  return ADKAR_LABEL[stage];
}

/* ─── Per-case candidate lists ───────────────────────────────────── */

const CANDIDATES_BY_CASE: Record<string, Candidate[]> = {
  uc_aaa_ers_triage_v1: [
    { id: "p_sarah_mitchell",  name: "Sarah Mitchell",  role: "CFO",                       whyThem: "Owns the FinOps approval; 5-month payback is in her sweet spot.",   ask: "endorse-financial", adkar: "K",  draftMessage: "Sarah — quick read? 5-month payback on a federation-proven stack. The numbers section names the assumptions, the open questions name what I'm still working through." },
    { id: "p_michael_tanaka",  name: "Michael Tanaka",  role: "CTO",                       whyThem: "DXC + Capacity are in the federation stack he already owns.",        ask: "champion-tech",     adkar: "K",  draftMessage: "Michael — reuses Capacity + DXC, one new orchestrator. Architecture page is short. 🙏 a thumbs up if you're aligned." },
    { id: "p_anika_kapoor",    name: "Anika Kapoor",    role: "CCO",                       whyThem: "Texas §545.157 + PCI-DSS posture needs her sign-off.",               ask: "compliance-review", adkar: "D",  draftMessage: "Anika — compliance section: §545.157 + PCI-DSS via AWS Connect tokenization. Walk me through what's missing for your sign-off." },
    { id: "p_julia_lindqvist", name: "Julia Lindqvist", role: "VP Operations",             whyThem: "FTE redeployment touches her org directly.",                         ask: "operating-model",   adkar: "Ab", draftMessage: "Julia — operating model proposes 14-FTE redeployment to Premier service. Premier-tier carve-outs not yet specified. Can we sketch?" },
    { id: "p_tom_reyes",       name: "Tom Reyes",       role: "Round Rock Branch Manager", whyThem: "Pilot site lead — already informally backing it.",                   ask: "pilot-team",        adkar: "R",  draftMessage: "Tom — assuming we get sign-off, you're the pilot. Confirm scope: how many calls/day for the initial 4-week run?" },
    { id: "p_brian_walsh",     name: "Brian Walsh",     role: "ACE COO",                   whyThem: "Already mentioned in the case as informal sponsor — close the loop.", ask: "sponsor",          adkar: "D",  draftMessage: "Brian — quick 15 to close the loop on what an ACE-level sponsor signal looks like for this. Aim is board readiness in 4 weeks." },
    { id: "p_david_rodriguez", name: "David Rodriguez", role: "CRO",                       whyThem: "Member CSAT is his metric; the case affects Premier renewals.",       ask: "endorse-financial", adkar: "A",  draftMessage: "David — CSAT angle on this: deflection improves AHT, AHT improves NPS for Premier. Three-paragraph 1-pager attached." },
  ],
  uc_aaa_field_service_v1: [
    { id: "p_david_rodriguez", name: "David Rodriguez", role: "CRO",                       whyThem: "Premier CSAT is the upside metric.",                                 ask: "sponsor",          adkar: "D",  draftMessage: "David — Agentforce predictive scheduling. 30% deflection on 'where's my tech.' Coalition snapshot attached." },
    { id: "p_tom_reyes",       name: "Tom Reyes",       role: "Round Rock Branch Manager", whyThem: "Pilot already running.",                                             ask: "pilot-team",        adkar: "R",  draftMessage: "Tom — month-2 of pilot. Need a quick written check-in on tech acceptance for the wider case." },
    { id: "p_hugo_vasquez",    name: "Hugo Vasquez",    role: "Federation Architect",      whyThem: "Reviews any Salesforce extension at federation level.",              ask: "champion-tech",     adkar: "K",  draftMessage: "Hugo — Agentforce stays in the existing tenant. No new tenant boundary. Architecture page link." },
    { id: "p_julia_lindqvist", name: "Julia Lindqvist", role: "VP Operations",             whyThem: "Tech-admin reduction targets need her ratification.",                ask: "operating-model",   adkar: "Ab", draftMessage: "Julia — operating model claims 33→18% admin overhead. Can we benchmark against your numbers?" },
    { id: "p_lina_park",       name: "Lina Park",       role: "FinOps Manager",            whyThem: "$2.1M Yr-1 — needs FinOps thumbs-up.",                               ask: "endorse-financial", adkar: "K",  draftMessage: "Lina — payback in 7 months. Pilot data attached. One-page summary, 90 seconds." },
  ],
  uc_aaa_claims_vca_v1: [
    { id: "p_sarah_mitchell",  name: "Sarah Mitchell",  role: "CFO",                       whyThem: "Owns close-cycle metrics that the case directly improves.",          ask: "sponsor",          adkar: "R",  draftMessage: "Sarah — claims sit-time 4–6 days → <1 day. Quarterly close acceleration follows. Numbers section is the lede." },
    { id: "p_anika_kapoor",    name: "Anika Kapoor",    role: "CCO",                       whyThem: "GLBA Safeguards interaction needs explicit sign-off.",               ask: "compliance-review", adkar: "D",  draftMessage: "Anika — GLBA interaction with Mitratech legal hold is the open question. Time for 30?" },
    { id: "p_maria_costa",     name: "Maria Costa",     role: "CSAA Adjuster",             whyThem: "User of the system — her acceptance is the proof.",                  ask: "pilot-team",        adkar: "A",  draftMessage: "Maria — your day-to-day is mostly affected. Walk me through what would make this worth using." },
  ],
  uc_aaa_threat_defense_v1: [
    { id: "p_ifeoma_okeke",    name: "Ifeoma Okeke",    role: "AAA Washington SOC Lead",   whyThem: "Already runs the Antigena baseline — fastest path is to clone hers.", ask: "champion-tech",     adkar: "R",  draftMessage: "Ifeoma — cloning your Antigena posture for Round Rock. What did you wish you'd known earlier?" },
    { id: "p_anika_kapoor",    name: "Anika Kapoor",    role: "CCO",                       whyThem: "Cross-club log residency is a CCO call.",                            ask: "compliance-review", adkar: "D",  draftMessage: "Anika — federation log residency is the open question. AAA Inc policy ambiguous; flagged in §compliance." },
  ],
};

export function getCandidates(useCaseId: string): Candidate[] {
  return CANDIDATES_BY_CASE[useCaseId] ?? [];
}

/* ─── Minimum Viable Coalition ────────────────────────────────────── */

export type MVCSlot = {
  ask: TypedAsk;
  label: string;
  description: string;
  filledBy?: Candidate;
  filledByEndorsement?: { name: string; role?: string };
};

const REQUIRED_ASKS: { ask: TypedAsk; label: string; description: string }[] = [
  { ask: "sponsor",            label: "Sponsor",              description: "Exec willing to put their name on this" },
  { ask: "endorse-financial",  label: "Financial endorsement", description: "CFO or FinOps lead" },
  { ask: "champion-tech",      label: "Technical champion",    description: "Architecture / engineering owner" },
  { ask: "compliance-review",  label: "Compliance sign-off",   description: "Regulatory / risk lead" },
  { ask: "operating-model",    label: "Operating model owner", description: "VP whose org runs production" },
  { ask: "pilot-team",         label: "Pilot site",            description: "Team that'll actually run the pilot" },
];

export function computeMVC(useCaseId: string, _pager: PitchPager | null): {
  slots: MVCSlot[];
  filled: number;
  total: number;
} {
  const endorsements = listEndorsements(useCaseId);
  const candidates = getCandidates(useCaseId);

  const slots: MVCSlot[] = REQUIRED_ASKS.map(({ ask, label, description }) => {
    const candidate = candidates.find((c) => c.ask === ask);
    const matchingEndorser = endorsements.find((e) => {
      if (ask === "sponsor") return e.level === "sponsor" || e.level === "co-own";
      if (ask === "pilot-team") return e.level === "pilot";
      if (ask === "endorse-financial") return e.scope === "numbers" || e.scope === "whole-case";
      if (ask === "compliance-review") return e.scope === "compliance";
      if (ask === "champion-tech") return e.scope === "architecture";
      if (ask === "operating-model") return e.scope === "operating";
      return false;
    });
    return {
      ask,
      label,
      description,
      filledBy: candidate,
      filledByEndorsement: matchingEndorser
        ? { name: matchingEndorser.endorserName, role: matchingEndorser.endorserRole }
        : undefined,
    };
  });

  const filled = slots.filter((s) => s.filledByEndorsement).length;
  return { slots, filled, total: slots.length };
}
