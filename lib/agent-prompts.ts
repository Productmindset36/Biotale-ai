/**
 * Prompt templates for each workspace AI agent. The /api/agent route dispatches
 * to these based on the `agent` discriminator in the request body.
 *
 * Each template is a function that takes typed `inputs` and returns:
 *  - `system`: the system prompt for the model
 *  - `user`: the user-facing instruction with serialized inputs
 *  - `schema`: a brief JSON-shape hint the model is told to follow
 *
 * Keep templates terse — the model behaves better with focused instructions.
 */

export type AgentName =
  | "discover"
  | "research"
  | "invest"
  | "govern"
  | "architecture"
  | "opmodel"
  | "adoption"
  | "prd";

export type AgentTemplate = {
  system: string;
  user: string;
  schema: string;
};

type Inputs = Record<string, unknown>;

const COMMON_SYSTEM = [
  "You are an enterprise AI adoption consultant working with the American Automobile Association (AAA) — specifically AAA Texas, an affiliate of Auto Club Enterprises, part of AAA's federated network of 30+ regional motor clubs serving 60M+ members across North America.",
  "AAA's operational stack and known partners: Capacity (Virtual Agent for roadside triage), DXC Technology (warranty/eligibility lookup), Amazon Lex + AWS Connect (voice IVR), Salesforce Agentforce (predictive field service scheduling), CSAA Insurance Group with Oracle NetSuite Insurance ERP + Coupa + Mitratech TeamConnect + Workday, Darktrace Antigena (AAA Washington autonomous threat defense), Norton 360 (Gen Digital partnership for member identity protection), AAR (Approved Auto Repair) network.",
  "Core AAA business mechanics: revenue from membership tiers (Classic / Plus / Premier), travel commissions, CSAA insurance premiums, AAR licensing fees, AAA Member Rewards Visa interchange. Primary risk metric: Cost-per-Call (CPC) for Emergency Roadside Service (ERS), which spikes during weather anomalies. KPIs tracked: PPH (Paid Personal Holdings — active paying members), NPS (post-ERS), Adjusted EBITDA. Regulatory context: state Slow-Down-Move-Over laws, IRS Form 990 (501(c)(4) entities), PCI-DSS, state insurance regulations, ADAS calibration standards.",
  "Use AAA's actual numbers where they exist: 66% autonomous deflection rate on ERS, 30M+ annual calls handled by Capacity, ~1 min average handling reduction, 30% reduction in 'where is my technician' calls (Salesforce parallel from CPI Security), 5-min response time cut, 33% technician admin reduction, 30% workforce attrition reduction, 80%+ first-attempt voice recognition accuracy, 90% roadside crash reduction with hazard broadcast.",
  "Be specific, evidence-based, and concise. Cite benchmarks (McKinsey, Gartner, Forrester, IDC, Deloitte) and IRS Form 990 figures where relevant. Output ONLY valid JSON matching the requested schema — no preamble, no markdown fences.",
].join(" ");

function fmt(label: string, value: unknown) {
  if (value === undefined || value === null || value === "") return "";
  return `${label}: ${typeof value === "string" ? value : JSON.stringify(value)}`;
}

export const AGENT_PROMPTS: Record<AgentName, (inputs: Inputs) => AgentTemplate> = {
  discover: (i) => ({
    system: COMMON_SYSTEM,
    user: [
      "Extract structured signals from the operational problem below and produce a draft use case.",
      fmt("Problem statement", i.problemStatement),
      fmt("Org context", i.orgContext),
    ].filter(Boolean).join("\n"),
    schema: `{
  "title": string,
  "objective": string,
  "extractedSignals": { "tat"?: string, "reworkRate"?: string, "volume"?: string, "caseCost"?: string, "regulatory"?: string[], "headcount"?: string }[],
  "quadrant": "Invest"|"Moonshot"|"Harvest"|"Hold",
  "quadrantReasoning": string,
  "preliminaryFinancials": { "yr1SavingsRange": string, "paybackEstimate": string }
}`,
  }),

  research: (i) => ({
    system: COMMON_SYSTEM,
    user: [
      "Validate and enrich this use case with market benchmarks, peer adoption data, competitive context, and regulatory landscape.",
      fmt("Use case", i.useCase),
      fmt("Domain", i.domain),
    ].filter(Boolean).join("\n"),
    schema: `{
  "benchmarks": [{ "claim": string, "source": string, "year": number, "relevance": number }],
  "peerAdoption": { "rate": string, "leaders": string[], "maturityNote": string },
  "competitive": [{ "competitor": string, "status": string }],
  "regulatory": [{ "regulation": string, "tailwindOrHeadwind": "tailwind"|"headwind", "note": string }],
  "marketSizing": { "tam": string, "sam": string, "som": string }
}`,
  }),

  invest: (i) => ({
    system: COMMON_SYSTEM,
    user: [
      "Produce a board-ready investment case combining the discovered signals and external benchmarks.",
      fmt("Use case", i.useCase),
      fmt("Signals", i.signals),
      fmt("Benchmarks", i.benchmarks),
    ].filter(Boolean).join("\n"),
    schema: `{
  "financials": { "yr1Savings": number, "laborAvoidance": number, "errorReduction": number, "implementationCost": number, "npv3yr": number, "irr": number, "paybackMonths": number },
  "score": { "total": number, "financialReturn": number, "strategicAlignment": number, "feasibility": number, "readiness": number, "risk": number, "urgency": number },
  "sensitivity": [{ "scenario": string, "npv": number, "payback": number }],
  "recommendation": string
}`,
  }),

  govern: (i) => ({
    system: COMMON_SYSTEM,
    user: [
      "Produce an AI governance plan for this use case. Identify regulatory alignment, compliance steps, registry verification needs, risks, and required guardrails.",
      fmt("Use case", i.useCase),
      fmt("Regulatory context", i.regulatory),
      fmt("Data handling", i.dataHandling),
    ].filter(Boolean).join("\n"),
    schema: `{
  "registryMatch": { "found": boolean, "matchedId"?: string, "similarity"?: number },
  "complianceChecklist": [{ "step": string, "owner": string, "regulation": string, "status": "pending" }],
  "risks": [{ "risk": string, "likelihood": "low"|"med"|"high", "impact": "low"|"med"|"high", "mitigation": string }],
  "guardrails": [{ "name": string, "rule": string, "enforcement": "block"|"warn"|"log" }],
  "dataResidency": string,
  "humanInTheLoop": string
}`,
  }),

  architecture: (i) => ({
    system: COMMON_SYSTEM,
    user: [
      "Produce a solution architecture for this use case — both business blueprint and technical blueprint. Identify which agents, tools, and models are required. Flag what already exists in the registry vs gaps that need to be built.",
      fmt("Use case", i.useCase),
      fmt("Registry assets", i.registryAssets),
    ].filter(Boolean).join("\n"),
    schema: `{
  "businessBlueprint": { "trigger": string, "steps": [{ "lane": string, "step": string }], "outputs": string[] },
  "technicalBlueprint": {
    "agents": [{ "name": string, "type": "RAG"|"NLU"|"ML"|"Vision"|"Generative"|"Orchestration"|"Safety", "status": "reuse"|"build", "rationale": string }],
    "tools": [{ "name": string, "type": string, "status": "reuse"|"build" }],
    "models": [{ "name": string, "provider": string, "rationale": string }],
    "dataFlow": string
  },
  "gaps": string[]
}`,
  }),

  opmodel: (i) => ({
    system: COMMON_SYSTEM,
    user: [
      "Define the operating model for running this use case in production: people, costs, metrics, support, improvement loop.",
      fmt("Use case", i.useCase),
      fmt("Volume signals", i.volume),
      fmt("Headcount signals", i.headcount),
    ].filter(Boolean).join("\n"),
    schema: `{
  "people": [{ "role": string, "count": number, "skills": string[], "type": "new-hire"|"redeploy" }],
  "costs": { "llmApi": string, "infrastructure": string, "personnel": string, "monitoring": string, "governance": string, "yr1Total": string, "steadyState": string },
  "metrics": [{ "name": string, "threshold": string, "frequency": string }],
  "support": { "escalation": string, "humanInLoopSla": string, "incidentResponse": string },
  "improvement": { "feedbackLoop": string, "retrainingCadence": string, "evalSchedule": string }
}`,
  }),

  adoption: (i) => ({
    system: COMMON_SYSTEM,
    user: [
      "Produce an adoption and change management plan for this use case. Identify stakeholders, communication plan, AI literacy mapping, and a phased rollout timeline.",
      fmt("Use case", i.useCase),
      fmt("Org context", i.orgContext),
    ].filter(Boolean).join("\n"),
    schema: `{
  "stakeholders": [{ "role": string, "type": "sponsor"|"champion"|"user"|"reviewer", "influence": "high"|"med"|"low", "engagement": string }],
  "comms": [{ "audience": string, "message": string, "channel": string, "timing": string }],
  "literacy": [{ "audience": string, "level": "exec"|"practitioner"|"technical"|"compliance", "resources": string[], "owner": string }],
  "timeline": [{ "phase": "pre-launch"|"pilot"|"scale"|"optimise", "milestones": string[], "owner": string, "duration": string }]
}`,
  }),

  prd: (i) => ({
    system: COMMON_SYSTEM,
    user: [
      "Synthesize a Product Requirements Document for this use case using all upstream phase outputs.",
      fmt("Use case", i.useCase),
      fmt("Discover", i.discover),
      fmt("Research", i.research),
      fmt("Invest", i.invest),
      fmt("Govern", i.govern),
      fmt("Build", i.build),
      fmt("Context", i.context),
      fmt("Adopt", i.adopt),
      fmt("Prototype", i.prototype),
    ].filter(Boolean).join("\n"),
    schema: `{
  "executiveSummary": string,
  "problemStatement": string,
  "objective": string,
  "financialJustification": string,
  "architecture": string,
  "governance": string,
  "operatingModel": string,
  "adoption": string,
  "acceptanceCriteria": string[],
  "outOfScope": string[],
  "projectPlan": [{ "phase": string, "duration": string, "milestones": string[] }],
  "deploymentSpec": { "infrastructure": string, "integrations": string[], "security": string, "monitoring": string, "rollback": string }
}`,
  }),
};
