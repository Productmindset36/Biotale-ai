# S9 — Prototype

**Arc:** Ship (Execute)
**Owner (RACI):** Senior associate (R) · Architect (A) · Risk partner (informed)
**Time:** 1 week, Week 4
**Workspace route:** `/execute/prototype`
**Agent:** No backend agent — this is a *local workbench*, see `lib/workspace-state.ts:WORKSPACE_PHASES`
**Status:** 🟡 Partial. Working prompt editor + eval runner + pass-rate gate against hard-coded test suite. Real-data eval upload is ⬜ planned.

---

## 1. The consultant's intent

S9 is the pilot before the deck. The recommendation in S4 was a financial bet. The architecture in S6 was a design call. S9 *proves the bet runs*. Before S10 produces the PRD, the team must have evidence — running prototype, eval-passing prompts, performance data — that the recommendation will hold in production.

S9 is the only Step where the engagement leaves the deck and touches working software. That makes it the Step most likely to surface a hidden assumption: a prompt that doesn't generalise, a latency target that's wrong, a confidence threshold that produces too much HITL volume.

**The moment-of-truth question this Step answers:** *"Does the architecture from S6 actually work when we put real-shaped inputs through it?"*

If the answer is no, S9 is the cheapest place to discover it. If the answer is yes, S9 is the strongest evidence the engagement has to take into the readout.

---

## 2. Inputs

**From the consultant (manual):**

- A representative test suite — drawn from the client's actual operational data where possible
- Initial system prompts for each agent in the architecture
- Eval criteria derived from S5 guardrails (confidence thresholds) and S7 KPIs (deflection target, AHT target)
- A "what counts as pass" definition signed off by the architect

**From the system (auto-pulled):**

- Architecture from S6 (which agents, which models, which tools)
- Guardrails from S5 (confidence threshold, HITL boundary)
- KPI thresholds from S7 (the targets the prototype must hit)
- Local persistence of prompt versions + run history (`ws.draft.{caseId}.prototype`)

---

## 3. Agent / system behaviour

**No remote agent call.** S9 runs locally in the workbench at `/execute/prototype`.

The workbench provides:

- A prompt editor for the agents from S6
- A test suite — hard-coded for v1 (three sample cases for the AAA Texas case), uploadable for v1.1
- An eval runner that scores each test case on pass/fail/confidence/latency/tokens
- A pass-rate gate — 75% (configurable) must pass before "Mark prototype ready" unlocks
- Persistence of prompt versions + run results across sessions

**Where the system stops:**

- The system runs the eval but never decides the threshold. The architect sets the gate.
- The system surfaces failures but does not auto-rewrite prompts. Iteration is the human's work.
- The system does not call the production model — runs are sandboxed, mock-LLM or local-LLM.

**For v1.1 (planned):** upload client's actual test data; run against the architecture from S6's selected models; produce a real-time performance dashboard.

---

## 4. Irreducibly human decisions

| # | Decision | Consequence of getting it wrong |
|---|---|---|
| 1 | The eval threshold (75% default) | Threshold too low: prototype passes but production fails. Threshold too high: prototype iterates forever, engagement overruns. |
| 2 | Test suite design — what counts as a "real" case | Toy test cases pass but production sees harder distributions. Tests divorced from S1 signals = false confidence. |
| 3 | Which prompts ship (the architect's final prompt set) | Final prompts will be production prompts on Day 1. Lock them at S9, don't expect to tune in production. |
| 4 | What flagged tech risks make the S10 deck | Hidden risks blow up post-deployment. Flagged risks frame the partner's commitment honestly. |
| 5 | When to declare prototype done | Stopping too early: weak evidence. Iterating too long: no S10 time. Time-box hard. |
| 6 | Whether a failing case is "edge" or "core" | Edge cases get HITL; core cases drive prompt iteration. Mis-categorising means iterating on cases that should escalate. |

---

## 5. Output artifact

**Internal data structure:** prototype state in `ws.draft.{caseId}.prototype`:

```ts
type PrototypeState = {
  systemPrompts:  Record<string, string>;          // agentName → prompt
  testSuite:      Array<TestCase>;
  runs: Array<{
    timestamp:   number;
    promptVersion: string;
    results: Array<{
      caseId:        string;
      pass:          boolean;
      confidence:    number;
      latencyMs:     number;
      tokensIn:      number;
      tokensOut:     number;
      reason?:       string;
    }>;
    passRate:    number;       // 0-100
  }>;
  ready:          boolean;     // true when passRate >= threshold AND architect-signed
};
```

**Client-facing presentation form:**

One slide in the S10 deck.

```
┌─────────────────────────────────────────────────────────────────┐
│  PROTOTYPE VALIDATION                                            │
│                                                                  │
│  TEST CASES        12 representative scenarios                  │
│  PASS RATE         84% (above 75% gate)                          │
│  AVG LATENCY       1.2s (under 2s SLA)                          │
│  AVG CONFIDENCE    0.81 (above 0.6 HITL threshold)               │
│                                                                  │
│  FAILED CASES      2 of 12                                       │
│   · Heat-wave spike scenario (HITL escalation correct)           │
│   · Spanish-language member call (model upgrade needed S10)      │
│                                                                  │
│  RECOMMENDATION    Approve for 90-day Round Rock pilot           │
│                    with Spanish-language as Sprint 2 scope       │
└─────────────────────────────────────────────────────────────────┘
```

---

## 6. Quality bar — partner-grade checks

- [ ] Test suite has ≥ 10 cases (small enough to iterate; large enough to be evidence)
- [ ] Pass rate ≥ 75% (or the architect's documented alternative)
- [ ] Failed cases are categorised (edge / core / vendor-issue / out-of-scope)
- [ ] Latency targets from S7 are validated, not assumed
- [ ] Confidence distribution shows < 25% in the HITL zone (else the operating model's HITL volume is wrong)
- [ ] Token costs from the runs reconcile with S7's LLM API cost line
- [ ] Architect has signed off on the final prompt set
- [ ] Prototype state is persisted (so the next consultant on this case has the prompt versions + run history)

---

## 7. Frameworks woven in

| Framework | Why it fits this moment |
|---|---|
| **Lean startup MVP discipline** | The smallest workable evidence before commitment. S9 is a literal MVP. |
| **A/B test against the as-is baseline** | Prototype results compared to manual baseline from S1 — *deflection 60% vs status-quo 0%*. The delta makes the case. |
| **Eval-driven prompt engineering** | Eval criteria set first, prompts iterated against them — not the other way round. |
| **Time-box discipline** | Practice rule: S9 is 1 week. If you can't show 75% pass at week-close, the architecture is wrong; rerun S6, not S9. |
| **Failure-mode taxonomy** | Failed cases are categorised — edge / core / vendor / scope. This shapes the S10 risk language and the operating model's HITL scope. |

---

## 8. Anti-patterns

**1. Toy test suite divorced from client volume.** *Test suite is 3 cases the architect wrote. Pass rate 100%. Production sees 2.4M cases/yr with a long tail of weird inputs.* What to do instead: test suite is sampled from client data, sized ≥ 10, includes intentional edge cases (low confidence, language variants, partial inputs).

**2. Pass-rate gaming.** *Test set tuned to pass. Architect knew the cases would work because they wrote them.* What to do instead: blind test set — written by associate, run by architect. Architect doesn't pre-see the cases.

**3. Skipping prototype to ship a deck.** *Engagement is behind. Partner skips S9 to make the S10 readout. PRD ships without prototype evidence. Six months later the architecture's hidden assumption is the production blocker.* What to do instead: never skip S9. If time is tight, narrow test suite scope, not the Step itself.

**4. Iterating prompts instead of architecture.** *Pass rate stuck at 60%. Senior associate keeps tweaking the prompts. Real problem: S6 picked the wrong model for the use case.* What to do instead: if iteration > 3 prompt cycles without reaching threshold, escalate to architect — the architecture may be wrong, not the prompts.

**5. Hidden cost reveal.** *Runs use frontier model. Token cost per case is 3× S7's assumption. Prototype passes but the financial case breaks.* What to do instead: run the prototype against the model tier S7 budgeted for. If a higher tier is required to pass, that's a finding — surface it now.

---

## Transition out

S9 is complete when:

1. Test suite is final and signed by architect
2. Pass rate ≥ threshold (default 75%)
3. Failed cases are categorised
4. Performance reconciles with S7's KPI targets (latency, confidence, cost)
5. Architect has signed the final prompt set
6. Workspace "Mark prototype ready for Solution" button is unlocked and clicked

**Next Step:** S10 (Solution PRD + handoff). The prototype state becomes evidence in the PRD; the failed cases become risks in the project plan; the prompts become the engineering handoff.

---

## Example walkthrough — AAA Texas Roadside Triage

***

***Senior associate inherits S6 architecture (5 agents — Triage NLU, VIN lookup, Dispatch orchestrator, Confidence-gated handoff, Hazard broadcast) and S7 targets (deflection ≥ 60%, AHT ≤ 4 min, confidence-gated escalation ≤ 25%).***

***Builds a test suite of 12 representative scenarios:***
- ***3 standard battery-jump cases***
- ***2 tow-required cases (clear distress)***
- ***2 ambiguous-location cases (low GPS confidence)***
- ***1 Texas heat-wave spike scenario (high concurrency)***
- ***1 Spanish-language member call***
- ***2 partial-input cases (member couldn't recall VIN)***
- ***1 fraud-pattern case (member calling 3× in a week)***

***Initial run: pass rate 67%. Below the 75% gate. Failures:***
- ***Heat-wave: orchestrator routed correctly but HITL queue overflowed in simulation. **Edge case — correct behaviour, surfaces operating-model concern.****
- ***Spanish-language: triage NLU defaulted to English path. **Core case — prompt does not handle.****
- ***Partial-VIN: DXC lookup returned null, orchestrator threw. **Core case — error handling missing.****
- ***Fraud pattern: not detected; cleared as new case. **Out-of-scope for v1 — defer to S10 future-phase.****

***Senior associate iterates prompts for Spanish-language and partial-VIN. Adds a graceful-fallback prompt for the orchestrator. Run 2: pass rate 84%. Above gate.***

***Architect reviews. Two notes:***

1. ***Spanish-language is now passing but the team used Claude Sonnet (more multilingual) for that path. Cost line in S7 was modelled on GPT-4o-mini. Architect recalculates: ~12% of member calls are Spanish-language in Round Rock. Annual delta ~$8K. Below tolerance, documented.***

2. ***Heat-wave failure is a real finding. HITL capacity in S7 assumed steady-state escalation rate ~25%. Simulation showed spike-day rate ~45%. Architect briefs op-strat partner to adjust S7 operating model — Capacity surge support tier needed for July–August. Op-strat partner accepts; S7 updated retroactively.***

***Senior associate clicks "Mark prototype ready for Solution." Workflow advances to /execute/solution.***

***Prototype state — final prompts, run history, failed case categorisation — persisted as evidence for S10's deck and PRD.***

***

---

## Critical files

- **Surface:** `app/(workspace)/execute/prototype/page.tsx`
- **Persistence:** `ws.draft.{caseId}.prototype`
- **Reads from:** S6 architecture (agent definitions), S5 guardrails, S7 KPI thresholds
- **No agent call:** prototype is local / sandbox; v1.1 will add real-LLM eval against uploaded client data
- **Ready gate:** 75% pass rate (line 147 in current implementation) unlocks the "Mark prototype ready" CTA

---

## A note on the time-box

S9 is the most common Step where engagements blow their schedule. The temptation is always to "iterate one more round." Practice rule: **one week, not two.**

If a prototype can't reach 75% pass in one week, the cause is almost never "we need more prompt iteration." The cause is usually:

- **Wrong model tier** (re-do S6 model selection)
- **Wrong test suite** (re-do S1's signal extraction)
- **Wrong architecture** (re-do S6 swim-lane)

Escalating back to a prior Step is *cheaper* than spending Week 5 still in S9. Partners who run a clean S9 are partners who keep their engagements on schedule.
