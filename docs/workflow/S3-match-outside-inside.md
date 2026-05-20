# S3 — Match Outside to Inside

**Arc:** Sense (Plan)
**Owner (RACI):** **Partner (R + A)** — not delegable
**Time:** 4–8 hours of partner focus, end of Week 1
**Status of the surface in code:** 🔮 Future — *does not yet exist as a workspace route.* This MD describes the design intent for the planned `/plan/match` page. Discover (S1) and Research (S2) outputs exist; the synthesis surface that joins them is the gap.

---

## 1. The consultant's intent

This is the Step that justifies the fee. Anyone can read a McKinsey article on the sector. Anyone can pull benchmarks. What the client is paying for is the synthesis: *"This works in pharma. It does not work for you here, and here is why."*

S3 takes the outside view (S2: industry pattern, peer benchmarks, vendor landscape, regulatory map) and matches it dimension-by-dimension to the inside view (S1: extracted client signals, the actual operational pain). The output is a translated playbook — not the industry pattern copy-pasted, and not the client's wish list, but the honest *adaptation* of the pattern to the client's reality.

**The moment-of-truth question this Step answers:** *"How does what worked elsewhere translate to here, and where does it not translate at all?"*

If S3 produces a 100% match across every dimension, the partner has done it wrong. Real translations always have at least one dimension marked red.

---

## 2. Inputs

**From the consultant (manual):**

- Annotations on the S1 problem statement — which signals are *real* (cited to interview minute) vs *anecdotal*
- Annotations on the S2 research dossier — which benchmarks the partner believes apply, which feel forced
- Two or three competing hypotheses about *what changes when this pattern lands at the client*
- Any prior partner-knowledge about the client's culture, politics, or constraints that didn't surface in S1

**From the system (auto-pulled):**

- Full S1 output — extracted signals (TAT / volume / cost / rework / regulatory / headcount), problem statement, hypothesis cluster
- Full S2 output — benchmark dossier with citations, peer adoption matrix, vendor landscape, regulatory map
- Firm-internal: comparable prior engagements (anonymised) with their *match dimension scores* — what worked, what failed, what surprised
- The use case quadrant placement from S1

---

## 3. AI behaviour

S3 is the only Step that the AI cannot run end-to-end. The agent's job is to **structure the synthesis**, not to do it. The partner's job is the synthesis itself.

**Match Agent system prompt sketch:**

> *You are a senior management consultant doing dimension-by-dimension translation of an industry pattern to a specific client context. You DO NOT generate the recommendation. You produce a structured frame the human partner will fill in. For each of seven dimensions (Volume scale, Regulatory regime, Technology stack, Cultural readiness, Talent profile, Vendor footprint, Time-to-impact pressure), you produce: (a) the industry-pattern statement from S2 research, (b) the client-context statement from S1 signals, (c) a proposed match level (green/amber/red) WITH explicit reasoning, (d) a 'doesn't apply' callout if relevant, (e) a one-line translation suggestion. Output strict JSON matching the MatchSchema. NEVER hide a red dimension — surface every honest mismatch.*

**Output schema:**

```ts
type MatchResult = {
  caseId: string;
  dimensions: {
    volume:        MatchDimension;
    regulatory:    MatchDimension;
    technology:    MatchDimension;
    culture:       MatchDimension;
    talent:        MatchDimension;
    vendor:        MatchDimension;
    urgency:       MatchDimension;
  };
  overallConfidence: number;        // 0-100
  doesNotApply: string[];           // explicit non-translations, max 5
  translationCards: TranslationCard[];
  partnerReviewRequired: boolean;   // always true; surfaced as a UI nudge
};

type MatchDimension = {
  industryPattern: string;          // from S2 research
  clientContext:   string;          // from S1 signals
  matchLevel:      "green" | "amber" | "red";
  reasoning:       string;          // why this colour
  partnerOverride: string | null;   // populated by human
};

type TranslationCard = {
  patternElement: string;           // the thing being translated
  asIs:           string;           // industry version
  adapted:        string;           // client version
  rationale:      string;           // why the adaptation
  confidence:     number;
};
```

**Where AI stops and the partner takes over:**

- The agent proposes the match level. The partner overrides it. Every red and amber gets a `partnerOverride` field populated before the Step closes.
- The agent produces translation cards. The partner edits the *adapted* and *rationale* fields. The agent's draft is never the final.
- The agent never writes the executive paragraph that summarises S3. The partner writes it.

---

## 4. Irreducibly human decisions

| # | Decision | Consequence of getting it wrong |
|---|---|---|
| 1 | Which red dimensions are showstoppers vs which are design work | A missed showstopper kills the engagement at S5 (Govern) or S7 (Operating). A misclassified design item bloats the project plan. |
| 2 | How honest to be about the "doesn't apply" callouts in the client-facing deck | Too honest: client loses confidence, fees get cut. Too soft: implementation blows up six months later, partner gets called back to explain. |
| 3 | Which translation cards make the deck vs which stay as backing notes | Deck dies of too many cards (a partner deck is 12–15 slides; you have 25 cards). Wrong cards in deck = wrong client conversation. |
| 4 | Which dimension goes amber vs green when the data is ambiguous | Inflated greens lose credibility on review. Defensive ambers slow the engagement and erode the case's energy. |
| 5 | What new client-specific dimension to add (the seven default dimensions miss the client's specific quirk) | Missing the dimension that's actually decisive — usually a cultural or political one — is the most common reason engagements fail in Year 2. |
| 6 | The executive paragraph for S3 — the consulting moment in 80 words | Bad paragraph = forgettable case. Good paragraph = the line the client repeats in their board meeting. |

---

## 5. Output artifact

**Internal data structure:** `MatchResult` (typed above), persisted at `ws.draft.{caseId}.match` (new key).

**Client-facing presentation form:**

A two-page deck spread:

**Page A — the dimension matrix**

```
┌─ Industry pattern ───────────────┬─ Client context ──────────────┬── Match ──┐
│ Volume      24M txns/yr (peer)  │ 2.4M txns/yr (client)        │   AMBER   │
│ Regulatory  GDPR + FCA          │ Texas §545.157 + PCI-DSS     │   GREEN   │
│ Technology  AWS + Salesforce    │ Same + DXC + Amazon Lex      │   GREEN   │
│ Culture     Federation, mature  │ Federation, fragmenting       │   AMBER   │
│ Talent      Insourced (200 FTE) │ Mixed in/out (140 FTE)       │   AMBER   │
│ Vendor      Single vendor       │ Capacity + DXC + AWS          │   GREEN   │
│ Urgency     EBITDA pressure     │ Texas summer-spike cost bleed│   GREEN   │
└─────────────────────────────────┴───────────────────────────────┴───────────┘
```

**Page B — translation cards (top 3 only)**

```
┌─────────────────────────────────────────────────────────────────┐
│  CULTURE                                                        │
│  As-is (industry):  Federation has one rollout cadence          │
│  Adapted (client):  Round Rock pilots first, federation         │
│                     adoption is opt-in per club                 │
│  Why: AAA Inc lost three modernisation programs to              │
│        coordinated rollout. Single-club pilot is the only       │
│        adoption pattern that has worked in the last 7 years.    │
└─────────────────────────────────────────────────────────────────┘
```

Page C (backing notes, never in deck): full TranslationCard list, the `doesNotApply` list, all `partnerOverride` reasoning.

---

## 6. Quality bar — partner-grade checks

If any answer is **no**, the Step is not done.

- [ ] Every red dimension has a partner-written `reasoning` field — not the agent's draft
- [ ] At least one dimension is amber or red (a perfect score is a red flag)
- [ ] The `doesNotApply` list has ≥ 1 explicit non-translation
- [ ] Each translation card has a *rationale* that names a specific client constraint (not generic)
- [ ] An additional client-specific dimension has been considered (and either added or explicitly ruled out)
- [ ] The executive paragraph passes the "client repeats it" test — under 80 words, no consultant jargon, one verb of action
- [ ] No translation card contradicts a cited S2 benchmark
- [ ] No translation card contradicts an S1 signal cited to interview
- [ ] A second partner has reviewed the red dimensions (peer review is mandatory for S3)

---

## 7. Frameworks woven in

| Framework | Why it fits this moment |
|---|---|
| **McKinsey 7-S** | The seven dimensions in S3 are a 7-S-adjacent diagnostic — they probe where structural mismatch creates risk. |
| **BCG Adapt-vs-Adopt** | Every translation card is a per-element call on whether the industry pattern is adopted as-is or adapted. |
| **MECE gap inventory** | The `doesNotApply` list must be mutually exclusive (no overlap) and collectively exhaustive (nothing material missed). |
| **Capability gap analysis** | The talent and vendor dimensions are read through a capability-gap lens — what's present, what's missing, what's stretched. |
| **Bain Result Delivery framework** | The amber dimensions become the *design risks* tracked through S5 and surfaced in S10's project plan. |

---

## 8. Anti-patterns

**1. The copy-paste deck.** *Junior associate pulls the McKinsey reference, swaps the logo, sends to partner. The "client context" column is the industry pattern with a different vendor name pasted in.* What to do instead: every client-context cell must cite a specific S1 signal with an interview minute.

**2. Burying the doesn't-apply.** *Engagement is on fire, partner is exhausted, deck reads as 100% match. Six months later the client's COO calls to say it never worked at scale.* What to do instead: the `doesNotApply` list goes on **page two** of the deck, not page eighteen of the appendix.

**3. False confidence — every dimension is green.** *Match Agent's defaults skew optimistic; partner doesn't override. Score reads 92, client signs, week-2 reality is the score is 60.* What to do instead: a 100% green match is itself a finding — surface it as "*we may be missing a dimension*" rather than ship it.

**4. Missing the carve-out the client mentioned in the first 10 minutes.** *S1 transcript has the client saying "we tried this in 2019, it died because of [specific carve-out]." S3 doesn't mention 2019.* What to do instead: before closing S3, the partner re-reads the S1 transcript first ten minutes and confirms every "we tried" mention is reflected in a dimension or a doesNotApply.

**5. Translation cards without a named owner.** *Cards describe what changes; no card says who delivers it. By S6 the architecture skips the adaptation entirely.* What to do instead: every translation card lists the Step where it gets executed (typically S5/S6/S7) and the role accountable (compliance partner / architect / op-strat partner).

---

## Transition out

S3 is complete when:

1. All seven dimensions have a partner-confirmed match level + reasoning.
2. The `doesNotApply` list exists and is signed off by a second partner.
3. Translation cards are sliced into "deck" / "backing notes" — at most three in deck.
4. The 80-word executive paragraph is written.
5. The S1 signals + S2 benchmarks for any amber or red dimension are visible from the dimension row (no hidden context).

**Next Step:** S4 (Build the investment case). The translated playbook feeds S4's financials — every adapted element shifts the cost/value model.

---

## Example walkthrough — AAA Texas Roadside Triage

***

***Partner reviews S1 (Discover output): 2.4M calls/yr, $83 CPC, 9.4-min AHT, 18% redispatch rate. Round Rock dispatch. Texas summer heat-wave spikes. 14-FTE dispatch team. Mention in interview: "we tried federation-wide rollout in 2019 and it died because Washington wouldn't share their SOC playbook."***

***Partner reviews S2 (Research output): Capacity has handled 30M+ federation calls. AAA Washington runs autonomous-SOC posture via Darktrace Antigena. ACE COO has previously sponsored federation modernisation. Forrester TEI on autonomous roadside reports 60–70% deflection in deployed federation peers. Texas §545.157 hazard broadcast mandate.***

***Match Agent proposes:***

| Dimension | Industry pattern | Client context | Agent proposed |
|---|---|---|---|
| Volume | 24M txns/yr (federation peer) | 2.4M txns/yr (Round Rock alone) | GREEN |
| Regulatory | GDPR + state PII | Texas §545.157 + PCI-DSS | GREEN |
| Technology | Capacity + DXC + AWS Connect | Same | GREEN |
| Culture | Federation, single rollout cadence | Federation, post-2019 fractured | GREEN |
| Talent | Insourced (40+ tech FTE) | 14 dispatch FTE, 0 tech FTE | AMBER |
| Vendor | Capacity primary | Capacity primary + DXC + AWS | GREEN |
| Urgency | EBITDA pressure | Summer-spike cost bleed | GREEN |

***Partner overrides:***

- Culture → **RED.** The 2019 incident is the most important constraint in the case. The agent missed it because S2 didn't surface it (federation rollout failures aren't in published research). Reasoning: *"AAA Inc lost three modernisation programs to coordinated rollout. Single-club pilot is the only adoption pattern that has worked since 2019."*
- Talent → **AMBER** kept. Reasoning written by partner: *"Round Rock has zero internal tech FTE for this domain. Build phase will require Capacity-embedded engineering for the first 90 days — costed in S4."*
- Adds an 8th dimension: **Sponsor continuity.** Status AMBER. Reasoning: *"ACE COO sponsorship is verbal, not documented. If the COO transitions in the next 6 months, the case loses its top-cover."*

***doesNotApply list:***

1. *Federation-wide simultaneous rollout — explicitly excluded based on the 2019 incident. Round Rock pilot only, federation adoption is club-by-club opt-in.*
2. *The autonomous-SOC playbook from AAA Washington stays out of scope — Darktrace Antigena coverage at Round Rock is a separate use case (`uc_aaa_threat_defense_v1`).*

***Translation cards (deck cuts):***

1. **Culture** — Adapt: pilot in Round Rock for 90 days, success-gate before federation share. Rationale: post-2019 federation governance pattern.
2. **Talent** — Adopt + augment: Capacity-embedded engineering for the first 90 days, then transition to internal Round Rock operations team (no new tech hires).
3. **Sponsor continuity** — Adopt + insure: document ACE COO sponsorship explicitly; identify backup sponsor (AAA Texas regional VP) before deck-out.

***Partner executive paragraph (80 words):***

> *"Autonomous roadside triage is the most-validated AI use case in the federation — Capacity has handled 30M+ calls and AAA Washington runs the closest analog stack today. Round Rock can deploy it in 90 days because the technology and regulatory alignment is strong. The bet is not technical; it is cultural and political. Pilot scope must stay inside Round Rock; sponsorship must be documented before kickoff; talent must be augmented for the first quarter. With those three guardrails, the case clears."*

***Second-partner review by digital partner: signs off on Talent and Technology dimensions. Flags one missing dimension: data residency (federation data centres are in three states). Partner adds Dimension 9: **Data residency** — GREEN, reasoning short.***

***S3 done. Moves to S4 with eight dimensions, two reds, four ambers, three greens, three deck-cut translation cards, one signed-off doesNotApply.***

***

---

## Critical files (when implementation lands)

- *New surface:* `app/(workspace)/plan/match/page.tsx` (to be built)
- *New agent:* extend `lib/agent-prompts.ts` with `match` agent prompt + schema
- *Persistence key:* `ws.draft.{caseId}.match`
- *Reads from:* `getDraft("discover")`, `getDraft("research")` — both already populated in workspace state
- *Feeds into:* `app/(workspace)/plan/invest/page.tsx` — `invest` agent should consume `match` output, currently only consumes discover + research raw
- *Cross-reference:* `lib/aaa-catalog.ts` for the AAA Texas worked-example seed data

---

## A note on the partner-level work

S3 is not a step you can scale by adding more associates. It scales by adding more partner time. Practices that try to delegate S3 to senior associates produce decks that look right at the executive summary level but fall apart under client-side questioning in the steering committee.

If a partner is not available for 4–8 focused hours in Week 1, defer S3. Run S1/S2/S4 in parallel and do S3 in Week 2 with a fresh head. The cost of a bad S3 is 10× the cost of a delayed engagement.
