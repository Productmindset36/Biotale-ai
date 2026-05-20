# S5 — Govern (Risk, Compliance, Registry)

**Arc:** Shape (Design)
**Owner (RACI):** Risk partner (R + A) · Engagement partner (informed)
**Time:** 2–3 days, Week 2
**Workspace route:** `/design/govern`
**Agent:** `govern` (see `lib/agent-prompts.ts`)
**Status:** ✅ Shipped (AgentPanel stub with full output schema; risk register + guardrails rendered)

---

## 1. The consultant's intent

S5 is the risk partner's review before architecture work begins. Three artifacts get produced and signed:

1. **Compliance plan** — what regulatory steps the case must clear before deployment
2. **Risk register** — categorised likelihood × impact, with owners and mitigations
3. **Guardrail list** — the runtime rules the architecture (S6) must enforce

The Step ends with a single yes/no: *"Does this case pass the firm's risk pipeline AND the client's compliance regime?"* If no, the case either re-scopes or rolls back to S3 to translate the gap.

**The moment-of-truth question this Step answers:** *"Will this be defensible to the regulator, the General Counsel, and the client's CCO?"*

S5 is the most underrated Step. Cases that skip a real S5 review are the cases that get pulled from production six months in.

---

## 2. Inputs

**From the consultant (manual):**

- S3 red/amber dimensions, especially regulatory and culture
- The client's known regulatory exposures from S1 (OCC letter, GLBA letter, state-specific compliance regimes)
- Partner's prior-engagement memory — *"in the Cleveland case, the residency question was decisive — check it here"*
- The firm's Responsible AI standards (the practice's internal bar for AI-system risk)

**From the system (auto-pulled):**

- AI Registry duplicate check (semantic similarity vs all existing cases) — see PRD §9.4
- Sector regulatory pattern library (GDPR / FCA / OCC / SR 11-7 / EU AI Act / Basel III as applicable)
- Prior guardrail patterns from comparable cases in the registry

---

## 3. AI behaviour

**Govern Agent system prompt:**

> *Produce a governance plan for the use case. Output: registry match check (boolean + similarity %), compliance checklist (step / owner / regulation / status), risk register (likelihood × impact × mitigation), guardrail recommendations (name / rule / enforcement layer), data residency posture, human-in-the-loop boundary. Output strict JSON. Flag any item the case cannot satisfy without re-scope.*

**Output schema:**

```ts
type GovernResult = {
  registryMatch:       { found: boolean; similarity: number; matchId?: string };
  complianceChecklist: Array<{ step: string; owner: string; regulation: string; status: "pending" | "in_review" | "approved" | "blocked" }>;
  risks: Array<{
    risk:        string;
    likelihood:  "low" | "medium" | "high";
    impact:      "low" | "medium" | "high";
    mitigation:  string;
    owner:       string;
  }>;
  guardrails: Array<{
    name:        string;
    rule:        string;
    enforcement: "model_layer" | "tool_layer" | "human_in_the_loop" | "data_layer";
  }>;
  dataResidency:    string;
  humanInTheLoop:   string;
};
```

**Where AI stops:**

- The agent never accepts a risk on the client's behalf. Risk acceptance is human (owner-named, signed).
- The agent flags potential regulatory misalignment but does not interpret regulation — that's the risk partner.
- Guardrail recommendations are starting points; the architecture partner (S6) decides enforcement layer.

---

## 4. Irreducibly human decisions

| # | Decision | Consequence of getting it wrong |
|---|---|---|
| 1 | Which risks the client accepts vs which must be mitigated | A risk accepted by the case team but not the client's CCO surfaces as a blocker in week 5. |
| 2 | Guardrail priority — what's required for pilot vs full deployment | All-or-nothing guardrails kill the pilot. Pilot-only guardrails create false confidence. |
| 3 | HITL boundary — where AI stops, the human reviews | Too restrictive: no productivity gain. Too permissive: regulator catches it. The line must be defensible. |
| 4 | Data residency posture | Cross-jurisdiction routing is the most common deployment blocker. If unresolved, S5 is not done. |
| 5 | Whether to surface a "won't satisfy" item now or fight it later | Hiding a non-satisfiable item is the #1 cause of engagement collapse in Week 5. Surface now or surface in the deck appendix — never bury. |
| 6 | Registry match — extend an existing case or start fresh | Extending preserves prior approvals but inherits prior constraints. Fresh case requires re-litigating settled questions. |

---

## 5. Output artifact

**Internal data structure:** `GovernResult` typed above, persisted at `ws.draft.{caseId}.govern`.

**Client-facing presentation form:**

Three deck pages.

**Page A — compliance posture (one-page summary)**

```
┌─────────────────────────────────────────────────────────────────┐
│  COMPLIANCE POSTURE — AUTONOMOUS ROADSIDE TRIAGE                │
│                                                                 │
│  TEXAS §545.157   Tailwind  ✓ Aligned · hazard broadcast       │
│  PCI-DSS          Required  ✓ Tokenized via AWS Connect        │
│  GLBA             Required  ✓ No member data sharing in scope  │
│  NIST AI RMF      Tailwind  ✓ HITL boundary documented         │
│                                                                 │
│  DATA RESIDENCY   US-only, Texas + Virginia AWS regions         │
│  HITL BOUNDARY    Triage decisions <0.6 confidence escalate     │
│                   to human dispatcher                            │
└─────────────────────────────────────────────────────────────────┘
```

**Page B — risk register (top risks only, max 5)**

```
              Likelihood   Impact   Mitigation                  Owner
  Wrong VIN        Medium    High    DXC voice 80%+ validation;  Dispatch
                                     human re-confirm <0.6 conf  Lead
  Sponsor exit     Medium    High    Backup sponsor named (AAA   Engagement
                                     Texas VP); transfer protocol Partner
  Cross-club       Low       High    Round Rock-only pilot       Risk
  data leak                          scope; federation API gate  Partner
```

**Page C — guardrails (the runtime contract for S6)**

```
  CONFIDENCE THRESHOLD     <0.6 → handoff to human           model_layer
  PAYMENT TOKENIZATION     All voice payments via Connect    data_layer
  PII RETENTION            Member data ≤90 days post-call    data_layer
  HAZARD BROADCAST         §545.157-compliant alert pattern  tool_layer
  AUDIT LOG                Every decision logged with ts     human_in_loop
```

---

## 6. Quality bar — partner-grade checks

- [ ] Registry duplicate check executed; result documented
- [ ] At least one compliance step is "approved," and any "blocked" step has an explicit escalation path
- [ ] Risk register has ≥ 3 risks; no risk is "low/low" (low/low risks are noise, not risks)
- [ ] Every risk has a named owner — not "TBD," not "engagement team"
- [ ] Every guardrail has an enforcement layer; the architecture partner has been told what's coming
- [ ] HITL boundary is described in one sentence and is testable
- [ ] Data residency posture is unambiguous (specific regions/jurisdictions)
- [ ] Risk partner has personally signed off
- [ ] At least one risk reflects an S3 amber/red dimension

---

## 7. Frameworks woven in

| Framework | Why it fits this moment |
|---|---|
| **ISO 31000 risk taxonomy** | Risk identification categories (strategic / operational / financial / compliance / reputational) — the register uses these as the spine. |
| **Likelihood × Impact 3×3 matrix** | The risk grid every CCO already recognises; reduces explanation overhead. |
| **NIST AI Risk Management Framework** | The HITL boundary + audit log requirements are NIST-aligned; the client's CRO can map to their own NIST posture. |
| **McKinsey Responsible AI maturity model** | The guardrails section maps to the McKinsey RAI pillars (governance / fairness / robustness / security). |
| **The firm's AI Registry** | The duplicate check is more than a search — it's an explicit signal that the firm is reusing approval work, not re-litigating it. |

---

## 8. Anti-patterns

**1. Risks without owners.** *Register lists 7 risks; 5 have "engagement team" as owner. Risk partner signs anyway. Week 5: a risk surfaces; nobody owns it; deck cracks.* What to do instead: every risk has a *person* as owner. If you can't name a person, the risk has no owner — re-write or remove.

**2. Guardrails without enforcement layer.** *List: "Bias monitoring, fairness checks, transparency." None say *where* in the stack the rule lives. S6 architecture has nothing to wire.* What to do instead: every guardrail names a layer (model / tool / data / HITL). If no layer fits, the guardrail isn't real — re-scope.

**3. Generic regulatory map missing the client's specific exposure.** *Map shows GDPR + SOC2 + GLBA. Doesn't mention the OCC letter the client received last quarter.* What to do instead: re-read S1's regulatory bullets before publishing S5. Every named client exposure appears in the compliance checklist.

**4. Pretending HITL solves everything.** *Risk register response to every concern: "HITL review." HITL becomes the catch-all. When the volume hits scale, HITL collapses.* What to do instead: HITL is a real cost — model it in S7. If the case requires HITL on > 30% of decisions, the use case isn't an AI use case; it's a triage tool.

**5. Skipping the registry duplicate check.** *Senior associate doesn't run the check. Same case was approved 18 months ago for AAA Washington. The firm just paid to re-litigate.* What to do instead: registry check is the first action in S5, not the last. If a match is found, decide upfront whether to extend or branch.

---

## Transition out

S5 is complete when:

1. Compliance posture slide is final and signed by risk partner
2. Risk register has ≥ 3 named-owner risks with mitigations
3. Guardrail list is handed off to S6 architect with enforcement layers
4. Data residency + HITL boundary are unambiguous
5. AI Registry duplicate check is documented
6. Workspace "Mark govern complete ✓" is clicked

**Next Step:** S6 (Solution architecture). Guardrails become architectural constraints; HITL boundary shapes the swim-lane diagram.

---

## Example walkthrough — AAA Texas Roadside Triage

***

***Risk partner reviews S3 (Culture red, Sponsor red, Talent amber) and S4 (NPV $12.4M, payback 5mo, score 92).***

***Govern Agent fires. Output:***

- ***Registry match: similarity 78% to `uc_aaa_field_service_v1` (Predictive Field Service) — flagged for extension consideration but kept separate.***
- ***Compliance checklist (5 items): PCI-DSS (approved via AWS Connect tokenization), Texas §545.157 (approved, alignment confirmed), GLBA (approved, member data not in scope for triage), NIST AI RMF (in_review pending HITL doc), AAA Inc federation data policy (pending).***
- ***Risk register: 5 risks. Top three: wrong-VIN dispatch (medium/high, dispatch lead owns), sponsor exit (medium/high, engagement partner owns — reflects S3 red), cross-club data leak (low/high, risk partner owns).***
- ***Guardrails: confidence threshold (model_layer), payment tokenization (data_layer), PII retention 90d (data_layer), §545.157 hazard broadcast pattern (tool_layer), audit log (HITL).***
- ***Data residency: US-only, Texas + Virginia AWS regions.***
- ***HITL boundary: triage decisions with confidence < 0.6 escalate to human dispatcher; payment confirmations always require voice-print confirmation.***

***Risk partner challenges:***

1. ***"Cross-club data leak is listed low likelihood. The 2019 incident makes that medium." Senior associate raises to medium/high; mitigation strengthened with explicit federation API gate.***

2. ***"AAA Inc federation data policy is *pending*. We can't ship pilot if pending. Escalate now." Partner emails AAA Inc legal directly; gets a 72-hour turnaround commitment. Status updated to in_review with an owner (AAA Inc Director of Federation Governance).***

3. ***"Where's the bias risk? Voice recognition has documented racial bias." Senior associate adds: voice recognition bias risk (medium/medium, model-layer mitigation via DXC's stated 80%+ first-attempt accuracy + escalation-to-human pattern + ongoing eval). Risk partner accepts.***

***Risk partner signs. Senior associate clicks "Mark govern complete ✓." Workflow advances to /design/build.***

***

---

## Critical files

- **Surface:** `app/(workspace)/design/govern/page.tsx`
- **Agent:** `govern` in `lib/agent-prompts.ts`
- **Persistence:** `ws.draft.{caseId}.govern`
- **Reads from:** `getDraft("discover")` for regulatory signals; should also read from S3 Match output once it ships
- **Registry duplicate check:** would query `lib/registry-data.ts` + use case repository; currently stubbed in agent output

---

## A note on the risk partner's standing

S5 is the only Step where a *risk partner* is the named owner. This is deliberate. The risk partner does not run the engagement; they exist as a gate.

When a risk partner says "we cannot ship this case as scoped," the engagement partner has two options: re-scope to satisfy the risk, or escalate to the practice lead for a written exception. There is no third option that involves shipping anyway.

Engagement partners who shop for a friendlier risk read are the engagement partners whose cases get pulled in Year 2. Practice culture matters.
