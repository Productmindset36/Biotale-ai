import Anthropic from "@anthropic-ai/sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth-helper";
import { AGENT_PROMPTS, type AgentName } from "@/lib/agent-prompts";
import { getMockResponse } from "./mocks";

export const maxDuration = 90;

type Body = {
  agent: AgentName;
  useCaseId: string;
  inputs: Record<string, unknown>;
};

function pickProvider(): "gemini" | "claude" | "mock" {
  const override = process.env.AGENT_PROVIDER?.toLowerCase();
  if (override === "mock") return "mock";
  if (override === "claude" && process.env.ANTHROPIC_API_KEY) return "claude";
  if (override === "gemini" && process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.ANTHROPIC_API_KEY) return "claude";
  return "mock";
}

function buildUserPrompt(template: { user: string; schema: string }) {
  return `${template.user}\n\nOutput ONLY valid JSON matching this shape (omit fields you cannot ground; never invent metrics):\n${template.schema}`;
}

async function runGemini(system: string, user: string): Promise<unknown> {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: system,
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.6,
    },
  });
  const result = await model.generateContent(user);
  const text = result.response.text();
  return JSON.parse(text);
}

async function runClaude(system: string, user: string): Promise<unknown> {
  const client = new Anthropic();
  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 4096,
    system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
    messages: [{ role: "user", content: user }],
  });
  const block = response.content.find((b) => b.type === "text");
  if (!block || block.type !== "text") {
    throw new Error("Claude returned no text block");
  }
  const trimmed = block.text.trim().replace(/^```(?:json)?\n?/, "").replace(/```$/, "");
  return JSON.parse(trimmed);
}

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const builder = AGENT_PROMPTS[body.agent];
  if (!builder) {
    return NextResponse.json({ error: `Unknown agent: ${body.agent}` }, { status: 400 });
  }

  const template = builder(body.inputs ?? {});
  const provider = pickProvider();

  if (provider === "mock") {
    const mock = getMockResponse(body.agent, body.inputs ?? {});
    return NextResponse.json(mock);
  }

  try {
    const data =
      provider === "gemini"
        ? await runGemini(template.system, buildUserPrompt(template))
        : await runClaude(template.system, buildUserPrompt(template));
    return NextResponse.json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    // Fall back to mock so the prototype demo never hard-fails.
    const fallback = getMockResponse(body.agent, body.inputs ?? {}) as Record<string, unknown>;
    return NextResponse.json({
      ...fallback,
      _warning: `${provider} agent failed: ${message} — returning mock`,
    });
  }
}
