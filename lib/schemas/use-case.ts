import { z } from "zod";

export const URGENCY_VALUES = ["bleed", "lag", "risk", "ceil", "moon"] as const;
export const QUADRANT_VALUES = ["Invest", "Moonshot", "Harvest", "Hold"] as const;

export const GeneratedUseCaseSchema = z.object({
  title: z
    .string()
    .describe("Short, concrete use-case title (4–8 words, no trailing period)"),
  description: z
    .string()
    .describe(
      "One to two sentences explaining the specific pain point grounded in the org's profile (size, industry, regions, functions). Include a concrete metric.",
    ),
  team: z
    .string()
    .describe(
      "Owning function picked from the org's selected functions. One of: Finance, CX, HR, Risk, Ops, Legal, IT, Marketing, Sales, Product.",
    ),
  quadrant: z.enum(QUADRANT_VALUES).describe(
    "Investment quadrant. Invest = high value, high confidence. Moonshot = high value, low confidence. Harvest = low complexity quick win. Hold = deprioritize.",
  ),
  urgency: z.enum(URGENCY_VALUES).describe(
    "Urgency band: bleed (Cost Bleed), lag (Falling Behind), risk (Double-Sided Risk), ceil (Ops Ceiling), moon (Moonshot).",
  ),
  urgencyLabel: z
    .string()
    .describe(
      "Human label matching urgency: 'Cost Bleed' | 'Falling Behind' | 'Double-Sided Risk' | 'Ops Ceiling' | 'Moonshot'",
    ),
  score: z
    .number()
    .int()
    .min(50)
    .max(100)
    .describe("ROI confidence score (50–100, higher = more confident)"),
  yr1Savings: z
    .string()
    .describe("Year-one savings in compact form, e.g. '$355K' or '$2.0M'"),
  deflectionRate: z
    .string()
    .describe("Deflection / automation rate, e.g. '68%' or '—' if not applicable"),
  paybackMonths: z
    .string()
    .describe("Payback period, e.g. '7.2mo' or '18mo'"),
  irr: z.string().describe("Internal rate of return, e.g. '127%'"),
  npv: z.string().describe("Net present value, e.g. '$4.8M'"),
  workflowSteps: z
    .array(z.string())
    .min(3)
    .max(6)
    .describe(
      "3 to 6 short workflow step labels, each prefixed with a single emoji, e.g. '📨 Inquiry'",
    ),
  peers: z
    .string()
    .describe(
      "Peer signal like '68 orgs in your segment this quarter' — grounded in industry.",
    ),
  velocity: z
    .string()
    .describe("Adoption velocity arrow + percent, e.g. '▲38%' or '▲emerging'"),
  sources: z
    .string()
    .describe(
      "Short citation string naming 1–2 credible research sources, e.g. 'McKinsey Digital · Forrester TEI 2024'",
    ),
});

export const AnalysisResultSchema = z.object({
  useCases: z
    .array(GeneratedUseCaseSchema)
    .length(5)
    .describe(
      "Exactly 5 distinct use cases covering a mix of urgency bands and quadrants.",
    ),
});

export type GeneratedUseCase = z.infer<typeof GeneratedUseCaseSchema>;
export type AnalysisResult = z.infer<typeof AnalysisResultSchema>;
