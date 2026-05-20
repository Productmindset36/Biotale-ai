# S7 — Operating Context (People · Cost · Metrics)

**Arc:** Shape (Design)
**Owner (RACI):** Op-strat partner (R + A) · Client COO (sign-off)
**Time:** 3–4 days, Week 3
**Workspace route:** `/design/context`
**Agent:** `opmodel` (see `lib/agent-prompts.ts`)
**Status:** ✅ Shipped (AgentPanel stub with full TOM rendering — people, costs, metrics, support, improvement loop)

---

## 1. The consultant's intent

S7 is the target operating model (TOM). The op-strat partner answers the operating questions that S4 quietly assumed and S5 quietly delegated:

- **Who runs it in production?**
- **What does it cost steady-state — including the cost of running the AI itself?**
- **What KPIs land on the client's CEO dashboard?**
- **Who carries the pager when it breaks?**
- **How does it get better in Year 2?**

If S4 says the case pays back in 5 months and S7 says it requires 3 net new hires and a separate monitoring team, S4 is wrong. S7 forces S4 to be honest.

**The moment-of-truth question this Step answers:** *"Can the client's organisation actually run this, with the people and budget they have?"*

S7 is the Step that connects strategy to operations. Skipping it produces decks the client cannot execute.

---

## 2. Inputs

**From the consultant (manual):**

- S3 Talent dimension (typically amber for early AI adopters)
- S4 implementation cost (becomes Yr-1 line) and 3-yr P&L (steady-state grounding)
- S5 HITL boundary (becomes FTE driver) and audit log (becomes monitoring cost)
- S6 model cost tiers (the LLM API line in the cost model)
- Client's current org chart (where do these roles live?)
- Partner's read on client culture — *"insource everything" vs "lean on vendor partner"*

**From the system (auto-pulled):**

- Volume signals from S1 (the throughput the operating model must support)
- KPI defaults from sector benchmarks (S2)
- Comparable operating models from prior cases (firm IP)

---

## 3. AI behaviour

**Opmodel Agent system prompt:**

> *Produce a target operating model for the use case. People: roles required in production (role / count / skills / type), redeployment opportunities. Costs: LLM API + infrastructure + personnel + monitoring + governance, Yr-1 vs steady-state. Metrics: production KPIs with threshold and frequency. Support: escalation path, HITL SLA, incident response. Improvement: feedback loop, retraining cadence, eval schedule. Output strict JSON.*

**Output schema:**

```ts
type OpmodelResult = {
  people: Array<{
    role:    string;
    count:   number;
    skills:  string[];
    type:    "new_hire" | "redeploy" | "vendor" | "client_existing";
  }>;
  costs: {
    llmApi:        { yr1: number; steady: number };
    infrastructure:{ yr1: number; steady: number };
    personnel:     { yr1: number; steady: number };
    monitoring:    { yr1: number; steady: number };
    governance:    { yr1: number; steady: number };
    yr1Total:      number;
    steadyState:   number;
  };
  metrics: Array<{
    kpi:        string;
    threshold:  string;
    frequency:  "real_time" | "hourly" | "daily" | "weekly" | "monthly";
  }>;
  support: {
    escalation:        string;
    hitlSla:           string;
    incidentResponse:  string;
  };
  improvement: {
    feedbackLoop:      string;
    retrainingCadence: string;
    evalSchedule:      string;
  };
};
```

**Where AI stops:**

- The agent never decides redeploy vs hire — that's the client's COO decision with partner counsel.
- The agent's cost model is bottoms-up; the partner reconciles with S4's economics.
- KPI thresholds default to sector norms; the partner customises to the client's current baseline.

---

## 4. Irreducibly human decisions

| # | Decision | Consequence of getting it wrong |
|---|---|---|
| 1 | Org structure changes (new team vs distributed responsibility) | New team = political fight, but clear accountability. Distributed = no accountability, slow decisions. |
| 2 | Redeployment vs hire | Hiring is slow + expensive. Redeployment requires honest conversation about which existing roles shrink. |
| 3 | What KPIs land on the client's CEO dashboard | Too few: no executive attention. Too many: dashboard noise. 3–5 KPIs that the CEO will look at weekly. |
| 4 | Who carries the pager at 3am | If the pager owner isn't named, the system is unowned. Production failure becomes a finger-pointing exercise. |
| 5 | Yr-1 lift cost vs steady-state | S4 used steady-state assumptions. If Yr-1 cost is 2× steady-state (it usually is), surface it. |
| 6 | Improvement loop ownership | Improvement that has no owner doesn't happen. Pick a role and a cadence at S7 close. |
| 7 | Vendor support tier (pilot vs production) | Pilot-tier support breaks in production. Plan to upgrade in steady-state. |

---

## 5. Output artifact

**Internal data structure:** `OpmodelResult`, persisted at `ws.draft.{caseId}.context`.

**Client-facing presentation form:**

Three deck pages.

**Page A — the people plan**

```
                                            COUNT    TYPE         SKILLS
  Round Rock dispatch ops lead                1      client       AI-tool fluency
                                                                   (training in S8)
  Capacity-embedded engineer (Yr-1 only)      2      vendor       LLM prompt eng,
                                                                   Capacity admin
  Round Rock dispatcher (existing, retrained) 14     redeploy     Triage handoff
                                                                   workflow
  Federation AI ops liaison                   0.5    client       Quarterly review,
                                                                   federation share

  Net new hires:        0
  Redeployed:          14 (existing dispatcher team)
  Vendor (Yr-1 only):   2
  Vendor (steady):      0
```

**Page B — the cost model (Yr-1 vs steady-state)**

```
                                  YR-1         STEADY-STATE
  LLM API                         $80K         $40K
  Infrastructure (AWS)            $120K        $80K
  Personnel                       $1,400K      $1,400K
  Monitoring                      $60K         $40K
  Governance + risk reviews       $100K        $50K
  ────────────────────────────────────────────────────────
  TOTAL                           $1,760K      $1,610K
                                  ↑
                          Roughly matches S4's $1.8M
                          implementation cost. Steady
                          state is ~$200K/yr ongoing.
```

**Page C — the KPI dashboard**

```
                            THRESHOLD          FREQUENCY        WHO READS
  Deflection rate           ≥ 60%              Daily            Dispatch lead
  Cost-per-Call             ≤ $35              Weekly           CFO + COO
  Avg handle time           ≤ 4 min            Real-time        Dispatch lead
  Confidence < 0.6 escalation ≤ 25%            Hourly           Risk partner
  Member NPS post-call      ≥ 70               Weekly           CRO

  ESCALATION
  Severity 1   <60s response · Capacity 24/7 · pages on-call SRE + Capacity TAM
  Severity 2   <15min        · Round Rock dispatch lead first responder
  Severity 3   Next business day routing

  IMPROVEMENT LOOP
  · Member feedback aggregated weekly · review with Capacity Tues mornings
  · Retraining cadence: quarterly OR if confidence < 0.6 rate trends > 30% over 2 weeks
  · Annual eval against the §545.157 hazard broadcast accuracy bar
```

---

## 6. Quality bar — partner-grade checks

- [ ] Net new hires + redeployments + vendor headcount adds to a complete picture of "who runs this"
- [ ] Yr-1 cost vs steady-state are both documented (no "ongoing cost is the implementation cost" hand-wave)
- [ ] Total cost reconciles to S4's economics (or any divergence is explicitly explained)
- [ ] 3–5 KPIs land on the CEO dashboard — not 12
- [ ] Pager ownership is named: a person or a specific team
- [ ] HITL SLA matches the HITL boundary from S5
- [ ] Improvement loop has an owner and a cadence
- [ ] Vendor support tier is upgraded between Yr-1 (pilot) and steady-state (production), if applicable
- [ ] Org structure change is explicit (new team / distributed / no change)
- [ ] Client COO has reviewed the TOM

---

## 7. Frameworks woven in

| Framework | Why it fits this moment |
|---|---|
| **McKinsey Target Operating Model (TOM)** | The five-pillar structure (People / Process / Cost / Technology / Governance) is the practice's standard TOM frame; this S7 deliverable IS a TOM exhibit. |
| **BCG Operating Model Octopus** | Each of the eight arms (strategy, structure, people, processes, etc.) gets a one-line read in the TOM appendix. |
| **7-S overlay** | Soft-S issues (skills, style, shared values) shape the redeployment plan — culture moves slower than headcount. |
| **ZBB (Zero-Base Budgeting)** | Cost model built bottoms-up, not as a delta to current spend. Each line item justifies itself. |
| **NPS + cost-to-serve** | The two operating metrics every client COO recognises — anchor the KPI dashboard around them. |

---

## 8. Anti-patterns

**1. TOM-with-no-org-chart-change.** *Deck says "operating model." Org chart is unchanged. Roles described are the same roles the client already has.* What to do instead: if the TOM doesn't change the org chart somewhere, it isn't a TOM. Either restructure (named change), redeploy (named people), or hire (named roles).

**2. Steady-state costs that ignore Yr-1 lift.** *Cost model shows steady-state $400K/yr. Implementation cost mentioned vaguely. CFO realises Yr-1 is $1.8M and questions the whole case.* What to do instead: Yr-1 and steady-state both on the page. Honest spread. S4 financials reconciled.

**3. KPIs the client already tracks.** *Dashboard shows "Cost-per-Call." Client has been tracking that for 5 years. Dashboard adds nothing.* What to do instead: at least one KPI is *new visibility* — confidence-gated escalation rate, refinement cycle time, model drift rate. Things the AI use case creates that didn't exist before.

**4. Improvement loop with no owner.** *Improvement section says "we'll retrain quarterly." Doesn't say who. Doesn't say what triggers an off-schedule retrain. By Q2 it hasn't happened.* What to do instead: improvement loop has a named role and a named trigger condition. *"Retraining is owned by the Round Rock dispatch ops lead, triggered quarterly OR when confidence < 0.6 escalation rate trends > 30% for 2 weeks."*

**5. Vendor support tier mismatch.** *Pilot runs on Capacity's free-tier support. Production hits volume; support tickets pile up; vendor TAM is 9-5 business hours; weekend incident causes Member NPS to drop.* What to do instead: vendor support tier is in the cost model. Pilot = standard tier. Production = 24/7 tier with TAM. The cost step-up between Yr-1 and steady-state reflects this.

---

## Transition out

S7 is complete when:

1. People plan is final with named role types (new/redeploy/vendor/existing)
2. Cost model reconciles with S4 financials
3. KPI dashboard has 3–5 metrics with thresholds + frequencies + named reader
4. Pager ownership is named
5. Improvement loop has owner + cadence + trigger
6. Org structure change is explicit
7. Client COO has reviewed
8. Workspace "Mark context complete ✓" is clicked

Once context is marked complete, **all four Design phases are complete** — and per `lib/workspace-state.ts:165`, this unlocks Execute. Sell (S8 — Adopt) has been running in parallel throughout.

**Next Step:** S9 (Prototype). The architecture (S6) + operating constraints (S7) become the prototype's eval criteria.

---

## Example walkthrough — AAA Texas Roadside Triage

***

***Op-strat partner inherits S6 (60% reuse, 5 agents, GPT-4o-mini + Claude Sonnet 4.6 + Capacity in-house) and S5 (HITL at confidence < 0.6, audit log retained 90d).***

***Opmodel Agent fires. Output:***

- ***People: 1 ops lead (existing dispatcher promoted), 2 Capacity-embedded engineers (Yr-1 only — matches S3 amber Talent translation), 14 existing dispatchers redeployed (no headcount change), 0.5 federation AI ops liaison.***
- ***Net new hires: 0. Net headcount change: 0.***
- ***Costs Yr-1: $1.76M (LLM $80K + infra $120K + personnel $1.4M + monitoring $60K + governance $100K). Steady state: $1.61M. Spread $150K reflects Capacity-embedded engineering Yr-1 + vendor support tier upgrade.***
- ***KPIs: deflection rate, CPC, AHT, confidence-gated escalation rate, member NPS.***
- ***Support: 3-tier escalation, Capacity 24/7 for Sev 1.***
- ***Improvement: quarterly retraining + confidence-trigger.***

***Op-strat partner reviews. Three challenges:***

1. ***"Capacity-embedded engineering is two FTE for full Yr-1. That's $400K vendor cost. Is that in S4?" Senior associate cross-checks S4 implementation cost ($1.8M). The two Capacity engineers are inside it but the steady-state cost line shows them dropping out. Reconciliation slide added: Yr-1 includes Capacity embeds; steady-state shifts to internal ops lead.***

2. ***"Member NPS as a KPI is weekly. We're getting real-time call data. Why weekly?" Senior associate: "Weekly because that's the rhythm of the Round Rock branch's exec review. Real-time is dispatcher-facing." Partner: "Make sure the deck distinguishes — operating-team KPIs vs CEO-dashboard KPIs. They're different audiences." Senior associate adds a column: "Who reads."***

3. ***"Federation AI ops liaison at 0.5 FTE — what's their job?" Senior associate: "Quarterly review with AAA Inc + ACE COO; federation share decisioning post-pilot." Partner: "That's the role that connects to S8 (Adopt). Document that explicitly so Adopt's coalition routing knows this role exists." Senior associate updates.***

***Client COO reviews. Approves the no-net-hire structure. Flags one concern: "Dispatchers being redeployed to triage handoff — will dispatchers see this as upskilling or threat?" Partner notes this as an S8 Adopt-stream concern, briefs the Engagement Manager.***

***Senior associate clicks "Mark context complete ✓." Workspace now sees all four Design phases complete (govern + build + context + adopt). `isExecuteUnlocked` returns true. Execute phase available.***

***

---

## Critical files

- **Surface:** `app/(workspace)/design/context/page.tsx`
- **Agent:** `opmodel` in `lib/agent-prompts.ts`
- **Persistence:** `ws.draft.{caseId}.context`
- **Reads from:** `getDraft("discover")` for volume signals + extracted FTE references
- **Phase gate:** completion of context (last of the 4 Design phases) unlocks Execute per `lib/workspace-state.ts:isExecuteUnlocked`

---

## A note on the COO sign-off

Unlike S4 (CFO sign-off) and S5 (Risk Partner sign-off), S7's sign-off is from the *client's COO*, not from a partner inside the firm. This is deliberate.

The COO is the only person who can credibly say "yes, my organisation can run this." If the COO won't sign — or sends a delegate — the case has an adoption risk that S8 must address before the case reaches S10.

A COO sign-off in S7 is the strongest signal the case will actually land. A missing COO sign-off in S7 is the strongest signal the case will be approved on paper and never implemented.
