# S4 — Build the Investment Case

**Arc:** Sense (Plan)
**Owner (RACI):** Senior associate (R) · Partner (A) · Client CFO (sign-off)
**Time:** 3 days, Week 2
**Workspace route:** `/plan/invest`
**Agent:** `invest` (see `lib/agent-prompts.ts`)
**Status:** ✅ Shipped. Financial model, 6-dim score, sensitivity, repository view all live. CTA routes to `/design/govern` on completion.

---

## 1. The consultant's intent

S4 is the board-ready financial moment. By the end of this Step, the partner can walk into the client's CFO and answer six questions cold:

1. What does Year 1 save us?
2. When do we break even?
3. What's the NPV in our terms?
4. What's the IRR vs our cost of capital?
5. What's the downside if it half-works?
6. Why is this the right bet vs the other things on our list?

If any of the six requires a "let me get back to you," S4 is not done.

**The moment-of-truth question this Step answers:** *"Is this case the best use of the client's capital this year — and can we defend that claim against everything else on their portfolio?"*

The deliverable is the 3-page financial spread plus the 6-dimension scorecard plus a one-paragraph recommendation that the CFO can paste into their board memo.

---

## 2. Inputs

**From the consultant (manual):**

- S3 translated playbook — every amber/red dimension shifts an assumption
- Client's own benchmarks (last year's actuals, cost of capital, hurdle rates)
- Partner's calibration on the assumption ranges — *"3-year discount rate at 12% for this client, not the firm's default 10%"*
- The portfolio context — what else the client is considering (the implicit 6-dim ranking compares this case to alternatives)

**From the system (auto-pulled):**

- S1 signals (volume, cost, headcount, regulatory)
- S2 benchmarks (peer deflection rates, payback ranges, vendor pricing where known)
- Prior cases in the AI Registry repository — used for ranking comparison
- Default 6-dim weights from the practice: Financial Return 25 · Strategic Alignment 20 · Feasibility 20 · Readiness 15 · Risk 10 · Urgency 10

---

## 3. AI behaviour

**Invest Agent system prompt** (from `lib/agent-prompts.ts`):

> *Produce a 3-year financial model from the use case signals + market research. Output: Year-1 gross savings (volume × case cost × automation rate), labor cost avoidance (FTE × deflection), error reduction value (rework rate × correction cost × volume), implementation cost (scoped by complexity), NPV (3-year, 12% discount), IRR, payback months. Add 6-dimension weighted score per practice defaults. Provide best/base/worst sensitivity scenarios. Write a 1-paragraph recommendation. Output strict JSON.*

**Output schema:**

```ts
type InvestResult = {
  financials: {
    yr1Savings:        number;
    laborAvoidance:    number;
    errorReduction:    number;
    implementationCost: number;
    npv3yr:            number;
    irr:               number;     // %
    paybackMonths:     number;
  };
  score: {
    total:             number;     // 0-100
    financialReturn:   number;     // 0-100
    strategicAlignment: number;
    feasibility:       number;
    readiness:         number;
    risk:              number;
    urgency:           number;
  };
  sensitivity: Array<{
    scenario: "best" | "base" | "worst" | string;
    npv:      number;
    payback:  number;
  }>;
  recommendation: string;          // 1 paragraph, partner can rewrite
};
```

**Where AI stops:**

- The agent never writes the *final* recommendation. The agent's paragraph is a starting point; the partner rewrites it.
- The agent's sensitivity defaults assume +/- 20% on key drivers; the partner sets actual ranges based on S3's amber/red dimensions.
- The 6-dim score weights are firm defaults; if the client uses a different weighting (e.g., their CIO weights Feasibility 40%), the partner overrides.

---

## 4. Irreducibly human decisions

| # | Decision | Consequence of getting it wrong |
|---|---|---|
| 1 | The assumption ranges — what's the +/- on case cost, deflection rate, ramp time | Tight ranges look confident but become indefensible. Wide ranges look honest but slow the decision. Calibrate against S3 dimension colours. |
| 2 | Which sensitivity scenarios make the deck | Best/base/worst is the default. If the case has one dominant risk, replace "best" with a single-driver sensitivity on that risk. |
| 3 | The recommendation paragraph | This is the line the CFO reads. If it hedges, the case dies. Partner owns the words. |
| 4 | The score weights | Defaults work for 80% of cases. For a regulated client, Feasibility might weight 30% instead of 20%. Adjust before publishing the score. |
| 5 | The implementation cost — internal estimate or external (vendor) quote? | Internal estimates are biased low. Vendor quotes are biased high. Use both, document the spread. |
| 6 | The "what else is on the portfolio" comparison | If the client has 5 other AI cases under consideration, S4 must position this case against them. Partner judgement, not associate work. |
| 7 | Whether to surface the worst-case openly | Hiding the worst-case is the surest way to lose CFO trust in Q3. Surface it in deck appendix; reference it in the recommendation paragraph. |

---

## 5. Output artifact

**Internal data structure:** `InvestResult` (typed above), persisted at `ws.draft.{caseId}.invest`.

**Client-facing presentation form:**

Three deck pages.

**Page A — the financial summary**

```
┌───────────────────────────────────────────────────────────────┐
│  AUTONOMOUS ROADSIDE TRIAGE — INVESTMENT CASE                 │
│                                                               │
│  YEAR-1 SAVINGS    $4.7M       │  PAYBACK       5 months     │
│  3-YR NPV          $12.4M      │  IRR           218%         │
│  IMPLEMENTATION    $1.8M       │  SCORE         92 / 100     │
│                                                               │
│  RECOMMENDATION                                               │
│  Approve for 90-day Round Rock pilot, $0.4M scoped budget,    │
│  with Q2 federation-share decision gated on pilot outcomes.   │
└───────────────────────────────────────────────────────────────┘
```

**Page B — the sensitivity**

```
              NPV          PAYBACK     ASSUMPTIONS
  Best       $18.2M        3 months    Deflection 75%, ramp Q1
  Base       $12.4M        5 months    Deflection 66%, ramp Q2
  Worst      $4.8M         11 months   Deflection 45%, ramp Q3
              ▲                         ▲
              Floor still positive      Worst case still pays back inside Yr 1
```

**Page C — the 6-dimension scorecard**

```
              Score    Weight    Contribution
  Financial    95       25%      23.8
  Strategic    90       20%      18.0
  Feasibility  92       20%      18.4
  Readiness    85       15%      12.8
  Risk         82       10%       8.2
  Urgency      96       10%       9.6
  ─────────────────────────────────────────
  TOTAL                          90.8 → 92
```

---

## 6. Quality bar — partner-grade checks

If any answer is **no**, the Step is not done.

- [ ] NPV calc shows positive in **all three sensitivity scenarios** (if worst is negative, recommendation must change)
- [ ] Payback < 12 months in base scenario (otherwise re-scope)
- [ ] IRR > client's hurdle rate (default 15% if not provided)
- [ ] Implementation cost has both internal estimate and vendor quote (or documented why one is missing)
- [ ] 6-dim score has no inflated dimensions (any 95+ requires explicit defence)
- [ ] Recommendation paragraph is ≤ 50 words and contains one explicit verb of action
- [ ] Sensitivity scenarios reflect S3 amber/red dimensions (no "best case ignores red dimensions")
- [ ] Portfolio comparison exists (even if it's "no other cases on the portfolio currently")
- [ ] CFO sign-off path is named (which exec writes the board memo)
- [ ] Partner has personally rewritten the recommendation paragraph

---

## 7. Frameworks woven in

| Framework | Why it fits this moment |
|---|---|
| **McKinsey Three Horizons** | The recommendation paragraph names the Horizon — H1 (deploy now), H2 (build readiness for 2027), or H3 (option on future capability). |
| **Forrester TEI (Total Economic Impact)** | The 3-year NPV + ROI defensibility format is borrowed from Forrester's TEI — clients are pre-conditioned to read it. |
| **Real Options theory** | Sensitivity scenarios frame as call options — the upside is the option premium; the worst case is the downside bounded by the implementation cost. |
| **Capital allocation in 6 dimensions** | The 6-dim score is a balanced-scorecard cousin — captures Financial + Strategic + Operational + Risk on one number. |
| **BCG Spend Curve** | Implementation cost vs Yr-1 savings as a payback curve — if the curve doesn't show a clear floor inside 12 months, re-scope. |

---

## 8. Anti-patterns

**1. Best-case-only sensitivity.** *Senior associate runs the model with optimistic assumptions, calls it "base." Then runs a "worst" 10% below that. CFO sees the spread is too narrow, smells engineering.* What to do instead: the spread between best and worst must be wide enough that the partner is willing to walk into the steering committee at the worst case and defend the recommendation.

**2. Ignoring the implementation cost.** *Yr-1 savings dominate the headline. Implementation cost gets a small line. CFO does the math and finds Yr-1 net is half what the deck claims.* What to do instead: Yr-1 net (savings minus implementation) is the headline, not gross savings. Lead with payback months, not Yr-1 savings.

**3. Scoring inflation.** *Every dimension scores 85+. Total comes to 91. Partner doesn't push back. Client looks at the score and disbelieves it — nothing in real life is 91/100 across six dimensions.* What to do instead: at least one dimension should score < 80. If S3 produced red dimensions, the corresponding score dimension reflects them (Feasibility or Risk usually).

**4. Recommendation that hedges on the actual recommendation.** *"We recommend the client consider piloting…" — the recommendation doesn't recommend anything.* What to do instead: the recommendation has a verb of action and a scope. *"Approve the 90-day Round Rock pilot at $0.4M scope; gate federation share on pilot outcomes."* The CFO can act on that. They cannot act on "consider piloting."

**5. Portfolio-blind ranking.** *S4 deck claims score 92 in absolute terms. CFO asks: "we have three other AI cases at scores 88, 89, 91. Why this one?" Partner has no answer.* What to do instead: every S4 deck has a slide (or appendix) showing where this case ranks against the client's known portfolio — even if the ranking is informal.

---

## Transition out

S4 is complete when:

1. Financial summary slide is final, with NPV/IRR/payback/Yr-1 numbers
2. Sensitivity slide exists with at least three scenarios reflecting S3 dimensions
3. 6-dim scorecard exists with documented weights
4. Recommendation paragraph is partner-written and ≤ 50 words
5. Portfolio comparison is documented
6. Workspace "Mark invest complete ✓" is clicked (auto-routes to `/design/govern`)
7. CFO sign-off path is identified — name of the exec who will carry it to the board

**Next Step:** S5 (Govern). The financial case is now in the workspace; risk and compliance review begins in parallel with the start of Shape arc.

---

## Example walkthrough — AAA Texas Roadside Triage

***

***Senior associate inherits S3 output: 9 dimensions, two reds (Culture, Sponsor continuity), four ambers (Talent, Data residency, and two design items), three greens. Translation cards include Capacity-embedded engineering for first 90 days (cost adder).***

***Invest Agent fires. Initial financial model:***

- ***Year-1 gross savings: $4.7M (2.4M calls × $83 × 60% deflection in Yr 1 = $119.5M gross; net of agent + infrastructure cost = $4.7M)***
- ***Wait — that math is wrong. The 60% deflection × $83 CPC × 2.4M calls is $120M gross savings, not $4.7M. Senior associate re-checks: deflection in Yr-1 is ramp-weighted (average 12% across the year as pilot scales from 0% in Jan to 30% in Dec). $83 × 2.4M × 12% = $24M gross. Net of $1.8M implementation + $17.5M vendor + infra + operating = $4.7M net. Confirmed.***
- ***IRR 218% — that's high. Reflects low implementation cost + high deflection arc.***
- ***Payback: 5 months (cumulative net savings cross implementation cost in May of Yr 1).***
- ***NPV (3-yr, 12% discount): $12.4M.***
- ***Score: total 92.***

***Senior associate runs sensitivity:***

- ***Best: deflection 75%, ramp Q1 instead of Q2 → NPV $18.2M, payback 3 months***
- ***Base: deflection 66%, ramp Q2 → NPV $12.4M, payback 5 months***
- ***Worst: deflection 45%, ramp Q3, and adding $400K for Capacity-embedded engineering overage from the Talent amber dimension → NPV $4.8M, payback 11 months***

***Partner reviews. Three challenges:***

1. ***"Worst case still positive. Good. But where is the *culture risk* sensitivity?" Senior associate adds: "Culture-red scenario — Round Rock pilot succeeds but federation share fails due to inter-club governance. Yr-3 NPV drops from $12.4M to $9.1M. Implementation cost unchanged. Still positive but federation upside lost."*** ***Partner: "That's the slide for the steering committee. Lead with it."***

2. ***"Feasibility is 92. We have two reds in S3. Why isn't Feasibility lower?" Senior associate: "The reds are Culture and Sponsor — Feasibility is technology. Capacity is federation-deployed; DXC is mature; AWS Connect is GA. Feasibility 92 reflects technology, not adoption." Partner accepts the reasoning, but rewrites the score's defence line in the deck.***

3. ***Recommendation paragraph (agent draft): "We recommend AAA Texas pursue the autonomous roadside triage use case based on strong financial returns, federation-proven technology, and favourable regulatory tailwinds."*** ***Partner rewrite: "Approve the 90-day Round Rock pilot at $0.4M scope budget. Federation-share decision gated on pilot's Q2 deflection result. NPV holds under all three sensitivity scenarios including culture-risk floor of $9.1M."***

***Portfolio comparison: senior associate pulls Use Case Repository. Round Rock has 6 other cases in the pipeline. Scores: Field Service Scheduling 89, Claims VCA 86, Threat Defense 88, two earlier-stage at 72 and 68. Roadside Triage at 92 is the top, leads on Urgency and Financial Return.***

***Senior associate clicks "Mark invest complete ✓." Workspace routes to `/design/govern`. CFO sign-off path: Sarah Mitchell (CFO) will carry the case to the next quarterly board.***

***

---

## Critical files

- **Surface:** `app/(workspace)/plan/invest/page.tsx`
- **Agent:** `invest` in `lib/agent-prompts.ts`
- **Persistence:** `ws.draft.{caseId}.invest` in localStorage
- **Reads from:** `getDraft("discover")`, `getDraft("research")` — currently raw; should also read from S3 Match output once that surface exists
- **Repository view:** `app/(workspace)/plan/invest/page.tsx` lines 81–103 — pulls from `/api/use-cases` first, falls back to `AAA_CATALOG`
- **Routes onto:** `/design/govern` via `onComplete` callback at line 119

---

## A note on the recommendation paragraph

The recommendation paragraph is the single most-read sentence in the entire engagement. It will end up in the client's board memo, paraphrased on the CEO's monthly call, and back-cited two years later when the deployment underperforms.

Partners spend disproportionate time on this paragraph for a reason. Three things must hold:

1. **Verb of action** — Approve, Pilot, Defer, Reject. Not "consider," not "explore."
2. **Scope** — what's in, what's out, what's gated. The pilot scope or the deployment scope, not both.
3. **Bound** — the worst-case anchor. Tells the CFO the floor. Tells the partner what they're defending in Q3 if Year 1 disappoints.

If the paragraph lacks any of the three, the partner rewrites it. The partner does not delegate this rewrite.
