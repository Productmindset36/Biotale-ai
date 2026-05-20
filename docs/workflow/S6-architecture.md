# S6 — Solution Architecture

**Arc:** Shape (Design)
**Owner (RACI):** Digital partner (R + A) · Architect (R) · Risk partner (informed)
**Time:** 3–4 days, Week 3
**Workspace route:** `/design/build`
**Agent:** `architecture` (see `lib/agent-prompts.ts`)
**Status:** ✅ Shipped (AgentPanel stub with business + technical blueprint render; gap detection live). Build Canvas (drag/drop assembly from registry) is 🔮 future.

---

## 1. The consultant's intent

S6 is the *reuse-vs-build* call. The digital partner walks into the firm's AI Registry and decides, component by component, which assets the case reuses (with the prior approval inherited) and which must be built fresh. The client should not pay to rebuild what already exists.

Two artifacts get produced:

1. **Business blueprint** — the swim-lane process flow the client's operations team can follow
2. **Technical blueprint** — agents, tools, models, data flow, guardrail placement

A "gap list" enumerates components the registry doesn't yet have — these become S9 (prototype) and S10 (PRD) scope.

**The moment-of-truth question this Step answers:** *"What is the cheapest defensible architecture that satisfies S4's economics and S5's guardrails?"*

A junior architect will over-engineer. A senior architect will under-engineer to find the gap. The partner's job is to keep it in the middle.

---

## 2. Inputs

**From the consultant (manual):**

- S3 translation cards — every adapted element shapes a component selection
- S5 guardrails — these become architectural constraints, not features
- Partner's reuse-vs-build heuristics — *"vendor-locked client = lean on what they already have"*
- The architect's read of the client's current tech stack (what's deployed, what's deprecated, what's politically untouchable)

**From the system (auto-pulled):**

- AI Registry assets — REGISTRY_AGENTS, REGISTRY_TOOLS, REGISTRY_MODELS from `lib/registry-data.ts`
- Reuse signal — each registry record carries `usedInUseCaseIds` showing prior deployments
- Performance benchmarks per agent (accuracy, latency, throughput)
- Vendor compatibility flags (which models work with which deployment patterns)

---

## 3. AI behaviour

**Architecture Agent system prompt:**

> *Produce a solution architecture for the use case. Business blueprint: trigger → process steps → human touchpoints → output, as swim lanes (user / AI / validation / human). Technical blueprint: required agents (with reuse flag from registry where available), required tools, required models (with rationale for model selection), data flow, guardrail placement. Gap list: every component that does not exist in the registry. Output strict JSON.*

**Output schema:**

```ts
type ArchitectureResult = {
  businessBlueprint: {
    trigger: string;
    steps:   Array<{ lane: "user" | "ai" | "validation" | "human"; step: string }>;
    output:  string;
  };
  technicalBlueprint: {
    agents: Array<{
      name:       string;
      type:       "NLU" | "RAG" | "ML" | "Vision" | "Generative" | "Orchestration" | "Safety";
      status:     "reuse" | "extend" | "build";
      rationale:  string;
      registryId?: string;
    }>;
    tools: Array<{ name: string; type: string; status: "reuse" | "build"; rationale: string }>;
    models: Array<{ name: string; provider: string; rationale: string; cost: string; residency: string }>;
    dataFlow: string;
    guardrailPlacement: Array<{ guardrail: string; layer: string }>;
  };
  gaps: string[];
};
```

**Where AI stops:**

- The agent recommends reuse based on similarity scoring but never decides reuse — that's the architect's call.
- The agent never picks a model without surfacing the cost trade-off; the partner decides.
- The agent flags gaps; the partner decides which gaps are pilot-scope and which are deferred.

---

## 4. Irreducibly human decisions

| # | Decision | Consequence of getting it wrong |
|---|---|---|
| 1 | Which components reuse, extend, or build | NIH ("not invented here") = rebuilding cost. Over-reuse = inheriting constraints that don't fit. |
| 2 | Build-vs-buy at each tier (model, tool, orchestration) | Build everything: cost blows up. Buy everything: vendor lock. Mix is partner judgement. |
| 3 | Model selection across the use case | A frontier model for classification = burning money. A small model for reasoning = poor result. Cost discipline is partner-grade. |
| 4 | The swim-lane diagram — what's user, what's AI, what's validation, what's human | This becomes the operations team's mental model. If the diagram is wrong, training (S8) and the operating model (S7) inherit the error. |
| 5 | Which gaps go to S9 prototype scope vs deferred to future-phase | Pilot scope inflation = engagement overrun. Deferral risk = case can't actually deliver the S4 economics. |
| 6 | Vendor lock-in tolerance | If the client's vendor stack is non-negotiable, S6 design has fewer degrees of freedom. Surface the constraint, don't fight it. |

---

## 5. Output artifact

**Internal data structure:** `ArchitectureResult` typed above, persisted at `ws.draft.{caseId}.build`.

**Client-facing presentation form:**

Two deck pages.

**Page A — business blueprint (swim lanes)**

```
                  USER         AI               VALIDATION    HUMAN
  Member calls     ●─→
                          ─→ NLU intent
                          ─→ DXC VIN lookup
                          ─→ Capacity triage
                                              ─→ Confidence
                                                 check
                                                              ─→ If <0.6
                                                                 dispatch
                                                                 human
                          ─→ Tow / battery
                             / fuel dispatch
                                              ─→ Hazard
                                                 §545.157
                                                 broadcast
  Member sees      ●←─    ←─ Status update
  ETA
```

**Page B — technical blueprint (the reuse manifest)**

```
  AGENTS                              STATUS    REUSE FROM
  Triage NLU                           reuse    AAA Washington uc_aaa_threat_v1
  VIN lookup                           reuse    Capacity federation agent
  Dispatch orchestrator                build    new for this case
  Confidence-gated handoff             extend   AAA Washington pattern + Round Rock SLA
  Hazard broadcast (§545.157)          build    new — Texas-specific

  TOOLS
  Capacity Virtual Agent                reuse
  DXC VIN/Eligibility                   reuse
  Amazon Lex + AWS Connect              reuse
  AAR Network API                       extend

  MODELS
  GPT-4o-mini (classification)          $        Texas region only
  Claude Sonnet 4.6 (reasoning)         $$
  Capacity in-house (orchestration)     —
                                        ↑
                            Cost tier — partner-set guard

  GAPS
  · Dispatch orchestrator agent (build, ~3 weeks)
  · Hazard broadcast pattern (build, ~1 week)
  · Round Rock-specific eval suite (build, S9 scope)
```

---

## 6. Quality bar — partner-grade checks

- [ ] At least 50% of components are flagged `reuse` (if less, justify why this case can't lean on the registry)
- [ ] Every `build` component has a time estimate
- [ ] Every model selection has a cost tier and a rationale
- [ ] Data residency posture (from S5) is reflected in the model + tool selection
- [ ] Every guardrail from S5 has an architectural placement (model / tool / data / HITL layer)
- [ ] Swim lane diagram has all four lanes populated (no missing user or human lane)
- [ ] Gap list has explicit scope assignments (pilot / production / deferred)
- [ ] Digital partner has reviewed the reuse manifest

---

## 7. Frameworks woven in

| Framework | Why it fits this moment |
|---|---|
| **McKinsey 3-tier architecture** | Engagement (user-facing) / Orchestration / Foundation (data + models) — the layered split disciplines the build manifest. |
| **Conway's Law** | The org chart shapes the architecture. If the client has separate dispatch and IT, the architecture should reflect that boundary. |
| **BCG Capability Map** | Each agent/tool maps to a capability — the map shows where the client's capabilities are present, partial, or absent. |
| **Reuse-vs-build heuristic** | Practice-internal: components used in ≥ 2 prior cases default to reuse; first-time components require a build justification. |
| **Vendor maturity matrix** | Vendors rated GA / GA-with-caveats / Beta — only GA goes into pilot scope. |

---

## 8. Anti-patterns

**1. NIH (not invented here).** *Architect proposes a custom triage NLU because Capacity's existing agent "doesn't match our pattern exactly." Build estimate: 6 weeks + $400K. Capacity's agent is 95% match.* What to do instead: the default is reuse. Building requires a written justification reviewed by digital partner.

**2. Architecture-as-deck (no operating implications).** *Beautiful swim-lane diagram. Five agents named. Three vendors selected. No mention of who deploys it, who watches it, who pages who at 3am.* What to do instead: the swim-lane diagram must show the *human* lane explicitly. If the human lane is empty, the architecture is incomplete.

**3. Model choice without cost discipline.** *Architect picks GPT-4o for all calls. 2.4M calls/yr × $0.005 = $12K/yr — small. But if you re-call 3× per case for retries, it's $36K. If you swap to GPT-4o-mini for classification (95% of calls), drop to $4K.* What to do instead: every model selection has a cost tier ($/$$$/$$$). Frontier models reserved for reasoning calls; mini models for classification.

**4. Ignoring the client's vendor lock-ins.** *Client deeply uses Salesforce + NetSuite. Architect proposes a stack that bypasses both. Implementation requires data extraction projects.* What to do instead: list the client's vendor stack as a constraint in the input. Architecture must work *through* those vendors unless explicitly out-of-scope.

**5. Skipping the gap-scope assignment.** *Gap list says "missing dispatch orchestrator." Doesn't say if that gap blocks pilot or is fine for future-phase.* What to do instead: every gap has a scope tag — pilot, production, or deferred. No gap is unassigned at S6 close.

---

## Transition out

S6 is complete when:

1. Business blueprint exists with all four swim lanes populated
2. Technical blueprint has agents + tools + models with status and rationale
3. Gap list has scope assignments
4. Cost tier per model is documented
5. Reuse percentage is documented (≥ 50% typical)
6. Digital partner signs
7. Workspace "Mark build complete ✓" is clicked

**Next Step:** S7 (Operating context). The architecture's human lane becomes the FTE plan; the model cost tiers feed the cost model.

---

## Example walkthrough — AAA Texas Roadside Triage

***

***Architect inherits S5 (5 risks, 5 guardrails, HITL boundary at 0.6 confidence) and S3 (Capacity-embedded engineering for 90 days, Talent amber).***

***Architecture Agent fires. Output:***

- ***Business blueprint: 6 swim-lane steps from "Member calls" to "Member sees ETA." Confidence check at step 4 routes < 0.6 to human lane.***
- ***Agents: Triage NLU (reuse — AAA Washington pattern), VIN lookup (reuse — Capacity federation agent), Dispatch orchestrator (build — 3 weeks), Confidence-gated handoff (extend — Washington + Round Rock SLA), Hazard broadcast §545.157 (build — 1 week, Texas-specific).***
- ***Tools: Capacity Virtual Agent, DXC VIN/Eligibility, Amazon Lex + AWS Connect (all reuse); AAR Network API (extend — needs Round Rock branch credentials).***
- ***Models: GPT-4o-mini ($/classification), Claude Sonnet 4.6 ($$/reasoning), Capacity in-house (orchestration). All Texas-region residency.***
- ***Reuse percentage: 60%. Above the 50% bar.***
- ***Gaps: Dispatch orchestrator (build, pilot-scope), Hazard broadcast (build, pilot-scope), Round Rock eval suite (build, S9 scope).***

***Digital partner reviews. Three challenges:***

1. ***"Why GPT-4o-mini for classification when Capacity has its own in-house classifier?" Architect: "Capacity's classifier doesn't expose probabilities for confidence gating. GPT-4o-mini gives us the threshold we need for HITL routing." Partner accepts; documents in rationale.***

2. ***"AAR Network API extension — what's the cost?" Architect: "API itself is free for federation members; the engineering is in the integration. ~2 weeks." Partner says: "Flag it as a build, not extend — the workspace shouldn't treat a 2-week engineering job as 'extend.'" Architect updates.***

3. ***"Where's the audit log layer?" Architect: "It's in the HITL guardrail line." Partner: "An audit log is its own data-layer concern. Add it explicitly to data flow." Architect adds: every triage decision writes to an immutable log in S3 (AWS), retained 90 days, queryable for compliance review.***

***Architect clicks "Mark build complete ✓." Workflow advances to /design/context.***

***

---

## Critical files

- **Surface:** `app/(workspace)/design/build/page.tsx`
- **Agent:** `architecture` in `lib/agent-prompts.ts`
- **Registry:** `lib/registry-data.ts` (REGISTRY_AGENTS, REGISTRY_TOOLS, REGISTRY_MODELS)
- **Persistence:** `ws.draft.{caseId}.build`
- **Build Canvas:** 🔮 future — drag/drop assembly from registry is described in `adapteam-workspace-prd.md` §7.3.2 and §9.5 but not yet implemented

---

## A note on what "architecture" means at MBB

In the firm's tradition, architecture is not a deliverable to engineering; it is a *decision* about what the client buys and what the client builds. The deck does not show wiring diagrams. The deck shows the choices.

If the client's CTO asks "where's the wiring?" — the answer is "S9 prototype proves the wiring works; S10 PRD documents it; the firm doesn't ship engineering specs that decay before the engineers see them."

That discipline keeps S6 partner-grade and prevents the architect from drifting into engineering manager.
