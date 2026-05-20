# S1 — Capture the Operational Problem

**Arc:** Sense (Plan)
**Owner (RACI):** Senior associate (R) · Partner (A)
**Time:** 90-minute kickoff session + 4 hours synthesis
**Workspace route:** `/plan/discover`
**Agent:** `discover` (see `lib/agent-prompts.ts`)
**Status:** ✅ Shipped end-to-end. Auto-extract works; quadrant placement live; persistence via localStorage at `ws.draft.{caseId}.discover`.

---

## 1. The consultant's intent

S1 is the kickoff interview rendered as workspace state. The senior associate walks out of the first 90-minute session with the client's operational pain encoded as **structured signals**, not prose. By the end of the same day, a partner reviews the extraction, validates the hypothesis cluster, and signs the case ready for S2 research.

The Step ends with a problem statement that a CFO three weeks later could read and say: *"Yes — that's exactly the issue."*

**The moment-of-truth question this Step answers:** *"What is the client actually paying us to solve, in numbers the case team can defend?"*

If the senior associate walks out of S1 with prose that reads like the client's intro paragraph, the Step has failed. Prose is what the client gives you. Signals are what the case team must produce.

---

## 2. Inputs

**From the consultant (manual):**

- Kickoff meeting transcript or detailed notes (time-stamped if possible)
- Any pre-read materials the client sent: org chart, current-state process maps, last quarter's operational metrics, any prior AI/automation attempts (especially the ones that failed)
- The engagement scope letter — what the client signed for vs what they actually want
- Partner's pattern-match notes — *"this sounds like the Cleveland engagement from Q2"*

**From the system (auto-pulled):**

- Discover Agent extracts structured signals on every keystroke (~240ms throttle) — see `app/(workspace)/plan/discover/page.tsx`
- Auto-suggests a quadrant placement (Invest / Moonshot / Harvest / Hold)
- Generates a preliminary financial estimate range
- Renders citations from `lib/aaa-catalog.ts` for any matching sector pattern
- Surfaces "Discovered use cases" — federation peers who have done similar work

---

## 3. AI behaviour

**Discover Agent system prompt** (from `lib/agent-prompts.ts`, summarised):

> *Extract structured signals from the operational problem below and produce a draft use case. Output ONLY valid JSON matching the requested schema. Signals to surface: TAT (turnaround time), volume, case cost, rework rate, regulatory context, headcount signal, investment horizon. Place in BCG-style quadrant (Invest / Moonshot / Harvest / Hold) with one-sentence reasoning. Estimate Year-1 savings range and payback estimate based on signals.*

**Output schema** (typed):

```ts
type DiscoverResult = {
  title:         string;        // a concise use case name
  objective:     string;        // one-sentence
  extractedSignals: Array<{
    tat?:         string;       // e.g. "9.4 min average handle time"
    reworkRate?:  string;
    volume?:      string;       // e.g. "2.4M calls/yr"
    caseCost?:    string;       // e.g. "$83 Cost-per-Call"
    regulatory?:  string[];     // citations
    headcount?:   string;
  }>;
  quadrant:           "Invest" | "Moonshot" | "Harvest" | "Hold";
  quadrantReasoning:  string;
  preliminaryFinancials: { yr1SavingsRange: string; paybackEstimate: string };
};
```

**Where AI stops:** the agent never picks the *correct* hypothesis from a thin extraction. If the input prose has < 3 cited signals, the agent's quadrant placement is unstable; the senior associate must add detail before believing the placement.

**Latency target:** first signal chip renders < 250ms. If a benchmark is being cited, citation chip renders < 1s.

---

## 4. Irreducibly human decisions

| # | Decision | Consequence of getting it wrong |
|---|---|---|
| 1 | Which signals are *real* (cited to interview minute) vs *anecdotal* (the client said "it feels like a lot") | Anecdotal signals collapse under client-side scrutiny in Week 4. Partner gets called back to defend numbers nobody validated. |
| 2 | Which of the 2–3 candidate hypotheses to advance to S2 | Wrong hypothesis = wrong research dossier = wrong financial model = wrong recommendation. The earliest preventable engagement failure. |
| 3 | What's deferred to S2 (research will fill it) vs what needs another client conversation | Deferring too much: S2 produces a generic dossier. Deferring too little: case team spends Week 2 chasing one missing number. |
| 4 | Whether the client's stated problem is the actual problem | Accepting the client's preferred frame is the #1 cause of irrelevant recommendations. The partner's job is to challenge the frame in S1. |
| 5 | What gets named as the use case (the *title* field) | A bad title is the case's worst tax. Every downstream artifact inherits it. *"AI-Enabled Member Engagement Transformation"* is dead on arrival. *"Autonomous Roadside Triage"* tells a story. |
| 6 | Which signals are "missing on purpose" (case-team will derive in S2) vs "missing accidentally" (need another interview) | An honest "missing on purpose" list goes into S3. A hidden "missing accidentally" list shows up as a gap at the steering committee. |

---

## 5. Output artifact

**Internal data structure:** `DiscoverResult` (typed above), persisted at `ws.draft.{caseId}.discover` with shape `{ problemStatement, title, result }`.

**Client-facing presentation form:**

Single slide, the **case framing exhibit** — used in the kickoff readout and again in every subsequent steering committee:

```
┌────────────────────────────────────────────────────────────────┐
│  TITLE        Autonomous Roadside Triage & Dispatch            │
│  OBJECTIVE    Deflect 66% of roadside calls without dispatcher │
│                                                                │
│  TODAY'S COST                  THE PROBLEM                     │
│  $83 Cost-per-Call             18% redispatch rate (wrong      │
│  9.4 min avg handle time       VIN/location)                   │
│  2.4M calls/yr                 Summer heat-wave 3-4× spikes    │
│                                                                │
│  QUADRANT      INVEST                                          │
│  RATIONALE     Federation-proven (Capacity 30M+), payback      │
│                <6 months, regulatory tailwind (Texas §545.157)│
│                                                                │
│  YEAR-1 BAND   $3.8M – $5.6M     PAYBACK BAND   4–7 months    │
└────────────────────────────────────────────────────────────────┘
```

This slide does not change between S1 and the final deck. The numbers tighten through S2/S4. The framing — title, objective, quadrant, rationale — gets refined but never recast.

---

## 6. Quality bar — partner-grade checks

If any answer is **no**, the Step is not done.

- [ ] At least 4 of the 6 signal types are populated (TAT, volume, case cost, rework rate, regulatory, headcount)
- [ ] Every numeric signal is cited to interview minute or pre-read page
- [ ] The title passes the "client repeats it" test — no consultant-jargon, ≤ 6 words, contains a verb of action
- [ ] At least 2 alternative framings of the same problem were considered before this one was picked
- [ ] The quadrant placement is explained in one sentence the client could repeat verbatim
- [ ] The Yr-1 band is a range, not a point estimate (point estimates in S1 are dishonest)
- [ ] The objective sentence has *one verb of value* — not "transform," not "optimise" — something the operations team can measure
- [ ] At least one signal *the client did not raise* is in the extraction (the partner's contribution)
- [ ] The "deferred to S2" list is explicit — not implicit
- [ ] A second partner has reviewed the title and quadrant placement (15-minute review, low ceremony)

---

## 7. Frameworks woven in

| Framework | Why it fits this moment |
|---|---|
| **SPIN (Situation/Problem/Implication/Need-payoff)** | The four signal categories (TAT, volume, cost, regulatory) map onto SPIN's Situation/Problem; the headcount + investment-horizon signals map onto Implication + Need-payoff. |
| **MECE structuring** | The 2–3 candidate hypotheses must be mutually exclusive (no overlap) and collectively exhaustive (nothing material missed) for the partner's decision to be defensible. |
| **BCG growth-share quadrant** | Invest / Moonshot / Harvest / Hold is the simplest defensible four-cell mental model the client's CFO has already seen. |
| **5 Whys** | If the senior associate cannot explain *why* the rework rate is 18% after asking five "why" iterations, the signal is anecdotal — not real. |
| **The Toyota A3 problem statement** | The case-framing exhibit is one slide for a reason. If the framing doesn't fit on a single A3, the team has not yet understood the problem. |

---

## 8. Anti-patterns

**1. Accepting the client's preferred frame.** *The client opens with "we want generative AI for member support." Senior associate writes the title "Generative AI for Member Support" and the rest of the engagement validates a foregone conclusion.* What to do instead: the partner's first job in S1 is to **challenge the frame** — propose at least one alternative framing and force the case team to argue for the original.

**2. Symptom-as-cause confusion.** *Client describes a high call volume. Senior associate captures volume as the problem. Actual problem is upstream rework — the first call was the third call from the same member because dispatch dropped two prior ones.* What to do instead: every "what" signal gets a "why" probe. Volume without a cause is not a signal; it's a symptom.

**3. Over-extracting on a thin transcript.** *Client meeting was 30 minutes, mostly intros. Senior associate produces six fully-populated signal types. Partner reviewing it asks "where did the case cost come from?" and the answer is "I estimated."* What to do instead: a thin transcript produces a thin extraction. The "deferred to S2" list grows; the deck is honest.

**4. Making the hypothesis match the firm's prior engagement.** *Senior associate worked on Pharma X six months ago, sees a familiar pattern, writes the hypothesis to match. Translation in S3 fails because the client's vendor stack is different.* What to do instead: cite the prior engagement as a reference (S2 work), but the hypothesis must originate from this client's signals.

**5. Dressing up an ambiguous signal as a confident number.** *Client said "I think it takes about three weeks, maybe four." Senior associate writes "TAT: 3 weeks." Partner reviewing it has no way to know the range was a guess.* What to do instead: ranges are signals too. *"TAT: 3–4 weeks (client estimate, not measured)"* is more useful than a confident wrong number.

---

## Transition out

S1 is complete when:

1. The case-framing exhibit slide exists in the workspace's draft state
2. At least 4 signal types are populated and cited
3. The 2–3 candidate hypotheses are written down and one is marked as the advance candidate
4. The "deferred to S2" list is explicit
5. A second partner has signed off on title + quadrant
6. The workspace shows the "Mark discover complete ✓" button has been clicked (this triggers the auto-route to `/plan/research` per `lib/workspace-state.ts`)

**Next Step:** S2 (Pull market intelligence). The advance hypothesis becomes the research brief.

---

## Example walkthrough — AAA Texas Roadside Triage

***

***Setting: Kickoff meeting with Navin Peiris (VP Technology & Data Insights · AAA Texas), 90 minutes. Pre-read: dispatch operations metrics from Round Rock branch.***

***The senior associate types the following into the discover textarea:***

> *"Our Round Rock dispatch team in AAA Texas handles 2.4M roadside calls per year at $83 Cost-per-Call manual. Average handle time is 9.4 minutes, and we see an 18% redispatch rate due to wrong VIN or location capture. Volume spikes 3–4× during Texas summer heatwaves — towing payouts crush our quarterly budget. AAA Washington and ACG (Auto Club Group) already run autonomous triage on the Capacity + DXC + Amazon Lex stack."*

***Discover Agent fires (~240ms). Live intelligence panel populates:***

- **Title:** Autonomous Roadside Triage & Dispatch
- **Objective:** Deflect 66% of roadside calls without dispatcher involvement
- **TAT:** 9.4-min avg handle time
- **Volume:** 2.4M calls/yr
- **Case cost:** $83 Cost-per-Call
- **Rework rate:** 18% redispatch
- **Regulatory:** Texas §545.157 (Slow Down Move Over), PCI-DSS for voice payments
- **Headcount:** 14 dispatch FTE at Round Rock
- **Quadrant:** Invest — *"Federation-proven stack (Capacity 30M+ calls), payback < 6 months from peer benchmark, regulatory tailwind aligns with rollout."*
- **Year-1 band:** $3.8M – $5.6M
- **Payback band:** 4–7 months

***Senior associate flags one signal as anecdotal: the "18% redispatch rate" — Navin said "around 18%" but didn't cite a system report. Adds it to the *deferred to S2* list: "Validate 18% redispatch rate against dispatch system logs."***

***Partner reviews at end of day. Two challenges:***

1. ***Title is too descriptive. Suggests "Autonomous Triage" alone — pulls Dispatch out so the case can scale to other federation clubs without renaming. Senior associate pushes back: "Dispatch is the team that runs it; clarity matters more than scale here." Partner accepts.***

2. ***Quadrant rationale uses peer benchmark; partner wants the rationale to lead with *Round Rock's* signal, not the federation's. Senior associate edits: "Cost-per-Call $83 × volume = $200M/yr roadside spend; even 25% deflection = $50M annual value. Federation peers proved the stack."***

***Second-partner review: digital partner reads the case-framing exhibit. Sign-off.***

***Senior associate clicks "Continue to Research →". Workspace routes to `/plan/research`. S2 brief inherits the advance hypothesis: *Autonomous triage on Capacity + DXC + Amazon Lex at Round Rock, scoped for 90-day pilot before federation share.****

***

---

## Critical files

- **Surface:** `app/(workspace)/plan/discover/page.tsx`
- **Agent:** `discover` in `lib/agent-prompts.ts` (lines 45–80)
- **Persistence:** `ws.draft.{caseId}.discover` in localStorage (see `lib/workspace-state.ts`)
- **Seeded examples:** `AAA_CATALOG` in `lib/aaa-catalog.ts` — seven AAA federation use cases
- **Resume state:** automatic on return — see `useWorkspaceState` hook
- **Phase completion gate:** `markPhaseComplete("discover")` unlocks Research (advisory only in v1)

---

## A note on the partner's 15-minute review

S1 ends with a partner sign-off. The partner is not expected to redo the senior associate's work — the review is **15 minutes, low ceremony**, focused on three things:

1. Does the title pass the "client repeats it" test?
2. Is the quadrant placement defensible?
3. Are there missing signals the partner can spot from sector experience that the agent did not surface?

If any of the three reveals a real problem, the Step rolls back to the senior associate. If none does, the partner signs and the case advances. Time-box the review hard — 15 minutes — to keep the engagement's velocity.
