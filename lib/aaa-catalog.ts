/**
 * AAA use-case catalog.
 *
 * Source of truth for every use case shown in the workspace demo:
 *   - 7 summary records (used by Invest repository + Use Case Strip + Sidebar)
 *   - per-use-case Discover output (each scenario gets its own signals)
 *   - 3 themed phase bundles (ers, claims, threat) covering the other 7 agent
 *     outputs — the 4 use cases that don't have their own theme fall back to
 *     the closest sibling theme (mapped in USE_CASE_THEME).
 *
 * All content is sourced from `company/AAA.md`.
 */

import type { AgentName } from "@/lib/agent-prompts";

/* ─── Types ─────────────────────────────────────────────────────── */

export type AAAQuadrant = "Invest" | "Moonshot" | "Harvest" | "Hold";
export type AAAUrgency = "bleed" | "lag" | "ceil" | "risk" | "talent" | "moon";
export type AAAStatus = "draft" | "active" | "review" | "pilot" | "deployed";
export type AAATheme = "ers" | "claims" | "threat";

export type CitationType = "vendor" | "regulation" | "research" | "internal" | "partner";

export type Citation = {
  label: string;
  detail?: string;
  year?: number;
  url?: string;
  type: CitationType;
};

export type AAASummary = {
  id: string;
  title: string;
  description: string;
  team: string;
  quadrant: AAAQuadrant;
  urgency: AAAUrgency;
  urgencyLabel: string;
  score: number;
  status: AAAStatus;
  yr1Savings: string;
  deflectionRate: string;
  paybackMonths: string;
  irr: string;
  npv: string;
  defaultProblem: string;
  sources: Citation[];
};

type DiscoverMock = {
  title: string;
  objective: string;
  extractedSignals: Array<{
    tat?: string;
    reworkRate?: string;
    volume?: string;
    caseCost?: string;
    regulatory?: string[];
    headcount?: string;
  }>;
  quadrant: AAAQuadrant;
  quadrantReasoning: string;
  preliminaryFinancials: { yr1SavingsRange: string; paybackEstimate: string };
};

/* ─── Catalog summaries (7 use cases) ───────────────────────────── */

export const AAA_CATALOG: AAASummary[] = [
  {
    id: "uc_aaa_ers_triage_v1",
    title: "Autonomous Roadside Triage & Dispatch",
    description: "Capacity + DXC + Amazon Lex — investment case under ACE COO review",
    team: "Automotive Services",
    quadrant: "Invest",
    urgency: "bleed",
    urgencyLabel: "Cost Bleed",
    score: 92,
    status: "review",
    yr1Savings: "$4.7M",
    deflectionRate: "66%",
    paybackMonths: "5mo",
    irr: "218%",
    npv: "$12.4M",
    defaultProblem:
      "Our Round Rock dispatch team in AAA Texas handles 2.4M roadside calls/yr at $83 Cost-per-Call manual. Average handle time 9.4 min, 18% redispatch rate due to wrong VIN/location. Volume spikes 3-4× during Texas summer heatwaves — towing payouts crush our quarterly budget. We need autonomous triage like AAA Washington and ACG already run on Capacity + DXC + Amazon Lex.",
    sources: [
      { label: "Capacity case study", detail: "AAA federation — 30M+ annual calls handled autonomously", year: 2025, type: "vendor" },
      { label: "DXC Technology + AAA reference", detail: "80%+ first-attempt VIN voice-recognition accuracy", year: 2025, type: "vendor" },
      { label: "Texas Transportation Code §545.157", detail: "Slow Down, Move Over hazard broadcast mandate", type: "regulation" },
      { label: "AAA Foundation for Traffic Safety", detail: "Roadside crash reduction up to 90% with hazard broadcast", year: 2024, type: "research" },
      { label: "Federation operations benchmark", detail: "66% deflection rate · Cost-per-Call reduction", year: 2025, type: "internal" },
      { label: "PCI-DSS Council", detail: "Tokenized voice payments via AWS Connect", type: "regulation" },
    ],
  },
  {
    id: "uc_aaa_field_service_v1",
    title: "Predictive Field Service Scheduling",
    description: "Salesforce Agentforce — pilot live with Round Rock AAR network",
    team: "Automotive Services",
    quadrant: "Invest",
    urgency: "ceil",
    urgencyLabel: "Ops Ceiling",
    score: 89,
    status: "pilot",
    yr1Savings: "$2.1M",
    deflectionRate: "—",
    paybackMonths: "7mo",
    irr: "164%",
    npv: "$6.8M",
    defaultProblem:
      "Manual technician scheduling at Round Rock averages 11–17 minutes per booking/cancel/reschedule. When a tech calls in sick during a storm, the dispatcher manually re-routes 30+ jobs — losing two hours and frustrating Premier members. Technician administrative overhead is one-third of paid hours. We've seen 30% attrition. Salesforce Agentforce has proven 30% deflection on 'where's my tech' at CPI Security.",
    sources: [
      { label: "Salesforce Agentforce platform brief", detail: "Predictive scheduling + technician mobile co-pilot", year: 2025, type: "vendor" },
      { label: "CPI Security case study", detail: "30% deflection on 'where's my technician' inbound calls", year: 2025, type: "partner" },
      { label: "Forrester TEI: Field Service Automation", year: 2025, type: "research" },
      { label: "Round Rock dispatch internal metrics", detail: "240 contracted technicians · 11–17 min/transaction", year: 2025, type: "internal" },
    ],
  },
  {
    id: "uc_aaa_claims_vca_v1",
    title: "CSAA Claims Document Automation (VCA)",
    description: "OCR + NetSuite ERP — adjuster Home-Flex enablement",
    team: "Insurance & Financial Underwriting",
    quadrant: "Invest",
    urgency: "lag",
    urgencyLabel: "Falling Behind",
    score: 86,
    status: "active",
    yr1Savings: "$3.4M",
    deflectionRate: "58%",
    paybackMonths: "8mo",
    irr: "142%",
    npv: "$9.1M",
    defaultProblem:
      "CSAA adjusters manually OCR police reports, collision photos, medical bills, and legal briefs into NetSuite. Document intake is the single biggest drag on the accounting close cycle — claims sit 4–6 days waiting for classification. Home-Flex adjusters spend 40% of paid hours on data entry, not member-facing work. Fraud anomaly detection is reactive: we catch patterns weeks after payout.",
    sources: [
      { label: "CSAA Virtual Claims Assistant (VCA) reference", detail: "OCR + classification + NetSuite write-through", year: 2025, type: "internal" },
      { label: "Oracle NetSuite Insurance ERP", detail: "Federation insurance reference stack", year: 2024, type: "vendor" },
      { label: "Coupa Invoice (deployed CSAA 2019)", detail: "AP automation + strategic sourcing", type: "partner" },
      { label: "Mitratech TeamConnect (deployed CSAA 2015)", detail: "Legal matters + e-Billing", type: "partner" },
      { label: "Workday Benefits + Payroll (deployed CSAA 2011)", type: "partner" },
      { label: "GLBA Safeguards Rule (FTC)", detail: "Member data sharing with ERP systems", type: "regulation" },
      { label: "Forrester TEI: P&C Claims Automation", year: 2025, type: "research" },
    ],
  },
  {
    id: "uc_aaa_threat_defense_v1",
    title: "Autonomous Threat Defense (Darktrace Antigena)",
    description: "Federation-wide rollout from AAA Washington baseline",
    team: "Technology & Data Insights",
    quadrant: "Invest",
    urgency: "risk",
    urgencyLabel: "Double-Sided Risk",
    score: 88,
    status: "active",
    yr1Savings: "$1.8M",
    deflectionRate: "—",
    paybackMonths: "9mo",
    irr: "118%",
    npv: "$5.4M",
    defaultProblem:
      "Round Rock and the broader federation rely on a shared outsourced SOC whose analysts don't know our network. PII, member telemetry, and PCI data sit in hybrid cloud across Microsoft 365, NetSuite, and AAR vendor systems — every regional club is a high-value target. Business-hours-only monitoring leaves an 18-hour daily gap. AAA Washington already runs Darktrace Antigena in fully autonomous mode after a 24-month confidence ramp.",
    sources: [
      { label: "AAA Washington Darktrace Antigena case study", detail: "Two-year fully autonomous operation, zero disruptive containment", year: 2025, type: "internal" },
      { label: "Darktrace ROI study", detail: "Sub-second auto-containment on network anomalies", year: 2025, type: "vendor" },
      { label: "IBM Cost of Data Breach Report", detail: "$4.8M average ransomware incident (P&C insurance segment)", year: 2024, type: "research" },
      { label: "PCI-DSS Req 10/11", detail: "Continuous monitoring + log review controls", type: "regulation" },
      { label: "Federation SOC2 commitments", detail: "Auto-response actions must be auditable + reviewable", year: 2025, type: "internal" },
    ],
  },
  {
    id: "uc_aaa_norton_v1",
    title: "Member Identity Protection (Norton 360)",
    description: "Premier-tier free year — adoption tracked across federation",
    team: "Brand & Marketing",
    quadrant: "Harvest",
    urgency: "ceil",
    urgencyLabel: "Ops Ceiling",
    score: 76,
    status: "deployed",
    yr1Savings: "$680K",
    deflectionRate: "—",
    paybackMonths: "6mo",
    irr: "94%",
    npv: "$2.0M",
    defaultProblem:
      "AAA's exclusive Gen Digital partnership offers Norton 360 to members at up to 50% off, with Premier tier getting the first year free. Adoption is fragmented: only 12% of Premier members activate the benefit. We need a unified member dashboard that surfaces VPN, device scanning, dark-web monitoring, and password manager — and an in-app prompt that runs after every ERS call (when members are most receptive).",
    sources: [
      { label: "Gen Digital × AAA Norton 360 partnership brief", detail: "Up to 50% off · Premier first year free", type: "partner" },
      { label: "Norton 360 product documentation", detail: "VPN · device scan · dark-web monitoring · password manager", year: 2025, type: "vendor" },
      { label: "FTC Safeguards Rule", detail: "Member data handling for co-branded financial product", type: "regulation" },
      { label: "Federation Premier-tier adoption baseline", detail: "12% activation rate · 1.4M eligible members in AAA Texas", year: 2025, type: "internal" },
    ],
  },
  {
    id: "uc_aaa_adas_v1",
    title: "ADAS Recalibration Workflow Agent",
    description: "AAA Auto Glass + AAR network — guided static/dynamic calibration",
    team: "Automotive Services",
    quadrant: "Moonshot",
    urgency: "moon",
    urgencyLabel: "Moonshot",
    score: 71,
    status: "draft",
    yr1Savings: "$1.2M",
    deflectionRate: "—",
    paybackMonths: "14mo",
    irr: "78%",
    npv: "$3.6M",
    defaultProblem:
      "After windshield replacement, fractional misalignment of the ADAS camera can send a lane-keep system off-axis by 50 feet at highway speeds. Today AAA Auto Glass technicians manually pick between static and dynamic calibration; mistakes here are safety-critical. Recalibration is 25.4% of windshield replacement cost ($360 of $1,439.78) and rising as more vehicles ship with ADAS. AAR network needs a guided workflow agent on the technician tablet.",
    sources: [
      { label: "NHTSA ADAS guidance", detail: "Camera alignment + lane-keep system tolerances", type: "regulation" },
      { label: "AAA Auto Glass ADAS cost study", detail: "$360 ADAS share / $1,439.78 windshield avg (25.4%)", year: 2024, type: "internal" },
      { label: "OEM calibration tolerances", detail: "Stellantis · GM · Toyota factory specs", type: "partner" },
      { label: "AAA Foundation: ADA system real-world performance", detail: "ADA drift every 9 min on average highway driving", year: 2024, type: "research" },
    ],
  },
  {
    id: "uc_aaa_trip_canvas_v1",
    title: "Trip Canvas 360 Virtual Concierge",
    description: "Travel & Leisure — VR previews + member booking conversion",
    team: "Travel & Leisure Services",
    quadrant: "Hold",
    urgency: "talent",
    urgencyLabel: "Talent Hemorrhage",
    score: 64,
    status: "draft",
    yr1Savings: "$420K",
    deflectionRate: "—",
    paybackMonths: "16mo",
    irr: "52%",
    npv: "$980K",
    defaultProblem:
      "Trip Canvas hosts 360-degree VR previews of Hancock Tower, Dubai Balloon, Nha Trang Skylight and Member Choice Vacations packages, but conversion from preview-to-booking is sub-3%. Physical travel agents in branches are aging out — we have 11 retirements queued and recruiting replacements has become impossible. We need an AI concierge that synthesizes VR preview engagement, member tier, and Choice Vacations inventory into a guided itinerary draft.",
    sources: [
      { label: "Trip Canvas product (AAA Inc)", detail: "360-degree VR previews · global landmark tickets", year: 2025, type: "internal" },
      { label: "Member Choice Vacations 360 catalog", detail: "Federation high-margin guided-tour product", year: 2025, type: "internal" },
      { label: "Federation travel agent attrition data", detail: "38 agents · 11 retirements queued · zero pipeline", year: 2024, type: "internal" },
    ],
  },
  /* ─── Federation-wide additions ──────────────────────────────── */
  {
    id: "uc_aaa_member_identity_v1",
    title: "Cross-Club Member Identity Federation",
    description: "Workday + Okta — single member identity across all 30+ clubs",
    team: "Technology & Data Insights",
    quadrant: "Invest",
    urgency: "risk",
    urgencyLabel: "Double-Sided Risk",
    score: 84,
    status: "pilot",
    yr1Savings: "$1.4M",
    deflectionRate: "—",
    paybackMonths: "11mo",
    irr: "96%",
    npv: "$4.1M",
    defaultProblem:
      "Members today have separate logins across AAA Texas, AAA Washington, ACG, and CSAA — 4+ accounts per Premier member. Cross-club service is impossible without manual lookup. Federation-wide identity (Okta SSO + Workday source-of-truth) is a prerequisite for every other agentic use case.",
    sources: [
      { label: "Okta + Workday integration brief", detail: "OIDC SSO with Workday as identity source-of-truth", year: 2025, type: "vendor" },
      { label: "Federation Tech Committee minutes", detail: "Cross-club identity prioritization vote", year: 2025, type: "internal" },
      { label: "Federation cross-club access incident report", detail: "Member experience friction quantified", year: 2024, type: "internal" },
    ],
  },
  {
    id: "uc_aaa_subrogation_v1",
    title: "CSAA Subrogation Pattern Engine",
    description: "ML anomaly detection — recover subrogation payouts pre-close",
    team: "Insurance & Financial Underwriting",
    quadrant: "Invest",
    urgency: "bleed",
    urgencyLabel: "Cost Bleed",
    score: 82,
    status: "review",
    yr1Savings: "$2.6M",
    deflectionRate: "—",
    paybackMonths: "8mo",
    irr: "156%",
    npv: "$7.4M",
    defaultProblem:
      "CSAA writes off ~14% of recoverable subrogation claims because the pattern only surfaces after manual review, weeks after payout. A continuous ML model flagging recoverable third-party liability at FNOL would compress recovery cycle and lift net underwriting margin.",
    sources: [
      { label: "CSAA underwriting margin report", detail: "14% recoverable subrogation written off in 2024", year: 2024, type: "internal" },
      { label: "Insurance Information Institute (III)", detail: "Industry subrogation recovery benchmark", year: 2023, type: "research" },
      { label: "Forrester P&C Subrogation Automation Wave", year: 2024, type: "research" },
    ],
  },
  {
    id: "uc_aaa_tow_optimizer_v1",
    title: "Tow Network Capacity Optimizer",
    description: "Salesforce + custom optimizer — federation-wide tow fleet balancing",
    team: "Automotive Services",
    quadrant: "Invest",
    urgency: "ceil",
    urgencyLabel: "Ops Ceiling",
    score: 80,
    status: "pilot",
    yr1Savings: "$1.4M",
    deflectionRate: "—",
    paybackMonths: "10mo",
    irr: "112%",
    npv: "$4.2M",
    defaultProblem:
      "AAR tow partners are sized for steady-state demand. Storm-event surges create 90-minute ETAs in some ZIPs while neighboring ZIPs have idle capacity. A federation-wide capacity model + Agentforce cross-AAR routing would smooth response time and reduce member churn risk.",
    sources: [
      { label: "Salesforce Agentforce field service brief", detail: "Cross-region technician routing under live load", year: 2025, type: "vendor" },
      { label: "Federation AAR partner data", detail: "Tow capacity utilization by ZIP × weather event", year: 2025, type: "internal" },
      { label: "Auto Club Enterprises tow capacity audit", detail: "Storm-event ETA degradation analysis", year: 2024, type: "internal" },
    ],
  },
  {
    id: "uc_aaa_member_lifecycle_v1",
    title: "Membership Lifecycle Personalization",
    description: "Real-time NBA engine — Premier upgrade + retention triggers",
    team: "Brand & Marketing",
    quadrant: "Invest",
    urgency: "ceil",
    urgencyLabel: "Ops Ceiling",
    score: 83,
    status: "active",
    yr1Savings: "$1.9M",
    deflectionRate: "—",
    paybackMonths: "9mo",
    irr: "138%",
    npv: "$5.6M",
    defaultProblem:
      "Premier tier upgrade conversion sits at 4.1% federation-wide despite 2× lifetime value vs Classic. Marketing sends the same renewal email to everyone 30 days before expiry. A real-time next-best-action engine surfacing tier upgrades after high-engagement moments (post-ERS NPS≥9, travel booking, claims resolved) would move the needle.",
    sources: [
      { label: "Federation Premier-tier retention baseline", detail: "4.1% conversion · 2× LTV vs Classic", year: 2025, type: "internal" },
      { label: "Adobe Experience Platform NBA case study", detail: "Real-time next-best-action engine reference", year: 2024, type: "vendor" },
      { label: "Gartner CX Maturity Model", year: 2024, type: "research" },
    ],
  },
  {
    id: "uc_aaa_legislative_tracker_v1",
    title: "Legislative Impact Tracker",
    description: "AAA Inc Heathrow — federal + state bill summarization with member impact",
    team: "Public Affairs & Traffic Safety Advocacy",
    quadrant: "Harvest",
    urgency: "lag",
    urgencyLabel: "Falling Behind",
    score: 70,
    status: "active",
    yr1Savings: "$540K",
    deflectionRate: "—",
    paybackMonths: "9mo",
    irr: "88%",
    npv: "$1.6M",
    defaultProblem:
      "Public Affairs tracks ~2,400 federal + state bills/year touching highway safety, autonomous vehicles, insurance regulation, and motor club licensure. Manual summarization runs 6–9 days behind the legislative calendar. An LLM-summarized briefing with member-impact tagging would let advocacy teams react in 24h.",
    sources: [
      { label: "AAA Inc Heathrow Public Affairs office charter", detail: "Federal + state advocacy scope", type: "internal" },
      { label: "LegiScan API documentation", detail: "Federal + state bill ingestion feed", type: "partner" },
      { label: "Anthropic government LLM summarization pattern", year: 2025, type: "vendor" },
    ],
  },
  {
    id: "uc_aaa_highway_safety_v1",
    title: "Highway Safety Analytics Platform",
    description: "Slow-Down-Move-Over telemetry → policy + media",
    team: "Public Affairs & Traffic Safety Advocacy",
    quadrant: "Moonshot",
    urgency: "moon",
    urgencyLabel: "Moonshot",
    score: 68,
    status: "draft",
    yr1Savings: "$820K",
    deflectionRate: "—",
    paybackMonths: "18mo",
    irr: "64%",
    npv: "$2.4M",
    defaultProblem:
      "AAA Foundation publishes annual highway safety reports but the underlying data is fragmented across DOT feeds, Waze, AAR incident logs, and Stellantis fleet telemetry. Unifying these into a federation-owned analytics platform would let Public Affairs anchor every legislative push with proprietary data.",
    sources: [
      { label: "AAA Foundation for Traffic Safety annual report", year: 2023, type: "research" },
      { label: "AAA Foundation for Traffic Safety annual report", year: 2024, type: "research" },
      { label: "DOT FARS / SHRP2 data feeds", detail: "Federal accident + driving behavior datasets", type: "regulation" },
      { label: "Waze + Apple Maps + Stellantis partnership brief", detail: "Real-time fleet hazard telemetry", year: 2025, type: "partner" },
    ],
  },
  {
    id: "uc_aaa_choice_vacations_v1",
    title: "Member Choice Vacations Concierge",
    description: "Guided itinerary drafter — replaces retiring branch travel agents",
    team: "Travel & Leisure Services",
    quadrant: "Invest",
    urgency: "talent",
    urgencyLabel: "Talent Hemorrhage",
    score: 78,
    status: "active",
    yr1Savings: "$1.1M",
    deflectionRate: "—",
    paybackMonths: "11mo",
    irr: "102%",
    npv: "$3.3M",
    defaultProblem:
      "Member Choice Vacations is the highest-margin travel product, but the 38 branch travel agents who sell it are aging out (11 retirements queued). A guided AI concierge in the AAA app — pulling member tier, prior bookings, and Choice inventory — would absorb the retiring talent's load while letting remaining agents focus on high-value bookings.",
    sources: [
      { label: "Member Choice Vacations product brief", detail: "Federation high-margin travel SKU", year: 2025, type: "internal" },
      { label: "Trip Canvas conversion baseline", detail: "Sub-3% preview-to-booking", year: 2025, type: "internal" },
      { label: "Federation travel agent attrition data", detail: "38 agents · 11 retirements queued", year: 2024, type: "internal" },
    ],
  },
  {
    id: "uc_aaa_federation_kb_v1",
    title: "Federation Knowledge Graph",
    description: "Cross-club semantic search over policy + AAR + member records",
    team: "Technology & Data Insights",
    quadrant: "Moonshot",
    urgency: "moon",
    urgencyLabel: "Moonshot",
    score: 72,
    status: "draft",
    yr1Savings: "$980K",
    deflectionRate: "—",
    paybackMonths: "14mo",
    irr: "86%",
    npv: "$2.8M",
    defaultProblem:
      "Every regional club has built its own policy KB, AAR partner directory, and member service playbook. Cross-club referrals (member moves from Texas to Washington) require manual handoff. A federation knowledge graph indexed across all clubs' Confluence + SharePoint + Salesforce instances would unblock cross-club agentic workflows.",
    sources: [
      { label: "Federation Tech Committee charter", detail: "Cross-club knowledge graph initiative scope", type: "internal" },
      { label: "Confluence + SharePoint federation inventory", detail: "30+ club KB instances · ~140K pages indexed", year: 2025, type: "internal" },
      { label: "Anthropic + Pinecone GraphRAG pattern", detail: "Reference architecture for federated retrieval", year: 2025, type: "vendor" },
    ],
  },
];

const SUMMARY_BY_ID = Object.fromEntries(AAA_CATALOG.map((u) => [u.id, u])) as Record<string, AAASummary>;

export function getUseCase(id: string | null | undefined): AAASummary | null {
  if (!id) return null;
  return SUMMARY_BY_ID[id] ?? null;
}

/* ─── Per-use-case Discover output ──────────────────────────────── */

const DISCOVER_BY_ID: Record<string, DiscoverMock> = {
  uc_aaa_ers_triage_v1: {
    title: "Autonomous Roadside Triage & Dispatch",
    objective:
      "Move 65%+ of inbound ERS calls onto the Capacity/DXC autonomous triage stack — capturing ANI, classifying intent, validating VIN/eligibility, and pushing GPS-confirmed dispatch — to insulate the regional budget from weather-driven Cost-per-Call spikes.",
    extractedSignals: [
      {
        tat: "9.4 min average call handle time (manual)",
        reworkRate: "18% redispatches due to wrong vehicle/location",
        volume: "2.4M ERS calls/yr (AAA Texas territory)",
        caseCost: "$83 manual / $28 automated per call",
        regulatory: ["Slow Down Move Over (TX)", "PCI-DSS", "State insurance reg"],
        headcount: "38 dispatch FTE in Round Rock",
      },
    ],
    quadrant: "Invest",
    quadrantReasoning:
      "Highest-volume, weather-volatile operational pain in the federation. 30M+ federation-wide annual calls and a proven Capacity+DXC reference architecture put this firmly in Invest.",
    preliminaryFinancials: { yr1SavingsRange: "$3.8M – $5.6M", paybackEstimate: "4–6 months" },
  },
  uc_aaa_field_service_v1: {
    title: "Predictive Field Service Scheduling",
    objective:
      "Automate technician routing, dynamic re-scheduling, and 'where's my tech' member updates via Salesforce Agentforce — cutting administrative overhead by ~33% and reducing technician attrition from 30% to a federation-target sub-15%.",
    extractedSignals: [
      {
        tat: "11–17 min per manual booking/cancel/reschedule",
        reworkRate: "30+ jobs manually re-routed per storm event",
        volume: "180K technician dispatches/yr (AAA Texas)",
        caseCost: "~33% of paid technician hours on admin",
        regulatory: ["TX Transportation Code §545.157", "Member SLA terms"],
        headcount: "240 contracted technicians · 12 dispatch supervisors",
      },
    ],
    quadrant: "Invest",
    quadrantReasoning:
      "CPI Security parallel implementation showed 30% deflection on inbound 'where's my technician' calls; technician attrition cut by 30% post-rollout. Ops-ceiling pain with proven Agentforce blueprint.",
    preliminaryFinancials: { yr1SavingsRange: "$1.8M – $2.4M", paybackEstimate: "6–8 months" },
  },
  uc_aaa_claims_vca_v1: {
    title: "CSAA Claims Document Automation (VCA)",
    objective:
      "Deploy the Virtual Claims Assistant — OCR + classification + NetSuite ERP write-through — to take routine document intake off CSAA adjusters, freeing 40%+ of their hours for member-facing claim resolution and shrinking the accounting close cycle.",
    extractedSignals: [
      {
        tat: "4–6 days waiting on document classification",
        reworkRate: "12% claim files require manual re-keying",
        volume: "186K claim documents/month (CSAA)",
        caseCost: "$22 OCR+NetSuite vs $67 manual adjuster intake",
        regulatory: ["State Insurance Code", "GLBA", "HIPAA-adjacent medical records"],
        headcount: "412 Home-Flex adjusters · $25.32–$33.71/hr loaded",
      },
    ],
    quadrant: "Invest",
    quadrantReasoning:
      "Reference VCA flow already proven inside CSAA; integrates with existing NetSuite + Coupa + Mitratech + Workday stack. Falling-behind urgency — competitors already shrinking close-cycle days.",
    preliminaryFinancials: { yr1SavingsRange: "$2.9M – $3.8M", paybackEstimate: "7–9 months" },
  },
  uc_aaa_threat_defense_v1: {
    title: "Autonomous Threat Defense (Darktrace Antigena)",
    objective:
      "Roll out Darktrace Antigena across AAA Texas in the same Human-Confirmation → Autonomous ramp pattern AAA Washington took, extending Darktrace/ENDPOINT to remote workers off the VPN. Goal: 24/7 active defense without growing the shared SOC.",
    extractedSignals: [
      {
        tat: "Mean time to contain anomalous lateral movement: 4 hours (manual SOC)",
        reworkRate: "11% of after-hours alerts triaged the next business day",
        volume: "1.2B network events/day (federation telemetry)",
        caseCost: "Single ransomware incident: $4.8M average insurance industry",
        regulatory: ["PCI-DSS", "State data-breach notification", "Federation SOC2"],
        headcount: "Shared 4-club SOC · 6 analysts · business-hours only",
      },
    ],
    quadrant: "Invest",
    quadrantReasoning:
      "Double-sided risk: containment of an active breach AND the regulatory + member-trust exposure if PII leaks. AAA Washington's two-year clean run de-risks the autonomous-mode trajectory.",
    preliminaryFinancials: { yr1SavingsRange: "$1.5M – $2.1M (loss avoidance + SOC efficiency)", paybackEstimate: "8–10 months" },
  },
  uc_aaa_norton_v1: {
    title: "Member Identity Protection (Norton 360)",
    objective:
      "Lift Norton 360 activation from 12% to 45%+ of eligible members by surfacing the benefit in the post-ERS confirmation flow and unifying VPN / device scan / dark-web monitoring / parental controls in a single AAA member dashboard.",
    extractedSignals: [
      {
        tat: "—",
        reworkRate: "—",
        volume: "1.4M Premier-eligible members in AAA Texas",
        caseCost: "$0 to AAA (Gen Digital partnership) · $94.99–$139.99 retail value to member",
        regulatory: ["GLBA member-data sharing", "FTC Safeguards Rule"],
        headcount: "Brand & Marketing · 2 PM + co-marketing with Gen Digital",
      },
    ],
    quadrant: "Harvest",
    quadrantReasoning:
      "Existing partnership, near-zero implementation cost, primarily a UX + activation play. Harvest quadrant — proven asset, the upside is in adoption mechanics not new build.",
    preliminaryFinancials: { yr1SavingsRange: "$520K – $820K (retention uplift + co-marketing $)", paybackEstimate: "5–7 months" },
  },
  uc_aaa_adas_v1: {
    title: "ADAS Recalibration Workflow Agent",
    objective:
      "Build a guided agent on the AAR technician tablet that selects between static and dynamic calibration based on vehicle telemetry, walks the technician through laser-rig alignment, and locks the work order until the OEM tolerance is met — reducing recalibration failures and rework callbacks.",
    extractedSignals: [
      {
        tat: "—",
        reworkRate: "8% recalibration callbacks within 30 days",
        volume: "62K windshield replacements/yr through AAR (AAA Texas)",
        caseCost: "$360 ADAS cost share of $1,439.78 average glass replacement (25.4%)",
        regulatory: ["NHTSA ADAS guidance", "OEM calibration tolerances", "State auto safety inspection"],
        headcount: "27 AAR auto glass partners · ~300 active technicians",
      },
    ],
    quadrant: "Moonshot",
    quadrantReasoning:
      "Safety-critical workflow with rising volume as ADAS-equipped vehicles dominate the fleet. Moonshot: high effort, but creates a defensible AAA Auto Glass moat the OEMs can't easily replicate.",
    preliminaryFinancials: { yr1SavingsRange: "$900K – $1.4M (rework + liability)", paybackEstimate: "12–16 months" },
  },
  uc_aaa_trip_canvas_v1: {
    title: "Trip Canvas 360 Virtual Concierge",
    objective:
      "Replace the retiring branch travel agent function with an AI concierge that picks up the VR-preview engagement signal, member tier, and Member Choice Vacations inventory to draft a personalized itinerary the member can edit in the AAA app.",
    extractedSignals: [
      {
        tat: "—",
        reworkRate: "Sub-3% preview-to-booking conversion (industry parity ~7%)",
        volume: "Trip Canvas VR plays: 340K/month",
        caseCost: "Travel agent loaded: $58K/yr · 11 retirements queued",
        regulatory: ["Travel sales licensing (state)", "Member data sharing GLBA"],
        headcount: "38 branch travel agents → 11 retiring · zero pipeline",
      },
    ],
    quadrant: "Hold",
    quadrantReasoning:
      "Talent hemorrhage is real, but Trip Canvas conversion improvement is unproven and Travel revenue is a small share of the federation P&L. Hold for now; re-evaluate after the ERS triage payback validates the agentic-AI thesis at AAA Texas.",
    preliminaryFinancials: { yr1SavingsRange: "$320K – $520K", paybackEstimate: "14–18 months" },
  },
};

/* ─── Themed phase bundles ──────────────────────────────────────── */

/**
 * Map each use case to a phase-theme. The themed bundles below cover the
 * non-Discover phases (research → prd). Use cases without their own theme
 * inherit the ERS theme by default — content stays AAA-grounded even if it
 * isn't perfectly use-case-specific, which is fine for the demo.
 */
export const USE_CASE_THEME: Record<string, AAATheme> = {
  uc_aaa_ers_triage_v1: "ers",
  uc_aaa_field_service_v1: "ers",
  uc_aaa_claims_vca_v1: "claims",
  uc_aaa_threat_defense_v1: "threat",
  uc_aaa_norton_v1: "threat",
  uc_aaa_adas_v1: "ers",
  uc_aaa_trip_canvas_v1: "ers",
};

type PhaseBundle = {
  research: unknown;
  invest: unknown;
  govern: unknown;
  architecture: unknown;
  opmodel: unknown;
  adoption: unknown;
  prd: unknown;
};

/* ERS theme ------------------------------------------------------- */
const ERS_BUNDLE: PhaseBundle = {
  research: {
    benchmarks: [
      { claim: "Capacity's Virtual Agent autonomously handles 30M+ AAA member calls/year.", source: "Capacity case study (AAA federation)", year: 2025, relevance: 0.98 },
      { claim: "DXC achieves 80%+ first-attempt voice recognition accuracy on VIN capture.", source: "DXC + AAA reference", year: 2025, relevance: 0.94 },
      { claim: "Agentic ERS triage reduces Cost-per-Call by ~66% versus manual baseline.", source: "Federation operations benchmark", year: 2025, relevance: 0.96 },
      { claim: "Hazard broadcast via Waze/Apple Maps/Stellantis cuts roadside crashes up to 90%.", source: "AAA Foundation for Traffic Safety", year: 2024, relevance: 0.81 },
    ],
    peerAdoption: { rate: "Federation-wide rollout across 30+ clubs in progress", leaders: ["The Auto Club Group", "Auto Club Enterprises", "AAA Washington", "CSAA Insurance Group"], maturityNote: "AAA Washington moved to fully autonomous operation in under 24 months — same playbook applies here." },
    competitive: [{ competitor: "Allstate Roadside Services", status: "Deployed AI triage Q3 2025" }, { competitor: "Agero (OEM dispatch)", status: "GenAI co-pilot live, no autonomous deflection yet" }, { competitor: "Better World Club", status: "Manual operations" }],
    regulatory: [{ regulation: "Texas Slow Down Move Over law", tailwindOrHeadwind: "tailwind", note: "Mandates hazard broadcast — Waze/Apple Maps integration satisfies it." }, { regulation: "PCI-DSS", tailwindOrHeadwind: "headwind", note: "Voice payments must route through tokenized AWS Connect flows." }, { regulation: "State insurance commissioner data residency", tailwindOrHeadwind: "headwind", note: "Member PII tied to insurance products must remain in US regions." }],
    marketSizing: { tam: "$2.1B federation ERS spend", sam: "$320M AAA Texas territory", som: "$48M Year-1 capturable savings" },
  },
  invest: {
    financials: { yr1Savings: 4720000, laborAvoidance: 3100000, errorReduction: 980000, implementationCost: 640000, npv3yr: 12400000, irr: 2.18, paybackMonths: 5 },
    score: { total: 92, financialReturn: 96, strategicAlignment: 94, feasibility: 90, readiness: 88, risk: 82, urgency: 95 },
    sensitivity: [{ scenario: "Base (federation reference)", npv: 12400000, payback: 5 }, { scenario: "Pessimistic (-30% deflection)", npv: 6800000, payback: 9 }, { scenario: "Severe-weather upside (+40% volume)", npv: 17200000, payback: 3 }],
    recommendation: "Approve. AAA Washington and ACG have already de-risked the Capacity+DXC stack. Payback well inside 12-month threshold; weather upside scenario nearly doubles NPV. Co-fund with two adjacent regional clubs to amortize Amazon Lex integration.",
  },
  govern: {
    registryMatch: { found: true, matchedId: "uc_aaa_ers_triage_v2", similarity: 0.87 },
    complianceChecklist: [
      { step: "PCI-DSS scope review for voice payment capture", owner: "CSAA Compliance", regulation: "PCI-DSS", status: "pending" },
      { step: "State insurance data-residency attestation (TX/OK/NM)", owner: "Legal", regulation: "State Insurance Code", status: "pending" },
      { step: "Federation AI Registry entry + model card", owner: "AI Programme", regulation: "Federation Policy", status: "pending" },
      { step: "Slow Down Move Over hazard-broadcast SLA documentation", owner: "Traffic Safety Advocacy", regulation: "TX §545.157", status: "pending" },
      { step: "AAR towing-partner data-sharing agreement refresh", owner: "Automotive Services", regulation: "Vendor MSA", status: "pending" },
      { step: "501(c)(4) IRS Form 990 disclosure on technology spend", owner: "Finance", regulation: "IRS", status: "pending" },
    ],
    risks: [
      { risk: "VIN misread routes member to wrong service tier", likelihood: "med", impact: "high", mitigation: "Cross-validate Lex transcription with DXC API; escalate mismatches >2 chars." },
      { risk: "GPS telemetry leak from outbound SMS link", likelihood: "low", impact: "high", mitigation: "Signed short-TTL location tokens; redact from logs." },
      { risk: "Hazard broadcast false positive on Waze", likelihood: "med", impact: "med", mitigation: "Two-source confirmation (Lex intent + tech ack) before broadcast." },
      { risk: "Severe-weather queue starvation in non-storm regions", likelihood: "med", impact: "med", mitigation: "Federation-wide load balancing; cap cross-region routing at 15%." },
    ],
    guardrails: [
      { name: "VIN confidence threshold", rule: "Require ≥0.92 confidence from Lex+DXC; below = human handoff.", enforcement: "block" },
      { name: "PII redaction", rule: "Strip name/address/phone from logs and SMS confirmations.", enforcement: "block" },
      { name: "Premier-tier escalation", rule: "Premier members with >30 min ETA auto-escalate to live concierge.", enforcement: "warn" },
      { name: "Towing-fleet ETA sanity check", rule: "Reject ETAs <3 min or >120 min as system error.", enforcement: "block" },
    ],
    dataResidency: "US-only — inference in AWS us-east-2; AAR vendor data isolated per-club.",
    humanInTheLoop: "Mandatory for Premier escalations, ADAS-equipped vehicles, or fraud-anomaly flags. 5% sample QA reviewed by Round Rock supervisors.",
  },
  architecture: {
    businessBlueprint: {
      trigger: "Member calls 1-800-AAA-HELP from a disabled vehicle",
      steps: [
        { lane: "Member", step: "Calls AAA roadside line; ANI capture on AWS Connect" },
        { lane: "Capacity Virtual Agent", step: "ANI lookup → membership tier + vehicle profile" },
        { lane: "Amazon Lex (NLU)", step: "Classify intent — flat / fuel / lockout / battery / tow" },
        { lane: "DXC Technology API", step: "Validate VIN, warranty status, eligibility" },
        { lane: "Capacity Virtual Agent", step: "Trigger outbound SMS for GPS telemetry consent" },
        { lane: "Salesforce Agentforce", step: "Match nearest AAR fleet via live traffic + parts inventory" },
        { lane: "Capacity Virtual Agent", step: "Push ETA via SMS + voice; broadcast hazard to Waze/Apple Maps" },
        { lane: "Technician (Agentforce mobile)", step: "Receive guided troubleshooting workflow on tablet" },
        { lane: "Salesforce Agentforce", step: "Auto-draft invoice; sync to NetSuite ERP" },
      ],
      outputs: ["Resolved roadside case", "Audit record in federation Registry", "NPS survey trigger 4h post-service", "Parts inventory decrement"],
    },
    technicalBlueprint: {
      agents: [
        { name: "Capacity Virtual Agent (ERS Triage)", type: "Orchestration", status: "reuse", rationale: "Federation reference; handles 30M+ calls/yr." },
        { name: "Amazon Lex Intent Classifier", type: "NLU", status: "reuse", rationale: "80%+ first-attempt accuracy on AAA-tuned VIN grammar." },
        { name: "DXC Eligibility Adapter", type: "RAG", status: "reuse", rationale: "Existing federation contract; warranty + roadside coverage." },
        { name: "Agentforce Dispatch Coordinator", type: "Orchestration", status: "build", rationale: "AAA Texas routing rules; local AAR network config." },
        { name: "Hazard Broadcast Bridge", type: "Safety", status: "build", rationale: "Waze/Apple Maps/Stellantis API wiring with two-source guardrail." },
        { name: "Fraud Anomaly Detector", type: "ML", status: "reuse", rationale: "Borrows CSAA VCA pattern-matching model." },
      ],
      tools: [
        { name: "AWS Connect (voice IVR)", type: "Connector", status: "reuse" },
        { name: "DXC Automation API", type: "Connector", status: "reuse" },
        { name: "NetSuite ERP (CSAA)", type: "Data", status: "reuse" },
        { name: "AAR locator / parts inventory", type: "Data", status: "build" },
        { name: "Outbound SMS gateway", type: "Comms", status: "reuse" },
        { name: "Waze / Apple Maps hazard API", type: "Connector", status: "build" },
      ],
      models: [
        { name: "Claude Sonnet 4.6", provider: "Anthropic", rationale: "Reasoning across tier + warranty + dispatch logic." },
        { name: "Claude Haiku 4.5", provider: "Anthropic", rationale: "Sub-100ms intent classification per call." },
        { name: "Amazon Lex domain model", provider: "AWS", rationale: "Federation-tuned VIN + roadside vocabulary." },
      ],
      dataFlow: "Call → ANI → tier+vehicle → Lex intent → DXC eligibility → SMS GPS → Agentforce dispatch → Waze hazard → technician tablet → NetSuite invoice → NPS",
    },
    gaps: ["AAR locator/parts adapter for Round Rock", "Waze + Apple Maps hazard bridge with two-source guardrail", "Federation cross-club dispatch load balancer", "Eval suite covering 12 highest-volume intents"],
  },
  opmodel: {
    people: [
      { role: "ERS Programme Lead (Automotive Services)", count: 1, skills: ["dispatch ops", "stakeholder mgmt", "federation coordination"], type: "redeploy" },
      { role: "Dispatch Supervisor (Round Rock)", count: 2, skills: ["human-in-loop QA", "Premier escalation", "AAR liaison"], type: "redeploy" },
      { role: "ML Engineer (Capacity/Lex tuning)", count: 1, skills: ["NLU evals", "prompt eng", "AWS Connect"], type: "new-hire" },
      { role: "Field Service Coordinator", count: 3, skills: ["Agentforce admin", "technician onboarding"], type: "redeploy" },
      { role: "Compliance Analyst (PCI / state)", count: 1, skills: ["PCI-DSS audit", "state insurance reg"], type: "new-hire" },
    ],
    costs: { llmApi: "$18,400/mo (Anthropic + Lex)", infrastructure: "$11,800/mo (AWS Connect + Agentforce)", personnel: "$94,000/mo (8 FTE blended)", monitoring: "$3,200/mo (Darktrace SOC allocation)", governance: "$5,500/mo", yr1Total: "$1.84M", steadyState: "$1.59M/yr" },
    metrics: [
      { name: "Cost-per-Call (CPC)", threshold: "≤ $32 (from $83 manual)", frequency: "Daily" },
      { name: "Autonomous deflection rate", threshold: "≥ 65%", frequency: "Daily" },
      { name: "First-attempt VIN accuracy", threshold: "≥ 80%", frequency: "Real-time" },
      { name: "Average dispatch ETA", threshold: "≤ 38 min urban / ≤ 62 min rural", frequency: "Hourly" },
      { name: "Net Promoter Score (post-ERS)", threshold: "≥ 72", frequency: "Per-call survey" },
      { name: "Premier-tier escalation latency", threshold: "≤ 90 sec", frequency: "Real-time" },
      { name: "Hazard broadcast false-positive rate", threshold: "< 2%", frequency: "Daily" },
    ],
    support: { escalation: "Tier 1 (Capacity autonomous) → Tier 2 (Round Rock supervisor, <90s) → Tier 3 (ACE ops desk, <15min) → Federation bridge (P1)", humanInLoopSla: "Premier <90s; ADAS flag <2min; PCI exception <5min", incidentResponse: "PagerDuty to Round Rock + AAA Inc Heathrow; P1 <15min, P2 <2h; federation bridge if >3 clubs impacted" },
    improvement: { feedbackLoop: "Tier-2 overrides feed weekly Capacity eval; quarterly cross-club CPC review", retrainingCadence: "Lex retrained quarterly or when deflection drops >3% WoW", evalSchedule: "Nightly regression on 800-call eval covering top 12 intents + 4 ADAS paths" },
  },
  adoption: {
    stakeholders: [
      { role: "Auto Club Enterprises COO (Sponsor)", type: "sponsor", influence: "high", engagement: "Monthly steering + quarterly federation board" },
      { role: "AAA Texas Regional GM (Champion)", type: "champion", influence: "high", engagement: "Weekly ops review" },
      { role: "Round Rock dispatch team (38 FTE)", type: "user", influence: "med", engagement: "Half-day Capacity workshop + office hours" },
      { role: "AAR towing partners", type: "user", influence: "med", engagement: "Quarterly summit + Agentforce training" },
      { role: "CSAA Compliance Officer", type: "reviewer", influence: "high", engagement: "Pre-launch PCI sign-off + monthly audit" },
      { role: "Federation AI Registry steward (AAA Inc)", type: "reviewer", influence: "high", engagement: "Registry approval + reuse review" },
      { role: "Traffic Safety Advocacy Lead", type: "reviewer", influence: "med", engagement: "Hazard broadcast sign-off" },
    ],
    comms: [
      { audience: "All federation clubs", message: "AAA Texas pilot + reuse opportunity", channel: "Federation board memo", timing: "T-45 days" },
      { audience: "Round Rock branch + dispatch", message: "Capacity walkthrough", channel: "Town hall + recorded video", timing: "T-30 days" },
      { audience: "AAR towing network", message: "Agentforce mobile rollout", channel: "Partner summit + email", timing: "T-21 days" },
      { audience: "Members (Premier first)", message: "Faster, smarter roadside service", channel: "Member email + app banner", timing: "Launch day" },
      { audience: "Texas DPS / DOT", message: "Hazard broadcast §545.157 compliance", channel: "Public Affairs briefing", timing: "T-14 days" },
    ],
    literacy: [
      { audience: "Federation board / AAA Inc execs", level: "exec", resources: ["30-min briefing", "Federation reuse playbook"], owner: "ACE COO" },
      { audience: "Dispatch supervisors", level: "practitioner", resources: ["Half-day workshop", "Tier-2 playbook", "Office hours"], owner: "Regional GM" },
      { audience: "Field technicians", level: "practitioner", resources: ["Agentforce mobile training (2hr)", "Guided workflow demo"], owner: "Field Service Coordinator" },
      { audience: "ML engineering", level: "technical", resources: ["Lex+DXC architecture deep-dive", "Eval framework"], owner: "ML Engineer" },
      { audience: "Compliance & Legal", level: "compliance", resources: ["PCI-DSS scope", "State residency briefing", "Registry standard"], owner: "CSAA Compliance" },
    ],
    timeline: [
      { phase: "pre-launch", milestones: ["PCI-DSS scope approved", "Capacity+DXC smoke-tested", "Pilot cohort selected", "Hazard SLA filed with TX DPS"], owner: "ERS Programme Lead", duration: "30 days" },
      { phase: "pilot", milestones: ["10% traffic routed (evenings + weekends)", "Daily CPC/deflection/NPS review", "Weather load test", "AAR Agentforce rollout"], owner: "Regional GM", duration: "30 days" },
      { phase: "scale", milestones: ["50% traffic across AAA Texas", "Federation reuse memo", "Cross-club load balancer wired"], owner: "ERS Programme Lead", duration: "60 days" },
      { phase: "optimise", milestones: ["100% autonomous baseline", "Quarterly federation review", "ADAS path live", "Lex retrain loop"], owner: "AI Programme", duration: "Ongoing" },
    ],
  },
  prd: {
    executiveSummary: "Autonomous Roadside Triage & Dispatch: a federation-priority AI investment for AAA Texas that replaces manual ERS triage with the Capacity + DXC + Amazon Lex stack already proven at AAA Washington and The Auto Club Group. Year-1 net savings $4.7M with 5-month payback; insulates the regional budget from weather-driven Cost-per-Call spikes.",
    problemStatement: "Manual ERS triage costs $83/call and bottlenecks during weather events. Round Rock dispatch handles 2.4M calls/yr with an 18% redispatch rate; no cross-club load balancer to absorb storm surges.",
    objective: "≥65% autonomous call deflection on Capacity; cut Cost-per-Call to ≤$32; maintain NPS ≥72; meet Slow-Down-Move-Over hazard broadcast obligations.",
    financialJustification: "Year-1 savings $4.7M (labor $3.1M, error reduction $980K, ETA/fleet $640K). NPV (3yr) $12.4M, IRR 218%, payback 5 months. Pessimistic scenario still returns $6.8M NPV.",
    architecture: "Capacity → AWS Connect ANI → Lex intent → DXC eligibility → outbound GPS SMS → Agentforce dispatch → Waze/Apple Maps hazard → tablet workflow → NetSuite invoice. Reuses 4 federation registry agents; builds 2.",
    governance: "PCI-DSS scope reviewed, state insurance residency in us-east-2, federation AI Registry entry filed, §545.157 hazard SLA documented, AAR MSA refreshed, 990 disclosure prepared.",
    operatingModel: "8 FTE blended (5 redeploy, 2 new hire, 1 ML eng). Steady-state $1.59M/yr. KPIs: CPC, deflection, VIN accuracy, ETA, NPS, Premier latency.",
    adoption: "30-day pre-launch (PCI, dispatch training, AAR summit, TX DPS); 30-day pilot at 10% in Round Rock; 60-day scale to 100% with federation reuse memo.",
    acceptanceCriteria: ["Deflection ≥65% within 90 days", "CPC ≤$32 steady state", "NPS post-ERS ≥72", "VIN first-attempt ≥80%", "Zero PCI scope violations", "Hazard false-positive <2%", "Premier escalation latency ≤90s p95"],
    outOfScope: ["Spanish-language voice (Phase 2)", "Outbound prospecting calls", "Bundled CSAA claims intake", "Self-service ADAS scheduling"],
    projectPlan: [
      { phase: "Discovery & PCI scope", duration: "4 weeks", milestones: ["PCI scope filed", "Federation registry draft", "Eval suite v1"] },
      { phase: "Build & integration", duration: "8 weeks", milestones: ["Capacity+Lex+DXC wired", "Agentforce dispatch live", "Waze bridge POC"] },
      { phase: "Pilot (Round Rock)", duration: "4 weeks", milestones: ["10% traffic", "Weather load test", "AAR training"] },
      { phase: "Scale across AAA Texas", duration: "8 weeks", milestones: ["50%→100% ramp", "Cross-club balancer", "Federation memo"] },
    ],
    deploymentSpec: {
      infrastructure: "AWS us-east-2. AWS Connect for IVR, ECS Fargate orchestration, Aurora PostgreSQL state, OpenSearch AAR locator. Agentforce SaaS for dispatch + mobile.",
      integrations: ["Capacity Virtual Agent SDK", "DXC eligibility API", "Amazon Lex (AAA-tuned)", "Agentforce + Service Cloud", "Waze/Apple Maps/Stellantis hazard APIs", "NetSuite ERP", "SSO (OIDC) via Workday", "Outbound SMS"],
      security: "PCI-DSS L1 scope, KMS encrypted at rest, mTLS internal, Secrets Manager, Darktrace Antigena watching SOC.",
      monitoring: "Datadog (CPC, deflection, NPS), PagerDuty P1/P2 to Round Rock + Heathrow, nightly 800-call regression, weekly federation CPC review.",
      rollback: "Feature flag on AWS Connect routing — toggle returns 100% to manual within 60s. Capacity supports drain-mode for in-flight calls.",
    },
  },
};

/* Claims theme ---------------------------------------------------- */
const CLAIMS_BUNDLE: PhaseBundle = {
  research: {
    benchmarks: [
      { claim: "CSAA Virtual Claims Assistant cuts document classification cycle from days to minutes via OCR + ML.", source: "CSAA / NetSuite case study", year: 2025, relevance: 0.97 },
      { claim: "Insurers deploying OCR-based document automation shrink accounting close by 28–40%.", source: "Forrester TEI (P&C)", year: 2025, relevance: 0.89 },
      { claim: "Home-Flex adjusters at CSAA earn $25.32–$33.71/hr plus 5% AIP — 40% of paid hours on data entry pre-automation.", source: "CSAA internal", year: 2025, relevance: 0.95 },
      { claim: "Coupa + Mitratech + Workday + NetSuite integration pattern is the federation insurance reference stack.", source: "AAA Federation Tech Office", year: 2024, relevance: 0.92 },
    ],
    peerAdoption: { rate: "78% of mid-market P&C insurers piloting claims automation in 2025", leaders: ["State Farm", "Liberty Mutual", "Allstate (PolicyGenius)"], maturityNote: "Leaders moved from OCR to full pattern-matched fraud anomaly detection in 14 months." },
    competitive: [{ competitor: "Lemonade", status: "Claims fully automated under $5K threshold" }, { competitor: "Hippo", status: "Pilot OCR + adjuster co-pilot" }, { competitor: "Progressive", status: "Snapshot telematics-driven claim prefill" }],
    regulatory: [{ regulation: "State Insurance Code (TX/OK/NM)", tailwindOrHeadwind: "headwind", note: "Adjuster sign-off required for claims >$25K; agent can pre-draft but not approve." }, { regulation: "GLBA", tailwindOrHeadwind: "headwind", note: "Member data sharing with NetSuite + Coupa needs Safeguards Rule attestation." }, { regulation: "HIPAA-adjacent medical bills", tailwindOrHeadwind: "headwind", note: "OCR pipeline must redact PHI before warehouse archival." }],
    marketSizing: { tam: "$1.4B P&C claims-automation spend (2026)", sam: "$210M federation insurance footprint", som: "$28M Year-1 capturable" },
  },
  invest: {
    financials: { yr1Savings: 3400000, laborAvoidance: 2100000, errorReduction: 880000, implementationCost: 420000, npv3yr: 9100000, irr: 1.42, paybackMonths: 8 },
    score: { total: 86, financialReturn: 88, strategicAlignment: 92, feasibility: 84, readiness: 80, risk: 78, urgency: 84 },
    sensitivity: [{ scenario: "Base (CSAA reference)", npv: 9100000, payback: 8 }, { scenario: "Pessimistic (-25% OCR accuracy)", npv: 4900000, payback: 13 }, { scenario: "Optimistic (+30% adjuster redeploy)", npv: 12100000, payback: 6 }],
    recommendation: "Approve. CSAA's existing VCA reference de-risks the OCR pipeline; bigger lever is adjuster redeployment to member-facing claim resolution. Phase rollout by claim type (auto first, then property, then medical-adjacent).",
  },
  govern: {
    registryMatch: { found: true, matchedId: "uc_csaa_vca_core", similarity: 0.91 },
    complianceChecklist: [
      { step: "GLBA Safeguards Rule attestation for NetSuite member data sharing", owner: "CSAA Compliance", regulation: "GLBA", status: "pending" },
      { step: "PHI redaction validation on medical-bill OCR pipeline", owner: "Privacy Office", regulation: "HIPAA-adjacent", status: "pending" },
      { step: "State adjuster sign-off workflow (TX/OK/NM)", owner: "Legal", regulation: "State Insurance Code", status: "pending" },
      { step: "Federation AI Registry entry (claims domain)", owner: "AI Programme", regulation: "Federation Policy", status: "pending" },
      { step: "Coupa + Mitratech audit-trail integration", owner: "IT Finance", regulation: "SOX 404", status: "pending" },
      { step: "Workday identity propagation for adjuster Home-Flex access", owner: "HR Systems", regulation: "Internal access policy", status: "pending" },
    ],
    risks: [
      { risk: "OCR misclassifies medical bill amount, paying wrong adjuster", likelihood: "med", impact: "high", mitigation: "Confidence threshold ≥0.95; under-threshold goes to adjuster queue with highlight overlay." },
      { risk: "Fraud anomaly false positive freezes legitimate claim", likelihood: "med", impact: "med", mitigation: "Two-pattern confirmation + 24h auto-release if no manual override." },
      { risk: "PHI leaks via NetSuite warehouse archival", likelihood: "low", impact: "high", mitigation: "Pre-archive PHI redaction with field-level audit log." },
      { risk: "Adjuster workflow disruption causes Home-Flex attrition", likelihood: "med", impact: "med", mitigation: "Champion program; AIP eligibility unchanged during pilot." },
    ],
    guardrails: [
      { name: "OCR confidence threshold", rule: "≥0.95 for auto-classify; below → adjuster queue.", enforcement: "block" },
      { name: "PHI redaction", rule: "Mask diagnosis codes, provider names from logs and archival.", enforcement: "block" },
      { name: "Payout cap", rule: "Agent cannot trigger payout >$25K — adjuster sign-off required.", enforcement: "block" },
      { name: "Fraud anomaly auto-pause", rule: "Two-pattern match triggers 24h hold + adjuster review.", enforcement: "warn" },
    ],
    dataResidency: "US-only — NetSuite, Coupa, Mitratech all in CSAA's us-west-2 tenant.",
    humanInTheLoop: "Mandatory adjuster review for: medical bills, claims >$25K, anomaly-flagged claims, first-party total losses. 8% sample QA across all auto-resolved claims.",
  },
  architecture: {
    businessBlueprint: {
      trigger: "Member submits FNOL via mobile app, web portal, or voice",
      steps: [
        { lane: "Member", step: "Files FNOL with photo + police report + medical receipts" },
        { lane: "CSAA Virtual Receptionist", step: "Authenticate + parse intent + warm-transfer if complex" },
        { lane: "CSAA VCA", step: "OCR + classify each document; route to claim file" },
        { lane: "Fraud Anomaly Detector", step: "Pattern-match against historical claims; flag if ≥2 patterns" },
        { lane: "NetSuite ERP", step: "Auto-create claim record + reserve ledger entries" },
        { lane: "Coupa", step: "Vendor invoices routed for AP approval" },
        { lane: "Mitratech TeamConnect", step: "If legal involvement → matter opened + e-Billing wired" },
        { lane: "Home-Flex Adjuster", step: "Reviews pre-populated dashboard; approves or escalates" },
        { lane: "Member", step: "Receives payout decision + payment via app" },
      ],
      outputs: ["Resolved claim with adjuster sign-off", "Audit trail across NetSuite + Coupa + Mitratech", "Fraud anomaly signal for retraining", "AIP performance data for adjuster"],
    },
    technicalBlueprint: {
      agents: [
        { name: "CSAA Virtual Receptionist", type: "NLU", status: "reuse", rationale: "Live across mobile/web/voice; handles authentication + warm-transfer." },
        { name: "CSAA Virtual Claims Assistant (VCA)", type: "Vision", status: "reuse", rationale: "OCR + classification + NetSuite write-through. Reference implementation." },
        { name: "Fraud Anomaly Detector", type: "ML", status: "reuse", rationale: "Continuous pattern-matching across historical claims." },
        { name: "Adjuster Co-Pilot", type: "Generative", status: "build", rationale: "Drafts adjuster correspondence + summarizes long legal briefs." },
        { name: "Payout Guardrail", type: "Safety", status: "build", rationale: "Enforces $25K cap + state sign-off rules." },
      ],
      tools: [
        { name: "Oracle NetSuite Insurance ERP", type: "Data", status: "reuse" },
        { name: "Coupa Invoice (AP automation)", type: "Data", status: "reuse" },
        { name: "Mitratech TeamConnect", type: "Data", status: "reuse" },
        { name: "Workday Benefits + Payroll", type: "Data", status: "reuse" },
        { name: "PHI Redaction Service", type: "Security", status: "build" },
        { name: "Document storage (S3 + KMS)", type: "Data", status: "reuse" },
      ],
      models: [
        { name: "Claude Sonnet 4.6", provider: "Anthropic", rationale: "Summarizes long legal briefs + drafts adjuster correspondence." },
        { name: "CSAA OCR Document Model", provider: "Internal (CSAA)", rationale: "Tuned on police reports + medical bills + claim forms." },
        { name: "Fraud anomaly ML ensemble", provider: "Internal (CSAA)", rationale: "AUC-ROC 0.92 on historical first-party claims." },
      ],
      dataFlow: "FNOL → VR auth → VCA OCR → Fraud detector → NetSuite reserve → Coupa AP / Mitratech legal → Adjuster review → Payout → Audit + retraining loop",
    },
    gaps: ["Adjuster Co-Pilot drafting layer", "Payout guardrail with state-aware rules engine", "PHI redaction with field-level audit log", "Adjuster AIP performance dashboard refresh"],
  },
  opmodel: {
    people: [
      { role: "Claims Automation Lead", count: 1, skills: ["adjuster ops", "VCA tuning", "NetSuite admin"], type: "redeploy" },
      { role: "Senior Home-Flex Adjusters (champions)", count: 4, skills: ["state regs", "medical adjusters", "exception handling"], type: "redeploy" },
      { role: "ML Engineer (OCR + fraud)", count: 1, skills: ["computer vision", "anomaly detection", "evals"], type: "new-hire" },
      { role: "PHI Privacy Analyst", count: 1, skills: ["HIPAA-adjacent", "field-level redaction"], type: "new-hire" },
      { role: "NetSuite + Coupa Integration Engineer", count: 1, skills: ["ERP integration", "SuiteScript", "Coupa flows"], type: "redeploy" },
    ],
    costs: { llmApi: "$6,200/mo (Anthropic drafting + summarization)", infrastructure: "$8,400/mo (S3 + KMS + ECS)", personnel: "$72,000/mo (8 FTE blended)", monitoring: "$2,800/mo", governance: "$4,400/mo (PHI audits + GLBA refresh)", yr1Total: "$1.12M", steadyState: "$0.98M/yr" },
    metrics: [
      { name: "Auto-classification rate", threshold: "≥ 75% of inbound documents", frequency: "Daily" },
      { name: "OCR confidence (auto-routed)", threshold: "≥ 0.95", frequency: "Real-time" },
      { name: "Claim cycle time (FNOL → payout)", threshold: "≤ 4.5 days (from 9.2)", frequency: "Weekly" },
      { name: "Fraud anomaly precision", threshold: "≥ 0.88", frequency: "Monthly" },
      { name: "Adjuster member-facing hours share", threshold: "≥ 70%", frequency: "Monthly" },
      { name: "Accounting close cycle", threshold: "≤ 6 business days (from 11)", frequency: "Monthly" },
    ],
    support: { escalation: "Tier 1 (VCA auto) → Tier 2 (Home-Flex adjuster, <4h) → Tier 3 (CSAA Claims Law, <1 business day)", humanInLoopSla: "4h for flagged claims; 1h for adjuster co-pilot drafts; immediate for state sign-off requests", incidentResponse: "PagerDuty to CSAA Claims Ops; P1 if PHI exposure suspected, P2 if NetSuite reserve mismatch >$50K" },
    improvement: { feedbackLoop: "Adjuster overrides feed weekly OCR + fraud eval set; quarterly review with CSAA Compliance", retrainingCadence: "OCR retrained quarterly; fraud model retrained monthly", evalSchedule: "Nightly 1,200-document regression covering all claim types" },
  },
  adoption: {
    stakeholders: [
      { role: "CSAA CEO (Sponsor)", type: "sponsor", influence: "high", engagement: "Quarterly board update" },
      { role: "CSAA VP Claims (Champion)", type: "champion", influence: "high", engagement: "Weekly steering" },
      { role: "Home-Flex Adjusters (412 FTE)", type: "user", influence: "high", engagement: "Champion cohort (4) + monthly all-hands + AIP-protected pilot period" },
      { role: "CSAA Compliance Officer", type: "reviewer", influence: "high", engagement: "Pre-launch GLBA + HIPAA sign-off" },
      { role: "Federation AI Registry steward", type: "reviewer", influence: "med", engagement: "Cross-club reuse review" },
      { role: "State Insurance Commissioners (TX/OK/NM)", type: "reviewer", influence: "high", engagement: "Advisory disclosure + sign-off workflow demo" },
      { role: "Coupa + NetSuite + Mitratech vendor SAs", type: "reviewer", influence: "med", engagement: "Integration review + quarterly check-in" },
    ],
    comms: [
      { audience: "All Home-Flex adjusters", message: "What's changing in your day — and what isn't (AIP protected)", channel: "Recorded video + Workday banner", timing: "T-30 days" },
      { audience: "CSAA Claims Law", message: "Mitratech integration + e-Billing flow", channel: "Workshop + standing review", timing: "T-21 days" },
      { audience: "Compliance + Legal", message: "GLBA + HIPAA controls walkthrough", channel: "Working session", timing: "T-14 days" },
      { audience: "Members", message: "Faster claim decisions — same human adjuster", channel: "Email + app banner", timing: "Launch day" },
      { audience: "State commissioners", message: "Advisory: agent-assisted claims with adjuster sign-off", channel: "Formal letter", timing: "T-21 days" },
    ],
    literacy: [
      { audience: "CSAA execs", level: "exec", resources: ["30-min briefing", "Ref-arch deck"], owner: "CSAA VP Claims" },
      { audience: "Home-Flex adjusters", level: "practitioner", resources: ["Half-day workshop", "Co-pilot playbook", "Office hours 2×/wk during pilot"], owner: "Claims Automation Lead" },
      { audience: "ML engineering", level: "technical", resources: ["OCR + fraud architecture deep-dive", "Eval framework + 1,200-doc regression"], owner: "ML Engineer" },
      { audience: "Compliance & Privacy", level: "compliance", resources: ["GLBA Safeguards refresher", "HIPAA-adjacent PHI training", "State sign-off matrix"], owner: "CSAA Compliance" },
    ],
    timeline: [
      { phase: "pre-launch", milestones: ["GLBA + HIPAA sign-off", "Adjuster champion cohort onboarded", "NetSuite + Coupa integration tested", "State advisory letters filed"], owner: "Claims Automation Lead", duration: "45 days" },
      { phase: "pilot", milestones: ["Auto claims only, 15% volume", "Daily OCR/fraud/cycle-time review", "Adjuster feedback loop weekly"], owner: "CSAA VP Claims", duration: "45 days" },
      { phase: "scale", milestones: ["Property claims added (60% volume)", "Medical-adjacent claims with PHI redaction", "Coupa + Mitratech full integration"], owner: "Claims Automation Lead", duration: "90 days" },
      { phase: "optimise", milestones: ["100% claim types live", "Adjuster role evolution to member-facing", "Quarterly federation reuse review"], owner: "AI Programme", duration: "Ongoing" },
    ],
  },
  prd: {
    executiveSummary: "CSAA Claims Document Automation (VCA): productionize the Virtual Claims Assistant + adjuster co-pilot across all claim types. Year-1 net savings $3.4M with 8-month payback. Adjuster role evolves from data entry to member-facing claim resolution; accounting close cycle shrinks from 11 to ≤6 business days.",
    problemStatement: "Home-Flex adjusters spend 40% of paid hours on document data entry. Claims sit 4–6 days awaiting classification. Fraud anomaly detection is reactive — patterns caught weeks after payout. Competitors are already shrinking close-cycle days.",
    objective: "Auto-classify ≥75% of inbound documents; cut FNOL→payout cycle to ≤4.5 days; restore adjuster member-facing time share to ≥70%; reduce accounting close to ≤6 business days.",
    financialJustification: "Year-1 savings $3.4M (labor avoidance $2.1M, fraud + error reduction $880K, accounting cycle compression $400K). NPV (3yr) $9.1M, IRR 142%, payback 8 months.",
    architecture: "FNOL → CSAA Virtual Receptionist → CSAA VCA (OCR + classify) → Fraud Anomaly Detector → NetSuite (reserve + ledger) → Coupa (AP) + Mitratech (legal) → Adjuster Co-Pilot → Adjuster review → payout. Reuses 4 existing federation agents; builds 2.",
    governance: "GLBA Safeguards attestation, HIPAA-adjacent PHI redaction validated, state adjuster sign-off workflow encoded, federation registry entry filed, Coupa + Mitratech audit-trail integration for SOX 404.",
    operatingModel: "8 FTE (6 redeploy, 2 new hire). Steady-state $0.98M/yr. KPIs: auto-classification rate, OCR confidence, claim cycle, fraud precision, adjuster member-facing hours, accounting close.",
    adoption: "45-day pre-launch (GLBA sign-off, champion onboarding, state advisory letters). 45-day pilot at 15% volume (auto claims). 90-day scale to all claim types. Sponsor: CSAA CEO. Champion: VP Claims. AIP-protected pilot to prevent attrition.",
    acceptanceCriteria: ["Auto-classification ≥75%", "OCR confidence ≥0.95 on auto-routed", "Claim cycle ≤4.5 days", "Fraud precision ≥0.88", "Adjuster member-facing share ≥70%", "Zero PHI leak events", "Accounting close ≤6 business days"],
    outOfScope: ["First-party total-loss complete automation (adjuster sign-off mandatory)", "Cross-state subrogation (Phase 2)", "Catastrophic-event surge handling (separate workstream)", "Member-facing chat for claim status (separate use case)"],
    projectPlan: [
      { phase: "Compliance & integration", duration: "6 weeks", milestones: ["GLBA + HIPAA sign-off", "NetSuite + Coupa wired", "Champion cohort training"] },
      { phase: "OCR + fraud build", duration: "8 weeks", milestones: ["Auto claim type live", "Fraud anomaly precision ≥0.85", "Adjuster co-pilot v1"] },
      { phase: "Pilot (15%)", duration: "6 weeks", milestones: ["Daily metric review", "Adjuster weekly feedback", "First PHI redaction audit"] },
      { phase: "Scale + property + medical", duration: "12 weeks", milestones: ["60% → 100% volume ramp", "Mitratech full integration", "Federation reuse memo"] },
    ],
    deploymentSpec: {
      infrastructure: "CSAA us-west-2. ECS Fargate for orchestration, S3 + KMS for document store, NetSuite + Coupa + Mitratech SaaS integrations.",
      integrations: ["NetSuite Insurance ERP", "Coupa Invoice", "Mitratech TeamConnect", "Workday Benefits + Payroll", "Member mobile app FNOL endpoint", "Internal CSAA OCR + fraud models"],
      security: "PHI field-level redaction, KMS encryption at rest, mTLS, Workday identity for adjuster access, Darktrace Antigena monitoring.",
      monitoring: "Datadog (auto-class rate, OCR confidence, cycle time), PagerDuty P1 for PHI exposure or NetSuite reserve mismatch >$50K, nightly 1,200-doc regression.",
      rollback: "Feature flag at FNOL routing — toggle returns 100% to manual adjuster intake within 60s. Document queue preserved for catch-up processing.",
    },
  },
};

/* Threat theme ---------------------------------------------------- */
const THREAT_BUNDLE: PhaseBundle = {
  research: {
    benchmarks: [
      { claim: "AAA Washington runs Darktrace Antigena in fully autonomous mode after a 24-month confidence ramp.", source: "AAA Washington case study", year: 2025, relevance: 0.99 },
      { claim: "Darktrace neutralizes lateral-movement attempts in milliseconds without disrupting business operations.", source: "Darktrace ROI study", year: 2025, relevance: 0.93 },
      { claim: "Mid-market insurance + auto-services orgs face $4.8M average ransomware incident cost.", source: "IBM Cost of Data Breach Report", year: 2024, relevance: 0.88 },
      { claim: "Darktrace/ENDPOINT extends autonomous containment to remote workstations off the VPN.", source: "Darktrace product brief", year: 2025, relevance: 0.91 },
    ],
    peerAdoption: { rate: "62% of federation regional clubs piloting autonomous SOC tooling in 2025", leaders: ["AAA Washington", "CSAA Insurance", "The Auto Club Group"], maturityNote: "Leaders moved from Human-Confirmation to Autonomous mode in 18–24 months — the trust ramp is the rate-limiter, not the technology." },
    competitive: [{ competitor: "Darktrace (incumbent)", status: "AAA Washington reference; federation MSA exists" }, { competitor: "CrowdStrike Falcon", status: "EDR-only; lacks autonomous network containment" }, { competitor: "SentinelOne", status: "Strong EDR, weaker behavioral network analytics" }],
    regulatory: [{ regulation: "PCI-DSS", tailwindOrHeadwind: "tailwind", note: "Continuous monitoring + auto-containment satisfies PCI Req 10/11 controls." }, { regulation: "State data-breach notification (TX/OK/NM)", tailwindOrHeadwind: "tailwind", note: "Faster containment shortens disclosure window and member impact." }, { regulation: "Federation SOC2 commitments", tailwindOrHeadwind: "headwind", note: "Auto-response actions must be auditable + reviewable." }],
    marketSizing: { tam: "$680M federation cybersecurity spend", sam: "$110M autonomous SOC tooling", som: "$14M Year-1 (AAA Texas + 2 sibling clubs)" },
  },
  invest: {
    financials: { yr1Savings: 1800000, laborAvoidance: 720000, errorReduction: 880000, implementationCost: 380000, npv3yr: 5400000, irr: 1.18, paybackMonths: 9 },
    score: { total: 88, financialReturn: 84, strategicAlignment: 96, feasibility: 86, readiness: 82, risk: 94, urgency: 92 },
    sensitivity: [{ scenario: "Base (AAA WA reference)", npv: 5400000, payback: 9 }, { scenario: "Pessimistic (single major incident occurs)", npv: 8200000, payback: 5 }, { scenario: "Multi-club co-fund (-25% cost)", npv: 6100000, payback: 7 }],
    recommendation: "Approve. Double-sided risk — containment of active breach AND regulatory + member-trust exposure. AAA Washington's two-year clean run de-risks the autonomous trajectory. Co-fund with The Auto Club Group + AAA Washington for federation buying power.",
  },
  govern: {
    registryMatch: { found: true, matchedId: "uc_aaa_wa_antigena", similarity: 0.94 },
    complianceChecklist: [
      { step: "SOC2 Type II auto-response action auditability", owner: "CISO Office", regulation: "Federation SOC2", status: "pending" },
      { step: "PCI-DSS continuous monitoring control mapping", owner: "CSAA Compliance", regulation: "PCI-DSS Req 10/11", status: "pending" },
      { step: "State data-breach notification playbook refresh", owner: "Legal", regulation: "TX BC §521.053 + state equivalents", status: "pending" },
      { step: "Federation Incident Response runbook update", owner: "AI Programme", regulation: "Federation IR Policy", status: "pending" },
      { step: "Darktrace MSA + DPA review for AAA Texas tenant", owner: "Legal + Procurement", regulation: "Vendor risk", status: "pending" },
      { step: "Darktrace/ENDPOINT deployment for remote workforce", owner: "IT Endpoint", regulation: "BYOD policy", status: "pending" },
    ],
    risks: [
      { risk: "False-positive auto-containment disrupts legitimate business operation", likelihood: "med", impact: "med", mitigation: "Phased trust ramp: Human Confirmation → Autonomous over 18 months. Override audit log + same-day SOC review." },
      { risk: "Adversary tunes attack against learned baseline", likelihood: "low", impact: "high", mitigation: "Multi-layer detection (network + endpoint + SaaS); supplement with manual threat hunting quarterly." },
      { risk: "Remote endpoint outside VPN gets compromised", likelihood: "med", impact: "high", mitigation: "Darktrace/ENDPOINT covers off-VPN devices; automated isolation on anomaly." },
      { risk: "Vendor lock-in to Darktrace", likelihood: "high", impact: "med", mitigation: "Federation MSA already in place; phased value reviews; export of learned baseline available." },
    ],
    guardrails: [
      { name: "Override audit log", rule: "Every auto-containment action logged + reviewed within 24h.", enforcement: "log" },
      { name: "Business-hours containment cap", rule: "During first 6 months, auto-actions disabled 9am–5pm CT unless severity ≥4.", enforcement: "warn" },
      { name: "Privileged account isolation rule", rule: "Auto-disable any privileged account on anomalous geo-login.", enforcement: "block" },
      { name: "Data exfiltration block", rule: "Block anomalous email forwarding rules + unauthorized cloud uploads.", enforcement: "block" },
    ],
    dataResidency: "Darktrace SaaS in US region; baseline metadata stays in AAA Texas tenant.",
    humanInTheLoop: "First 6 months: Human Confirmation mode for any containment action affecting production workload. Move to autonomous in three gated steps after AAA Washington playbook.",
  },
  architecture: {
    businessBlueprint: {
      trigger: "Behavioral anomaly observed across network, SaaS, or endpoint",
      steps: [
        { lane: "Darktrace Self-Learning AI", step: "Baseline every user/device/SaaS; observe anomaly" },
        { lane: "Darktrace Antigena", step: "Score anomaly severity + recommend containment" },
        { lane: "Human Confirmation (Phase 1)", step: "SOC analyst approves containment action" },
        { lane: "Antigena (Phase 2)", step: "Auto-isolate device / block exfiltration / disable account in <1s" },
        { lane: "Federation SOC", step: "Receive alert + audit log; cross-club correlation if pattern repeats" },
        { lane: "AI Programme", step: "Weekly action review; tune severity thresholds" },
        { lane: "Member / Employee", step: "Receive re-authentication challenge or device-block notification" },
      ],
      outputs: ["Contained incident with audit trail", "Federation cross-club correlation signal", "SOC2 audit evidence", "Retraining data for Self-Learning AI"],
    },
    technicalBlueprint: {
      agents: [
        { name: "Darktrace Self-Learning AI", type: "ML", status: "reuse", rationale: "Federation reference at AAA Washington. Builds per-tenant behavioral baseline." },
        { name: "Darktrace Antigena (network)", type: "Safety", status: "reuse", rationale: "Sub-second auto-containment on network anomalies." },
        { name: "Darktrace/ENDPOINT", type: "Safety", status: "build", rationale: "Extends autonomous containment to off-VPN remote workstations." },
        { name: "Cross-Club Correlation Agent", type: "Orchestration", status: "build", rationale: "Federation-level pattern matching when same TTP hits multiple clubs." },
        { name: "Incident Co-Pilot", type: "Generative", status: "build", rationale: "Drafts SOC2 audit narrative + state breach notification template." },
      ],
      tools: [
        { name: "Darktrace SaaS tenant", type: "Security", status: "reuse" },
        { name: "Microsoft 365 integration", type: "Connector", status: "reuse" },
        { name: "NetSuite + Coupa + Mitratech telemetry", type: "Connector", status: "reuse" },
        { name: "AWS Connect call-center telemetry", type: "Connector", status: "build" },
        { name: "Federation cross-club SIEM forwarder", type: "Security", status: "build" },
        { name: "PagerDuty federation incident bridge", type: "Comms", status: "reuse" },
      ],
      models: [
        { name: "Darktrace Self-Learning AI", provider: "Darktrace", rationale: "Per-tenant baseline; no signature dependency." },
        { name: "Claude Sonnet 4.6", provider: "Anthropic", rationale: "Incident co-pilot drafting SOC2 + state breach narratives." },
        { name: "Custom severity scorer", provider: "Internal", rationale: "Federation-tuned weighting for AAA-specific assets." },
      ],
      dataFlow: "Behavior → baseline → anomaly score → containment recommendation → human confirmation (phase 1) or auto-action (phase 2) → audit log + cross-club correlation + retraining",
    },
    gaps: ["Darktrace/ENDPOINT remote workstation deployment", "Cross-club correlation agent + federation SIEM forwarder", "Incident Co-Pilot for SOC2 narrative + state breach drafting", "AWS Connect call-center telemetry integration"],
  },
  opmodel: {
    people: [
      { role: "CISO Programme Lead", count: 1, skills: ["SOC ops", "federation coordination", "vendor mgmt"], type: "redeploy" },
      { role: "SOC Analysts (Tier 2)", count: 3, skills: ["Darktrace tuning", "incident response", "threat hunting"], type: "redeploy" },
      { role: "Endpoint Security Engineer", count: 1, skills: ["Darktrace/ENDPOINT", "BYOD policy"], type: "new-hire" },
      { role: "Federation Cross-Club Liaison", count: 1, skills: ["multi-tenant correlation", "MSA negotiation"], type: "redeploy" },
      { role: "Compliance Analyst", count: 1, skills: ["SOC2", "PCI-DSS", "state breach notification"], type: "redeploy" },
    ],
    costs: { llmApi: "$2,400/mo (Anthropic incident co-pilot)", infrastructure: "$22,000/mo (Darktrace SaaS + cross-club SIEM)", personnel: "$78,000/mo (7 FTE blended)", monitoring: "Included in Darktrace tenant", governance: "$3,800/mo (SOC2 + audits)", yr1Total: "$1.28M", steadyState: "$1.11M/yr" },
    metrics: [
      { name: "Mean time to contain (MTTC)", threshold: "≤ 60 seconds (autonomous mode)", frequency: "Per-incident" },
      { name: "False-positive containment rate", threshold: "< 0.5%", frequency: "Weekly" },
      { name: "After-hours incident coverage", threshold: "100% (vs business-hours only baseline)", frequency: "Daily" },
      { name: "Cross-club correlation alerts/quarter", threshold: "Track + investigate ≥80%", frequency: "Quarterly" },
      { name: "PCI Req 10/11 audit findings", threshold: "Zero", frequency: "Annual" },
      { name: "Remote endpoint coverage", threshold: "≥ 95% of off-VPN devices", frequency: "Monthly" },
    ],
    support: { escalation: "Tier 1 (Darktrace auto) → Tier 2 (SOC analyst, <15min) → Tier 3 (CISO, P1) → Federation incident bridge if ≥3 clubs affected", humanInLoopSla: "Phase 1: 100% containment actions human-confirmed; Phase 2: human review within 24h of auto-action", incidentResponse: "PagerDuty + federation Slack bridge; P1 (active exfiltration) <5min; P2 <30min" },
    improvement: { feedbackLoop: "SOC analyst false-positive markers feed weekly severity-scoring tune; quarterly federation cross-club pattern review", retrainingCadence: "Self-Learning AI runs continuously; severity scorer retrained quarterly", evalSchedule: "Monthly red-team simulation; quarterly external penetration test" },
  },
  adoption: {
    stakeholders: [
      { role: "Auto Club Enterprises CISO (Sponsor)", type: "sponsor", influence: "high", engagement: "Monthly federation IR review" },
      { role: "AAA Texas CTO (Champion)", type: "champion", influence: "high", engagement: "Weekly threat brief" },
      { role: "Round Rock IT + remote staff", type: "user", influence: "med", engagement: "Endpoint deployment + acceptable-use refresher" },
      { role: "AAR vendor IT contacts", type: "user", influence: "low", engagement: "Quarterly vendor security review" },
      { role: "AAA Washington CISO (peer mentor)", type: "champion", influence: "high", engagement: "Bi-weekly playbook handoff" },
      { role: "State commissioners + breach counsel", type: "reviewer", influence: "high", engagement: "Pre-launch IR playbook walkthrough" },
      { role: "Darktrace Customer Success", type: "reviewer", influence: "med", engagement: "Weekly value review during phase ramp" },
    ],
    comms: [
      { audience: "All AAA Texas staff", message: "What's changing in security monitoring (and what isn't)", channel: "All-hands + Workday banner", timing: "T-30 days" },
      { audience: "Remote workforce", message: "Endpoint agent install + privacy implications", channel: "Email + helpdesk session", timing: "T-21 days" },
      { audience: "AAR partner IT", message: "Vendor security posture expectations", channel: "Partner email + quarterly review", timing: "T-14 days" },
      { audience: "Federation board", message: "Risk-reduction + cost-avoidance narrative", channel: "Board memo", timing: "T-7 days" },
      { audience: "State commissioners", message: "Faster containment shortens disclosure window", channel: "Formal letter", timing: "T-30 days" },
    ],
    literacy: [
      { audience: "Federation board / ACE execs", level: "exec", resources: ["Risk reduction briefing", "AAA Washington case study"], owner: "ACE CISO" },
      { audience: "SOC analysts", level: "technical", resources: ["Darktrace certification", "Federation playbook deep-dive"], owner: "CISO Programme Lead" },
      { audience: "Remote workforce", level: "practitioner", resources: ["Endpoint install guide", "Privacy FAQ", "Helpdesk hotline"], owner: "Endpoint Engineer" },
      { audience: "Compliance & Legal", level: "compliance", resources: ["SOC2 control mapping", "State breach notification matrix", "PCI Req 10/11 evidence"], owner: "Compliance Analyst" },
    ],
    timeline: [
      { phase: "pre-launch", milestones: ["Darktrace MSA review", "AAA WA playbook handoff", "Endpoint pilot 50 devices", "State IR briefings"], owner: "CISO Programme Lead", duration: "30 days" },
      { phase: "pilot", milestones: ["Human Confirmation mode network-wide", "First red-team simulation", "Endpoint rollout 100%"], owner: "AAA Texas CTO", duration: "90 days" },
      { phase: "scale", milestones: ["Severity-graded autonomous actions enabled", "Cross-club correlation live", "Quarterly federation review cadence established"], owner: "CISO Programme Lead", duration: "180 days" },
      { phase: "optimise", milestones: ["Full autonomous mode in production", "AAA Texas becomes federation peer-mentor", "Continuous severity tuning"], owner: "AI Programme", duration: "Ongoing" },
    ],
  },
  prd: {
    executiveSummary: "Autonomous Threat Defense (Darktrace Antigena): roll out across AAA Texas in the same Human-Confirmation → Autonomous ramp pattern AAA Washington took. Extend Darktrace/ENDPOINT to remote workers. Year-1 net savings $1.8M (SOC efficiency + loss avoidance); NPV $5.4M with 9-month payback. Co-fund with The Auto Club Group + AAA Washington.",
    problemStatement: "Round Rock and the broader federation rely on a shared outsourced SOC with no AAA-specific network knowledge. PII, member telemetry, and PCI data sit in hybrid cloud; every regional club is a high-value target. Business-hours-only monitoring leaves an 18-hour daily gap.",
    objective: "24/7 active defense with mean time to contain ≤60s (autonomous mode). 100% after-hours coverage. False-positive rate <0.5%. PCI Req 10/11 + state breach notification readiness.",
    financialJustification: "Year-1 savings $1.8M (SOC efficiency $720K, loss avoidance $880K, federation co-fund efficiency $200K). NPV (3yr) $5.4M, IRR 118%, payback 9 months. Single-incident scenario pulls payback to 5 months.",
    architecture: "Darktrace Self-Learning AI baselines every user/device/SaaS → anomaly detection → Antigena auto-containment (after trust ramp) → Cross-Club Correlation Agent → Incident Co-Pilot for SOC2 + state notification drafting. Reuses 2 federation agents; builds 3 (Cross-Club, Endpoint, Incident Co-Pilot).",
    governance: "SOC2 Type II auto-action auditability, PCI-DSS Req 10/11 control mapping, state breach notification playbook refresh, federation IR runbook update, Darktrace MSA + DPA review.",
    operatingModel: "7 FTE (6 redeploy, 1 new hire). Steady-state $1.11M/yr. KPIs: MTTC, false-positive rate, after-hours coverage, cross-club correlation, PCI audit findings, remote endpoint coverage.",
    adoption: "30-day pre-launch (MSA, playbook handoff, endpoint pilot, state briefings). 90-day pilot in Human Confirmation mode. 180-day scale to severity-graded autonomy. Sponsor: ACE CISO. Champion: AAA Texas CTO. Peer-mentored by AAA Washington CISO.",
    acceptanceCriteria: ["MTTC ≤60s in autonomous mode", "False-positive rate <0.5%", "100% after-hours coverage", "Zero PCI Req 10/11 audit findings", "Remote endpoint coverage ≥95%", "Cross-club correlation system live", "AAA Washington playbook fully transferred"],
    outOfScope: ["Replacing CrowdStrike/SentinelOne endpoint EDR (complementary)", "Federation-wide CISO consolidation (governance not technology)", "Threat intel commercial feed subscription (separate procurement)", "Physical security camera + access control (separate workstream)"],
    projectPlan: [
      { phase: "MSA + playbook handoff", duration: "4 weeks", milestones: ["Darktrace MSA reviewed", "AAA WA playbook ingested", "Endpoint pilot 50 devices"] },
      { phase: "Human Confirmation pilot", duration: "12 weeks", milestones: ["Network-wide deployment", "First red-team", "Endpoint rollout 100%"] },
      { phase: "Severity-graded autonomy", duration: "16 weeks", milestones: ["Auto-actions for severity ≥4", "Cross-club correlation live", "Quarterly federation review"] },
      { phase: "Full autonomous + mentorship", duration: "Ongoing", milestones: ["Full autonomous mode", "AAA Texas becomes peer-mentor", "Continuous tuning"] },
    ],
    deploymentSpec: {
      infrastructure: "Darktrace SaaS tenant (US region) + on-premise + remote endpoint agents. Cross-club SIEM forwarder on AWS us-east-2.",
      integrations: ["Microsoft 365", "Workday identity", "NetSuite + Coupa + Mitratech telemetry", "AWS Connect call-center logs", "Federation Slack incident bridge", "PagerDuty"],
      security: "Darktrace MSA + DPA, federation SOC2 controls, baseline metadata stays in AAA Texas tenant, no exfiltration of PII to vendor.",
      monitoring: "Darktrace tenant + federation SOC dashboards, PagerDuty P1/P2, monthly red-team simulation, quarterly external pen test.",
      rollback: "Containment actions reversible — every auto-block has a 24h audit window before becoming permanent. Severity threshold can be raised in real-time via SOC console.",
    },
  },
};

const THEME_BUNDLES: Record<AAATheme, PhaseBundle> = {
  ers: ERS_BUNDLE,
  claims: CLAIMS_BUNDLE,
  threat: THREAT_BUNDLE,
};

/* ─── Public dispatch helpers ───────────────────────────────────── */

const DEFAULT_USE_CASE_ID = "uc_aaa_ers_triage_v1";

export function getDiscoverMock(useCaseId: string | null | undefined): DiscoverMock {
  const id = useCaseId ?? DEFAULT_USE_CASE_ID;
  return DISCOVER_BY_ID[id] ?? DISCOVER_BY_ID[DEFAULT_USE_CASE_ID];
}

export function getPhaseMock(useCaseId: string | null | undefined, agent: AgentName): unknown {
  if (agent === "discover") return getDiscoverMock(useCaseId);
  const id = useCaseId ?? DEFAULT_USE_CASE_ID;
  const theme = USE_CASE_THEME[id] ?? "ers";
  const bundle = THEME_BUNDLES[theme];
  return bundle[agent as keyof PhaseBundle];
}

export function getDefaultProblem(useCaseId: string | null | undefined): string {
  const uc = getUseCase(useCaseId) ?? AAA_CATALOG[0];
  return uc.defaultProblem;
}
