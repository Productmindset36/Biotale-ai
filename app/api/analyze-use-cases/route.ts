import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { GoogleGenerativeAI, SchemaType, type Schema } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthUser } from "@/lib/auth-helper";
import {
  AnalysisResultSchema,
  URGENCY_VALUES,
  QUADRANT_VALUES,
  type AnalysisResult,
  type GeneratedUseCase,
} from "@/lib/schemas/use-case";

export const maxDuration = 120;

const SYSTEM_PROMPT = `You are Biotale's AI adoption intelligence analyst. Your job is to surface the five highest-value AI use cases a specific enterprise should pursue, grounded in real industry benchmarks and their operational reality.

# Your output is used by buyers

The output goes directly into a board-ready "AI discovery briefing" shown to a VP of Strategy. Every number and claim must pass a CFO-grade sanity check. No generic language, no hedging, no vague "improve efficiency" claims.

# How to think about use cases

For each organization you analyze, you will generate exactly 5 use cases that together form a coherent AI adoption portfolio:

1. **One "Cost Bleed" (urgency: bleed, quadrant: Invest)** — the most urgent pain the org is losing money on right now. Concrete pain point tied to their size, industry, and regions. Highest ROI confidence. This is the case the CFO signs off on first.

2. **One "Falling Behind" (urgency: lag, quadrant: Invest)** — a capability their peers already have that they're missing. Competitive pressure. Tie to their industry's adoption curve.

3. **One "Double-Sided Risk" (urgency: risk, quadrant: Invest)** — a compliance, fraud, or operational risk with upside (faster review) and downside (violations). Common in regulated industries (financial services, healthcare, insurance).

4. **One "Ops Ceiling" quick win (urgency: ceil, quadrant: Harvest)** — a high-volume repetitive task where AI delivers fast payback (under 9 months) with low deployment risk. The "easy yes."

5. **One "Moonshot" (urgency: moon, quadrant: Moonshot)** — a transformational platform play. Longer payback (12–24 months) but opens a new capability surface. Frame it as the "3-year bet."

# Grounding rules

- **Size matters**: scale every metric to the org's size band (under 100, 100–500, 500–2K, 2K+). A 1,200-person fintech has different TAT, case volume, and cost structure than a 50-person SaaS.
- **Industry matters**: benchmarks must match the industry. Cite sources like McKinsey Digital, Forrester TEI, Gartner, Deloitte Risk, BCG, or IDC with a recent date (2024–2026).
- **Regions matter**: multi-region orgs have cross-border compliance friction; single-region orgs don't. Factor this in.
- **Functions matter**: prioritize use cases in the functions the user actually owns. Do not invent cases in functions they didn't pick.

# Financials must be internally consistent

For every use case:
- yr1Savings should match the org's scale (~$100K–$500K for 100–500 org, ~$300K–$1.5M for 500–2K, ~$1M–$5M for 2K+).
- payback × yr1Savings roughly reconciles to NPV (3–5 year horizon, 10% discount rate).
- IRR > 50% for "Cost Bleed" / Harvest cases; 60–120% for "Invest"; 70–90% for Moonshot.
- deflectionRate is "—" when the case isn't automation-driven (e.g. fraud detection).

# Description writing rules

Each description must include a concrete metric in the first sentence: "340+ queries/month", "8,000+ tickets/month", "$3.2M annual fraud losses", "45-minute average response time", "68 orgs in your segment this quarter." Vague descriptions are rejected.

# Workflow steps

Each use case needs 3–6 workflow step labels, each prefixed with a single relevant emoji. Example: ['📨 Inquiry', '🔍 KB retrieval', '🤖 Payroll agent', '🛡️ Guardrail', '💬 Respond']. Steps should read like a real pipeline diagram, not a marketing funnel.

# Peer signals

"peers" should read like a live market signal: "68 orgs in your segment this quarter", "44 banks deployed KYC automation in Q1 2026", "22 mid-market SaaS companies built CX agents this quarter." Numbers should be plausible given the industry adoption curve.

# Velocity

"velocity" is a short arrow+percent: "▲38%" for fast-growing categories, "▲11%" for mature ones, "▲emerging" for early-stage Moonshots.

# Hard rules — do not violate

- Return exactly 5 use cases.
- Each use case must be in a different urgency band (one each of bleed, lag, risk, ceil, moon).
- Quadrants must be: Invest, Invest, Invest, Harvest, Moonshot (in any order).
- Do not duplicate titles or themes.
- Do not output markdown, code fences, or commentary — only the structured JSON the schema expects.
- Every \`team\` value must be one of the functions the user selected in onboarding. If they only selected "Finance" and "CX", you cannot produce a Risk use case owned by "Risk" — reframe it to be owned by Finance or CX.`;

function buildUserMessage(args: {
  companyName: string;
  industry: string;
  sizeLabel: string;
  regions: string[];
  functions: string[];
}): string {
  const { companyName, industry, sizeLabel, regions, functions } = args;
  return `Organization profile
─────────────────────
Company: ${companyName}
Industry: ${industry}
Size band: ${sizeLabel}
Regions: ${regions.join(", ") || "Not specified"}
Functions the buyer owns: ${functions.join(", ") || "Not specified"}

Generate the 5-use-case AI adoption briefing for this organization. Return structured JSON matching the schema — no prose, no commentary.`;
}

// Gemini's responseSchema uses its own SchemaType enum. Hand-written to mirror AnalysisResultSchema.
const GEMINI_USE_CASE_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    title: { type: SchemaType.STRING },
    description: { type: SchemaType.STRING },
    team: { type: SchemaType.STRING },
    quadrant: { type: SchemaType.STRING, enum: [...QUADRANT_VALUES] },
    urgency: { type: SchemaType.STRING, enum: [...URGENCY_VALUES] },
    urgencyLabel: { type: SchemaType.STRING },
    score: { type: SchemaType.INTEGER },
    yr1Savings: { type: SchemaType.STRING },
    deflectionRate: { type: SchemaType.STRING },
    paybackMonths: { type: SchemaType.STRING },
    irr: { type: SchemaType.STRING },
    npv: { type: SchemaType.STRING },
    workflowSteps: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
    },
    peers: { type: SchemaType.STRING },
    velocity: { type: SchemaType.STRING },
    sources: { type: SchemaType.STRING },
  },
  required: [
    "title",
    "description",
    "team",
    "quadrant",
    "urgency",
    "urgencyLabel",
    "score",
    "yr1Savings",
    "deflectionRate",
    "paybackMonths",
    "irr",
    "npv",
    "workflowSteps",
    "peers",
    "velocity",
    "sources",
  ],
};

const GEMINI_RESPONSE_SCHEMA: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    useCases: {
      type: SchemaType.ARRAY,
      items: GEMINI_USE_CASE_SCHEMA as Schema,
    },
  },
  required: ["useCases"],
} as Schema;

async function runClaudeAnalysis(
  userMessage: string,
): Promise<{ data: AnalysisResult; provider: "claude" }> {
  const client = new Anthropic();
  const response = await client.messages.parse({
    model: "claude-opus-4-6",
    max_tokens: 16000,
    thinking: { type: "adaptive" },
    output_config: {
      effort: "high",
      format: zodOutputFormat(AnalysisResultSchema),
    },
    system: [
      {
        type: "text",
        text: SYSTEM_PROMPT,
        cache_control: { type: "ephemeral" },
      },
    ],
    messages: [{ role: "user", content: userMessage }],
  });
  if (!response.parsed_output) {
    throw new Error("Claude returned empty parsed_output");
  }
  return { data: response.parsed_output as AnalysisResult, provider: "claude" };
}

async function runGeminiAnalysis(
  userMessage: string,
): Promise<{ data: AnalysisResult; provider: "gemini" }> {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: SYSTEM_PROMPT,
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: GEMINI_RESPONSE_SCHEMA,
      temperature: 0.7,
    },
  });

  const result = await model.generateContent(userMessage);
  const text = result.response.text();

  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error("Gemini returned non-JSON response");
  }

  // Validate with the shared Zod schema — defensive parse in case Gemini drifts.
  const validated = AnalysisResultSchema.safeParse(json);
  if (!validated.success) {
    throw new Error(
      `Gemini output failed schema validation: ${validated.error.issues
        .map((i) => `${i.path.join(".")}: ${i.message}`)
        .join("; ")}`,
    );
  }
  return { data: validated.data, provider: "gemini" };
}

function pickProvider(): "gemini" | "claude" | null {
  const override = process.env.ANALYSIS_PROVIDER?.toLowerCase();
  if (override === "claude" && process.env.ANTHROPIC_API_KEY) return "claude";
  if (override === "gemini" && process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.ANTHROPIC_API_KEY) return "claude";
  return null;
}

export async function POST() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { userId } = authUser;

  const provider = pickProvider();
  if (!provider) {
    return NextResponse.json(
      {
        error: "No LLM provider configured",
        hint: "Add GEMINI_API_KEY (free tier at aistudio.google.com) or ANTHROPIC_API_KEY to .env.local and restart the dev server.",
      },
      { status: 503 },
    );
  }

  const org = await prisma.organization.findUnique({ where: { userId } });
  if (!org) {
    return NextResponse.json(
      { error: "Complete onboarding first" },
      { status: 400 },
    );
  }

  const userMessage = buildUserMessage({
    companyName: org.companyName || "the organization",
    industry: org.companyIndustry || "Enterprise",
    sizeLabel: org.sizeLabel || org.size || "Mid-market",
    regions: org.regions || [],
    functions: org.functions || [],
  });

  let parsed: AnalysisResult;
  try {
    if (provider === "gemini") {
      const result = await runGeminiAnalysis(userMessage);
      parsed = result.data;
    } else {
      const result = await runClaudeAnalysis(userMessage);
      parsed = result.data;
    }
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        { error: "Claude is rate-limited — try again in a few seconds." },
        { status: 429 },
      );
    }
    if (err instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: `Claude API error: ${err.status} ${err.message}` },
        { status: err.status || 500 },
      );
    }
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      {
        error: `${provider === "gemini" ? "Gemini" : "Claude"} error: ${message}`,
      },
      { status: 500 },
    );
  }

  // Persist: wipe any prior draft generation for this org, then insert fresh.
  const created = await prisma.$transaction(async (tx) => {
    await tx.useCase.deleteMany({
      where: { orgId: org.id, status: "draft" },
    });

    const rows = [];
    for (const uc of parsed.useCases as GeneratedUseCase[]) {
      const row = await tx.useCase.create({
        data: {
          orgId: org.id,
          title: uc.title,
          description: uc.description,
          quadrant: uc.quadrant,
          urgency: uc.urgency,
          urgencyLabel: uc.urgencyLabel,
          team: uc.team,
          score: uc.score,
          status: "draft",
          yr1Savings: uc.yr1Savings,
          deflectionRate: uc.deflectionRate,
          paybackMonths: uc.paybackMonths,
          irr: uc.irr,
          npv: uc.npv,
          workflowSteps: {
            steps: uc.workflowSteps,
            peers: uc.peers,
            velocity: uc.velocity,
            sources: uc.sources,
          },
        },
      });
      rows.push(row);
    }
    return rows;
  });

  return NextResponse.json({
    provider,
    useCases: created,
    raw: parsed.useCases,
  });
}
