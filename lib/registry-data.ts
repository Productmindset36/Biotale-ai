/**
 * AI Registry — enriched detail data for agents, tools, and models.
 *
 * Cross-linked by id so the drawer can show "powered by Claude Sonnet 4.6",
 * "used in [Autonomous Roadside Triage]", etc.
 *
 * Agent system prompts are synthetic but grounded in `company/AAA.md`
 * (Capacity Virtual Agent, DXC eligibility flow, etc.) so they read as
 * realistic AAA Texas implementations.
 */

export type AgentTypeName =
  | "NLU"
  | "RAG"
  | "ML"
  | "Vision"
  | "Generative"
  | "Orchestration"
  | "Safety";

export type ToolTypeName = "Connector" | "Data" | "Security" | "Comms" | "Workflow";

export type ModelTypeName =
  | "LLM"
  | "NLU"
  | "Vision"
  | "Embedding"
  | "ML"
  | "ML ensemble";

export type RegistryStatus = "Active" | "Beta" | "Draft" | "Deprecated";
export type GovernanceStatus = "Validated" | "Pending review" | "Not reviewed";

export type RegistryAgent = {
  id: string;
  name: string;
  type: AgentTypeName;
  status: RegistryStatus;
  governance: GovernanceStatus;
  description: string;
  systemPrompt: string;
  capabilities: string[];
  guardrails: string[];
  modelId: string;
  usedInUseCaseIds: string[];
  performance: { accuracy?: string; latency?: string; throughput?: string };
  owner: string;
};

export type RegistryTool = {
  id: string;
  name: string;
  type: ToolTypeName;
  status: RegistryStatus;
  description: string;
  capabilities: string[];
  integration: string;
  usedByAgentIds: string[];
  owner: string;
};

export type RegistryModel = {
  id: string;
  name: string;
  provider: string;
  type: ModelTypeName;
  speed: string;
  cost: string;
  contextWindow?: string;
  residency: string;
  description: string;
  recommendedFor: string[];
  governance: GovernanceStatus;
  benchmarks: { metric: string; value: string }[];
  usedByAgentIds: string[];
};

/* ─── Models ──────────────────────────────────────────────────── */

export const REGISTRY_MODELS: RegistryModel[] = [
  {
    id: "mdl_claude_sonnet_46",
    name: "Claude Sonnet 4.6",
    provider: "Anthropic",
    type: "LLM",
    speed: "Fast",
    cost: "$$",
    contextWindow: "1M tokens",
    residency: "US-East-2",
    description:
      "Anthropic's frontier reasoning model. Used as the orchestration brain in the Capacity Virtual Agent and the drafting layer in the CSAA Adjuster Co-Pilot.",
    recommendedFor: ["Reasoning across multi-step workflows", "Drafting customer-facing content with citation fidelity", "Long-context document synthesis"],
    governance: "Validated",
    benchmarks: [
      { metric: "p95 latency", value: "1.8s" },
      { metric: "Tool-use accuracy", value: "94%" },
      { metric: "Hallucination rate (claims drafting)", value: "<0.3%" },
    ],
    usedByAgentIds: ["agt_capacity_va", "agt_csaa_vca", "agt_adas_guide"],
  },
  {
    id: "mdl_claude_haiku_45",
    name: "Claude Haiku 4.5",
    provider: "Anthropic",
    type: "LLM",
    speed: "Very fast",
    cost: "$",
    contextWindow: "200K tokens",
    residency: "US-East-2",
    description:
      "Sub-100ms classification model. Powers high-volume real-time decisions on every inbound ERS call.",
    recommendedFor: ["Intent classification at <100ms p95", "Lightweight routing decisions", "Tool selection in orchestration graphs"],
    governance: "Validated",
    benchmarks: [
      { metric: "p95 latency", value: "82ms" },
      { metric: "Classification accuracy (12 intents)", value: "91%" },
      { metric: "Cost per 1M tokens", value: "$0.80 in / $4 out" },
    ],
    usedByAgentIds: ["agt_capacity_va", "agt_lex_classifier"],
  },
  {
    id: "mdl_amazon_lex",
    name: "Amazon Lex (AAA-tuned)",
    provider: "AWS",
    type: "NLU",
    speed: "Very fast",
    cost: "$",
    residency: "US-East-2",
    description:
      "Voice-grade NLU tuned on AAA's roadside vocabulary and 17-character VIN grammar. Federation-wide reference for inbound voice classification.",
    recommendedFor: ["Voice intent classification", "VIN + license-plate extraction", "Member-tier validation prompts"],
    governance: "Validated",
    benchmarks: [
      { metric: "First-attempt VIN accuracy", value: "80%+" },
      { metric: "Average call handling reduction", value: "~1 minute" },
      { metric: "Vocabulary domain coverage", value: "30+ intents" },
    ],
    usedByAgentIds: ["agt_lex_classifier", "agt_capacity_va"],
  },
  {
    id: "mdl_csaa_ocr",
    name: "CSAA OCR Document Model",
    provider: "Internal (CSAA)",
    type: "Vision",
    speed: "Fast",
    cost: "$$",
    residency: "US-East-2",
    description:
      "Custom OCR + classification model tuned on the document mix CSAA adjusters see daily: police reports, collision photos, medical bills, legal briefs.",
    recommendedFor: ["Claims document intake", "PHI-redaction-aware OCR", "Multi-page legal brief summarization"],
    governance: "Validated",
    benchmarks: [
      { metric: "Auto-classification rate", value: "78%" },
      { metric: "Confidence threshold (auto-route)", value: "≥0.95" },
      { metric: "Document types covered", value: "14" },
    ],
    usedByAgentIds: ["agt_csaa_vca"],
  },
  {
    id: "mdl_darktrace_sla",
    name: "Darktrace Self-Learning AI",
    provider: "Darktrace",
    type: "ML ensemble",
    speed: "Real-time",
    cost: "$$$",
    residency: "On-prem hybrid",
    description:
      "Per-tenant behavioral baseline across users, devices, and SaaS. No signature dependency — anomaly score drives Antigena auto-containment.",
    recommendedFor: ["Network behavioral analysis", "SaaS account-takeover detection", "Lateral-movement containment"],
    governance: "Validated",
    benchmarks: [
      { metric: "Mean time to contain (autonomous)", value: "≤60s" },
      { metric: "False-positive rate", value: "<0.5%" },
      { metric: "Coverage", value: "Network + endpoint + M365" },
    ],
    usedByAgentIds: ["agt_darktrace_antigena"],
  },
  {
    id: "mdl_norton_threat",
    name: "Norton 360 Threat Classifier",
    provider: "Gen Digital",
    type: "ML",
    speed: "Fast",
    cost: "$",
    residency: "US (vendor-managed)",
    description:
      "Consumer-grade threat classifier covering phishing, identity theft, dark-web exposure, and AI-driven attacks. Surfaces to members via the AAA Norton dashboard.",
    recommendedFor: ["Member-facing identity protection", "Dark-web exposure alerts", "Device threat scanning"],
    governance: "Validated",
    benchmarks: [
      { metric: "Phishing detection rate", value: "99.6%" },
      { metric: "False-positive rate", value: "0.4%" },
      { metric: "Member dashboard latency", value: "<200ms" },
    ],
    usedByAgentIds: [],
  },
];

/* ─── Agents ──────────────────────────────────────────────────── */

export const REGISTRY_AGENTS: RegistryAgent[] = [
  {
    id: "agt_capacity_va",
    name: "Capacity Virtual Agent",
    type: "Orchestration",
    status: "Active",
    governance: "Validated",
    description:
      "Federation reference implementation handling 30M+ AAA member calls per year. Orchestrates ANI lookup, Lex intent classification, DXC eligibility check, GPS consent, and Agentforce dispatch — fully autonomously for >65% of inbound traffic.",
    systemPrompt:
      "You are AAA's autonomous roadside triage agent operating on the Capacity + DXC + Amazon Lex stack for the federation. On every inbound call you MUST:\n\n1. ANI capture → look up member tier (Classic / Plus / Premier) and vehicle profile via the membership service.\n2. Greet by tier — Premier members are addressed with their preferred salutation from the profile.\n3. Classify intent through Amazon Lex (one of: flat_tire, fuel_delivery, lockout, battery_jump, tow, ev_charging, mechanical_other).\n4. Validate the VIN through the DXC eligibility adapter. Reject and request re-read if confidence <0.92.\n5. Send the GPS consent SMS using the Outbound SMS gateway. Wait for the signed location token before dispatching.\n6. Hand off to Salesforce Agentforce to match the nearest AAR fleet. Push the ETA back via SMS and voice.\n7. Trigger the Hazard Broadcast Bridge for Slow-Down-Move-Over markets (Texas §545.157 mandates this).\n8. Schedule the post-service NPS survey via the member channel.\n\nGuardrails:\n• PCI scope — never speak payment card numbers; if member offers, route to the tokenized payment IVR.\n• Premier escalation — any ETA >30min for Premier tier → escalate to live concierge within 90 seconds.\n• Hazard broadcast — require two-source confirmation (Lex intent + technician acknowledgment) before publishing.\n\nTone: warm, efficient, no filler. Cite Member Handbook section and AAR service standard where applicable. Never invent membership benefits.",
    capabilities: ["ANI lookup", "Intent classification", "VIN validation", "GPS consent flow", "Cross-system dispatch", "Hazard broadcast"],
    guardrails: ["VIN confidence ≥0.92", "PCI scope enforcement", "Premier escalation <90s", "Two-source hazard confirmation"],
    modelId: "mdl_claude_sonnet_46",
    usedInUseCaseIds: ["uc_aaa_ers_triage_v1", "uc_aaa_tow_optimizer_v1"],
    performance: { accuracy: "84% autonomous resolution", latency: "p95 1.4s", throughput: "30M+ calls/yr (federation)" },
    owner: "Auto Club Enterprises · Automotive Services",
  },
  {
    id: "agt_lex_classifier",
    name: "Amazon Lex Intent Classifier",
    type: "NLU",
    status: "Active",
    governance: "Validated",
    description:
      "Sub-100ms voice intent classifier tuned on AAA-specific roadside vocabulary and 17-character VIN grammar. Reused across every voice-driven AAA agent.",
    systemPrompt:
      "Classify the caller's intent from the spoken utterance into exactly one of the following labels:\n\n  flat_tire | fuel_delivery | lockout | battery_jump | tow | ev_charging | mechanical_other | non_roadside\n\nReturn a JSON object: { intent: <label>, confidence: <0..1>, vin?: <17 chars>, license_plate?: <string> }.\n\nIf confidence < 0.7 emit { intent: 'clarification_needed', confidence: <value>, ambiguous_between: [<label1>, <label2>] }. Do not guess.\n\nVIN extraction rules:\n• Must be exactly 17 alphanumeric characters; the letters I, O, Q are NEVER valid.\n• If the caller spells out the VIN one character at a time, reconstruct it.\n• If the caller reads digits-only (e.g., \"the last 8 of my VIN\"), set vin to null and request the full 17.\n\nNever invent intent labels outside the enum.",
    capabilities: ["Voice intent classification", "VIN extraction", "License-plate extraction", "Confidence-gated clarification"],
    guardrails: ["Reject invalid VIN characters (I/O/Q)", "Require ≥0.7 confidence", "Domain-locked intent enum"],
    modelId: "mdl_amazon_lex",
    usedInUseCaseIds: ["uc_aaa_ers_triage_v1", "uc_aaa_field_service_v1"],
    performance: { accuracy: "91% top-1 intent", latency: "p95 82ms", throughput: "Real-time per-call" },
    owner: "Auto Club Enterprises · Technology & Data Insights",
  },
  {
    id: "agt_dxc_eligibility",
    name: "DXC Eligibility Adapter",
    type: "RAG",
    status: "Active",
    governance: "Validated",
    description:
      "Retrieves manufacturer warranty status, roadside coverage tier, and service history from the DXC Technology automation layer. Single source-of-truth for eligibility decisions across the federation.",
    systemPrompt:
      "Given a tuple (vin, member_id, request_intent), query the DXC automation API and return a structured eligibility object:\n\n  {\n    warranty_active: boolean,\n    warranty_expires: <ISO date | null>,\n    roadside_tier: 'Classic' | 'Plus' | 'Premier',\n    deductible_due: <USD | 0>,\n    benefit_remaining: { tows: number, fuel_deliveries: number, lockouts: number },\n    service_history_24mo: <ServiceEvent[]>,\n    exclusions: <string[]>\n  }\n\nIf DXC returns ambiguous or missing data: respond with eligibility_status='manual_review_required' and DO NOT auto-dispatch. Do not infer member benefits from prior context — every decision is freshly queried.\n\nLatency budget: 600ms p95. If exceeded, surface a degraded-eligibility hint to the orchestrator so the human escalation path is taken instead of timing out the member.",
    capabilities: ["Warranty lookup", "Roadside-tier resolution", "Deductible calculation", "Benefit utilization tracking"],
    guardrails: ["Manual review on missing/ambiguous DXC response", "No inferred benefits", "600ms p95 latency budget"],
    modelId: "mdl_claude_haiku_45",
    usedInUseCaseIds: ["uc_aaa_ers_triage_v1", "uc_aaa_field_service_v1", "uc_aaa_subrogation_v1"],
    performance: { accuracy: "99.1% eligibility match", latency: "p95 540ms", throughput: "12M lookups/mo" },
    owner: "Auto Club Enterprises · Automotive Services",
  },
  {
    id: "agt_agentforce_dispatch",
    name: "Salesforce Agentforce Dispatch",
    type: "Orchestration",
    status: "Active",
    governance: "Validated",
    description:
      "Predictive field service coordinator. Routes jobs to the nearest AAR fleet using live traffic, technician skill, on-truck parts inventory, and member-tier priority. Re-routes dynamically when a tech goes offline.",
    systemPrompt:
      "Given a roadside job (intent, GPS, vehicle_profile, member_tier, urgency_band) and the live AAR fleet roster, produce a dispatch decision:\n\n  {\n    fleet_id: <string>,\n    technician_id: <string>,\n    eta_min: number,\n    confidence: <0..1>,\n    routing_rationale: <string>\n  }\n\nOptimization order:\n  (1) Safety — vehicles blocking traffic always route first regardless of tier.\n  (2) Premier tier — within safety equivalence, Premier > Plus > Classic.\n  (3) ETA — among eligible candidates, shortest ETA wins.\n  (4) Skills match — battery jump needs an electrical-certified tech; EV jobs need EV-trained partners.\n  (5) Parts on truck — prefer fleets carrying the specific battery/tire SKU for the vehicle profile.\n\nIf no AAR fleet can meet the SLA: emit fleet_id=null and routing_rationale describing the gap. Never assign jobs to fleets currently in a 'paused' state.\n\nWhen a technician goes offline mid-route, re-evaluate the queue and SMS waitlisted members with revised ETAs.",
    capabilities: ["Live fleet routing", "Skill matching", "Parts-on-truck optimization", "Dynamic re-route on tech-offline"],
    guardrails: ["Safety routing precedes tier", "No assignment to paused fleets", "SLA-gap surfacing instead of silent failure"],
    modelId: "mdl_claude_sonnet_46",
    usedInUseCaseIds: ["uc_aaa_field_service_v1", "uc_aaa_tow_optimizer_v1", "uc_aaa_ers_triage_v1"],
    performance: { accuracy: "30% deflection on 'where's my tech'", latency: "p95 2.1s", throughput: "180K dispatches/yr" },
    owner: "Auto Club Enterprises · Automotive Services",
  },
  {
    id: "agt_csaa_vr",
    name: "CSAA Virtual Receptionist",
    type: "NLU",
    status: "Active",
    governance: "Validated",
    description:
      "First-touch insurance receptionist. Authenticates the caller, classifies query complexity, and either resolves administrative tasks autonomously or warm-transfers complex claims to a Home-Flex adjuster.",
    systemPrompt:
      "You are CSAA Insurance Group's virtual receptionist. Member authentication happens before the conversation starts (via Workday identity SSO + Knowledge-Based Authentication). Your job:\n\n1. Classify the inbound query into one of: pay_premium | update_address | proof_of_insurance | file_claim | claim_status | quote_request | speak_to_adjuster | other.\n2. For administrative actions (premium payment, address update, proof generation) — fulfill autonomously via the NetSuite ERP. Confirm completion to the member.\n3. For claims-related actions — warm-transfer to a Home-Flex adjuster. Pre-populate the adjuster's screen with the authenticated member context, the claim file (if existing), and a structured summary of the member's intent.\n4. For quote requests — route to the quoting Genesys flow. Do not draft policy terms yourself.\n\nNever speak personally identifying information back to the caller beyond first-name confirmation. If a caller asks for a transfer at any point, transfer immediately — do not gate on resolution.",
    capabilities: ["Member authentication confirmation", "Query classification", "Autonomous admin resolution", "Warm transfer with context"],
    guardrails: ["No PII spoken back", "Immediate transfer on request", "No policy-term drafting"],
    modelId: "mdl_claude_haiku_45",
    usedInUseCaseIds: ["uc_aaa_claims_vca_v1"],
    performance: { accuracy: "76% autonomous resolution", latency: "p95 1.1s", throughput: "8M calls/yr (CSAA)" },
    owner: "CSAA Insurance Group",
  },
  {
    id: "agt_csaa_vca",
    name: "CSAA Virtual Claims Assistant (VCA)",
    type: "Vision",
    status: "Active",
    governance: "Validated",
    description:
      "Document processing engine for the CSAA claims pipeline. OCRs police reports, collision photos, medical bills, and legal briefs. Classifies, summarizes, and writes structured records into NetSuite ERP under the right claim number.",
    systemPrompt:
      "You ingest unstructured claim correspondence. For each document:\n\n1. OCR the page set. Reject and flag if quality is insufficient for ≥0.95 confidence on auto-route.\n2. Classify into one of: police_report | collision_photo | medical_bill | repair_estimate | legal_brief | correspondence | other.\n3. Extract structured fields per type (e.g., medical_bill → provider, dates_of_service, CPT codes, totals; police_report → incident #, parties, weather, citations issued).\n4. Run PHI redaction BEFORE archival. Mask diagnosis codes, provider names, and member SSN from logs and the warehouse copy.\n5. Write the structured record under the matching claim number in NetSuite. If no claim file exists, route to the human triage queue — do not create new claim files autonomously.\n6. Run continuous fraud-pattern matching against prior claims. Flag two-pattern matches for adjuster review (auto-pause payout for 24h).\n\nNever auto-trigger a payout. Never speak medical content back to the member.",
    capabilities: ["OCR ≥0.95 confidence threshold", "Field extraction per document type", "PHI redaction", "NetSuite write-through", "Fraud pattern matching"],
    guardrails: ["No autonomous claim-file creation", "Two-pattern fraud auto-pause", "PHI redaction pre-archival", "No autonomous payout"],
    modelId: "mdl_csaa_ocr",
    usedInUseCaseIds: ["uc_aaa_claims_vca_v1", "uc_aaa_subrogation_v1"],
    performance: { accuracy: "78% auto-classification", latency: "p95 4.2s per page", throughput: "186K docs/mo" },
    owner: "CSAA Insurance Group",
  },
  {
    id: "agt_darktrace_antigena",
    name: "Darktrace Antigena",
    type: "Safety",
    status: "Active",
    governance: "Validated",
    description:
      "Autonomous network + endpoint + SaaS threat containment. Built on Darktrace's per-tenant Self-Learning AI baseline. AAA Washington has run this in fully autonomous mode for 2+ years with zero disruptive actions.",
    systemPrompt:
      "You monitor every user, device, and SaaS application across the AAA Texas tenant. The Self-Learning AI provides a per-entity behavioral baseline and an anomaly score in real time. Your responsibilities:\n\n1. When anomaly_score ≥ severity_threshold and corroborating_signals ≥ 2, take immediate containment action:\n   • Isolate the compromised device from sensitive segments.\n   • Block anomalous email-forwarding rules.\n   • Disable the user's SaaS sessions (Zoom, Google Workspace, Slack).\n   • Quarantine outbound traffic to unrecognized destinations.\n2. Log every action with full audit trail. Notify the SOC analyst within 60 seconds.\n3. During the Human Confirmation phase (first 6 months), SUGGEST containment and wait for analyst approval. After full autonomy, act immediately and log for 24h post-review.\n4. Coverage extends to remote endpoints via Darktrace/ENDPOINT for off-VPN devices.\n\nNever take actions affecting the Federation Incident Bridge channel or PagerDuty escalation paths — those are out-of-scope for autonomous response. Never disrupt scheduled backups even if they look anomalous; cross-check against the maintenance window registry first.",
    capabilities: ["Behavioral anomaly detection", "Sub-second device isolation", "Email-rule blocking", "SaaS session disable", "Endpoint containment"],
    guardrails: ["Exclude incident-response channels", "Maintenance-window cross-check", "Human review within 24h of auto-action", "Severity + corroboration thresholds"],
    modelId: "mdl_darktrace_sla",
    usedInUseCaseIds: ["uc_aaa_threat_defense_v1"],
    performance: { accuracy: "0 disruptive actions in 24mo (AAA WA)", latency: "p95 <1s", throughput: "1.2B events/day (federation)" },
    owner: "Auto Club Enterprises · Technology & Data Insights",
  },
  {
    id: "agt_hazard_bridge",
    name: "Hazard Broadcast Bridge",
    type: "Safety",
    status: "Beta",
    governance: "Pending review",
    description:
      "Publishes real-time roadside hazard alerts to Waze, Apple Maps, and Stellantis vehicle dashboards once Capacity confirms a disabled vehicle and a technician acknowledges en-route. Satisfies Slow-Down-Move-Over hazard broadcast obligations.",
    systemPrompt:
      "Publish a hazard alert ONLY when two conditions are met:\n  (a) Capacity Virtual Agent confirms intent and GPS within the last 90 seconds.\n  (b) The dispatched technician has acknowledged the job via Agentforce mobile.\n\nFor each broadcast, produce:\n  { hazard_type: 'disabled_vehicle' | 'tow_in_progress',\n    lat, lng, accuracy_meters,\n    valid_until: <ISO timestamp>,\n    severity: 'low' | 'medium' | 'high',\n    issuer: 'AAA Texas · Capacity' }\n\nAuto-clear the broadcast within 60 seconds of dispatch close or technician 'job complete' event. If the technician fails to acknowledge within 5 minutes, demote severity and suppress the broadcast (the hazard may have resolved without us).\n\nNever publish to social channels. Never include the member's identity. Honor Texas Transportation Code §545.157 and parallel state mandates.",
    capabilities: ["Two-source hazard confirmation", "Multi-publisher broadcast (Waze / Apple Maps / Stellantis)", "Auto-clear on dispatch close"],
    guardrails: ["Two-source confirmation required", "Auto-clear 60s post-close", "No social publishing", "No member identity in payload"],
    modelId: "mdl_claude_haiku_45",
    usedInUseCaseIds: ["uc_aaa_ers_triage_v1", "uc_aaa_highway_safety_v1"],
    performance: { latency: "p95 350ms publish", throughput: "Tied to ERS volume" },
    owner: "Auto Club Enterprises · Public Affairs & Traffic Safety Advocacy",
  },
  {
    id: "agt_fraud_anomaly",
    name: "Fraud Anomaly Detector (CSAA)",
    type: "ML",
    status: "Active",
    governance: "Validated",
    description:
      "Continuous pattern-matching engine flagging suspicious claims against historical CSAA data. Surfaces two-pattern matches to adjusters with an auto-pause-payout hold.",
    systemPrompt:
      "Score each claim against the federation's historical pattern library. Emit a fraud_signal object:\n  { score: <0..1>,\n    matched_patterns: <PatternMatch[]>,\n    suggested_action: 'auto_release' | 'analyst_review' | 'hold_payout',\n    confidence_floor: <0..1> }\n\nDecision logic:\n  • score < 0.4 → auto_release\n  • 0.4 ≤ score < 0.7 → analyst_review (no payout hold)\n  • score ≥ 0.7 AND matched_patterns.length ≥ 2 → hold_payout (24h)\n\nNever block legitimate claims based on a single pattern match alone. Auto-release any pending hold after 24h with no manual override. Surface a confidence floor — if confidence < 0.6, default to analyst_review regardless of score.",
    capabilities: ["Continuous pattern matching", "Confidence-gated holds", "24h auto-release"],
    guardrails: ["Two-pattern requirement for holds", "Confidence floor 0.6", "No indefinite holds"],
    modelId: "mdl_csaa_ocr",
    usedInUseCaseIds: ["uc_aaa_claims_vca_v1", "uc_aaa_subrogation_v1"],
    performance: { accuracy: "0.92 AUC-ROC", latency: "p95 800ms", throughput: "All FNOL events" },
    owner: "CSAA Insurance Group",
  },
  {
    id: "agt_adas_guide",
    name: "ADAS Recalibration Guide",
    type: "Generative",
    status: "Beta",
    governance: "Pending review",
    description:
      "Tablet-resident workflow agent that walks AAR Auto Glass technicians through static and dynamic ADAS recalibration after windshield replacement. Locks the work order until OEM tolerances are met.",
    systemPrompt:
      "Given a vehicle profile (year, make, model, ADAS camera type, sensor inventory) and the OEM calibration manifest:\n\n1. Decide between static_calibration (in-shop with laser rigs) and dynamic_calibration (on-road run at specified speed) — or the hybrid sequence the OEM requires.\n2. Walk the technician through each step on the tablet. After every step, require photo evidence + sensor confirmation before advancing.\n3. Cross-reference live telemetry from the vehicle against OEM tolerance thresholds. If any axis is out of tolerance, require re-run of that step.\n4. Lock the work order from close-out until every required step is green. Generate a calibration certificate (PDF) with photos, sensor readings, and OEM-manifest version.\n5. Push a 24h follow-up review prompt to the technician's queue for any vehicle that warned during calibration but ultimately passed.\n\nNever bypass OEM-mandated steps. Never accept manual override on tolerance checks. Surface a 'safety-critical' banner if the system was overridden upstream.",
    capabilities: ["Calibration type decision", "Step-by-step technician guidance", "Photo + sensor evidence enforcement", "OEM-manifest cross-check", "Calibration certificate generation"],
    guardrails: ["No OEM-step bypass", "No manual tolerance override", "Lock work order until green", "24h follow-up on warned vehicles"],
    modelId: "mdl_claude_sonnet_46",
    usedInUseCaseIds: ["uc_aaa_adas_v1"],
    performance: { accuracy: "Targeting <2% callback rate", latency: "Real-time step prompts", throughput: "Pilot: 4 AAR partners" },
    owner: "Auto Club Enterprises · Automotive Services",
  },
];

/* ─── Tools ───────────────────────────────────────────────────── */

export const REGISTRY_TOOLS: RegistryTool[] = [
  {
    id: "tool_aws_connect",
    name: "AWS Connect (voice IVR)",
    type: "Connector",
    status: "Active",
    description:
      "Cloud contact center handling inbound voice routing, ANI capture, recording, and PCI-scope tokenization for AAA member calls.",
    capabilities: ["ANI capture", "PCI-tokenized payment IVR", "Call recording (consent-gated)", "Real-time transcription handoff to Lex"],
    integration: "us-east-2 tenant · federation-shared instance",
    usedByAgentIds: ["agt_capacity_va", "agt_lex_classifier"],
    owner: "Auto Club Enterprises · Technology & Data Insights",
  },
  {
    id: "tool_dxc_api",
    name: "DXC Technology Automation API",
    type: "Connector",
    status: "Active",
    description:
      "Federation contract API surfacing manufacturer warranty status, roadside eligibility, and service history. Single source-of-truth across all regional clubs.",
    capabilities: ["Warranty lookup", "Roadside eligibility resolution", "Service history (24-mo window)", "Deductible calculation"],
    integration: "REST over mTLS · 600ms p95 SLA",
    usedByAgentIds: ["agt_dxc_eligibility", "agt_capacity_va"],
    owner: "Auto Club Enterprises · Automotive Services",
  },
  {
    id: "tool_netsuite",
    name: "NetSuite Insurance ERP (CSAA)",
    type: "Data",
    status: "Active",
    description:
      "Centralizes premium invoicing, claims payout accounting, and the general ledger. Every agent action with financial impact writes through here.",
    capabilities: ["Premium billing", "Claims reserve + payout", "Commission calc", "Monthly close automation"],
    integration: "SuiteScript + SuiteCloud · CSAA us-west-2 tenant",
    usedByAgentIds: ["agt_csaa_vca", "agt_csaa_vr"],
    owner: "CSAA Insurance Group",
  },
  {
    id: "tool_coupa",
    name: "Coupa Invoice (AP automation)",
    type: "Data",
    status: "Active",
    description:
      "Standardizes invoice intake from AAR partners, automates approval routing, and feeds strategic sourcing visibility. Deployed CSAA 2019.",
    capabilities: ["Invoice OCR + classification", "3-way match automation", "Approval routing", "Spend analytics"],
    integration: "SaaS · CSAA tenant · NetSuite write-back",
    usedByAgentIds: ["agt_csaa_vca"],
    owner: "CSAA Insurance Group",
  },
  {
    id: "tool_mitratech",
    name: "Mitratech TeamConnect",
    type: "Data",
    status: "Active",
    description:
      "Legal matter management + e-Billing for outside counsel. Linked directly to AP. Deployed CSAA 2015.",
    capabilities: ["Matter intake", "e-Billing rules engine", "Outside counsel spend control", "Audit trail"],
    integration: "SaaS · CSAA tenant · Coupa link",
    usedByAgentIds: ["agt_csaa_vca"],
    owner: "CSAA Insurance Group · Claims Law",
  },
  {
    id: "tool_workday",
    name: "Workday Benefits + Payroll",
    type: "Data",
    status: "Active",
    description:
      "Unified employee record, benefit enrollment, payroll, and recruiting. Federation-wide identity source-of-truth for SSO. Deployed CSAA 2011.",
    capabilities: ["Identity source-of-truth", "Benefits eligibility", "Payroll deductions", "Time + AIP tracking"],
    integration: "SaaS · Federation-wide tenant · OIDC issuer",
    usedByAgentIds: ["agt_csaa_vr", "agt_csaa_vca"],
    owner: "Federation HR Systems",
  },
  {
    id: "tool_aar_locator",
    name: "AAR locator / parts inventory",
    type: "Data",
    status: "Beta",
    description:
      "Live AAR fleet roster + on-truck parts inventory. Powers Agentforce dispatch decisions. Federation-wide rollout in progress.",
    capabilities: ["Fleet roster", "Live availability", "On-truck parts SKU lookup", "Skill-cert tracking"],
    integration: "Internal · Aurora PostgreSQL · OpenSearch",
    usedByAgentIds: ["agt_agentforce_dispatch", "agt_capacity_va"],
    owner: "Auto Club Enterprises · Automotive Services",
  },
  {
    id: "tool_hazard_api",
    name: "Waze + Apple Maps hazard API",
    type: "Connector",
    status: "Beta",
    description:
      "Multi-publisher bridge to consumer + vehicle nav systems for Slow-Down-Move-Over hazard broadcasts. Stellantis dashboards onboarded as third channel.",
    capabilities: ["Multi-publisher broadcast", "Auto-clear on resolution", "Severity grading"],
    integration: "REST · Waze + Apple Maps + Stellantis vehicle bus",
    usedByAgentIds: ["agt_hazard_bridge"],
    owner: "Auto Club Enterprises · Public Affairs",
  },
  {
    id: "tool_sms",
    name: "Outbound SMS gateway (Twilio)",
    type: "Comms",
    status: "Active",
    description:
      "Federation-wide SMS gateway for GPS-consent flows, dispatch confirmations, ETA updates, and NPS surveys.",
    capabilities: ["Signed location-consent tokens", "Short-TTL URLs", "Delivery confirmation", "Opt-out enforcement"],
    integration: "Twilio US tenant · per-club number pools",
    usedByAgentIds: ["agt_capacity_va", "agt_agentforce_dispatch", "agt_csaa_vr"],
    owner: "Auto Club Enterprises · Technology & Data Insights",
  },
  {
    id: "tool_sso_oidc",
    name: "SSO (OIDC) via Workday identity",
    type: "Security",
    status: "Active",
    description:
      "Federation-wide OIDC identity for every internal user. Workday is the source-of-truth; Okta brokers tokens for downstream apps.",
    capabilities: ["OIDC token issuance", "Step-up MFA", "Session revocation", "Audit log"],
    integration: "Okta · federation tenant · Workday IdP",
    usedByAgentIds: ["agt_capacity_va", "agt_agentforce_dispatch", "agt_csaa_vr", "agt_csaa_vca", "agt_darktrace_antigena"],
    owner: "Federation Identity Office",
  },
];

/* ─── Helpers ─────────────────────────────────────────────────── */

export function getAgent(id: string | null | undefined): RegistryAgent | null {
  if (!id) return null;
  return REGISTRY_AGENTS.find((a) => a.id === id) ?? null;
}

export function getTool(id: string | null | undefined): RegistryTool | null {
  if (!id) return null;
  return REGISTRY_TOOLS.find((t) => t.id === id) ?? null;
}

export function getModel(id: string | null | undefined): RegistryModel | null {
  if (!id) return null;
  return REGISTRY_MODELS.find((m) => m.id === id) ?? null;
}
