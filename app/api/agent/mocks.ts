/**
 * Mock responses for each workspace agent. Used when no LLM provider is
 * configured and as a fallback when the live provider errors.
 *
 * All content is dispatched through `lib/aaa-catalog` — the catalog owns the
 * data per AAA use case, this module is just the lookup glue.
 *
 * Pages pass `useCaseId` in `inputs` so the right per-use-case payload comes
 * back. If absent, we fall back to the default ERS triage use case.
 */

import type { AgentName } from "@/lib/agent-prompts";
import { getPhaseMock } from "@/lib/aaa-catalog";

type Inputs = Record<string, unknown>;

function readUseCaseId(inputs: Inputs): string | null {
  const id = inputs.useCaseId;
  return typeof id === "string" && id ? id : null;
}

export function getMockResponse(agent: AgentName, inputs: Inputs): unknown {
  return getPhaseMock(readUseCaseId(inputs), agent);
}
