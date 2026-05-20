# S2 — Pull Market Intelligence

**Arc:** Sense (Plan)
**Owner (RACI):** Associate (R) · Senior associate (A) · Partner (informed)
**Time:** 2–3 days, Week 1
**Workspace route:** `/plan/research`
**Agent:** `research` (see `lib/agent-prompts.ts`)
**Status:** ✅ Shipped. Pulls benchmarks; federation maturity ladder live; gap callout to Discover present in UI but no formal Match (see S3 for the missing surface).

---

## 1. The consultant's intent

S2 is the firm's *outside-view* engine. Within 48 hours of S1, the case team produces a credibility base: industry benchmarks, peer adoption matrix, vendor landscape, regulatory map, comparable engagement references from firm IP. This is the work that justifies the client paying us instead of buying a SaaS report.

The Step ends with a **cited research dossier** — every claim has a source, year, and relevance score. The partner can walk into the next steering committee with it and answer "where did this number come from?" without hesitation.

**The moment-of-truth question this Step answers:** *"What does the world already know about this problem — and what does our firm uniquely know on top?"*

S2 alone is not value. S2 + S3 is value. Without S3, the dossier is a McKinsey article the client could have bought for $5,000.

---

## 2. Inputs

**From the consultant (manual):**

- The advance hypothesis from S1 (what we're researching)
- The "deferred to S2" list from S1 (what we explicitly need to validate)
- Partner's pattern-match notes — *"check the Cleveland engagement and the 2024 Forrester P&C piece"*
- The client's specific competitors and peers (sometimes these are unique enough that defaults won't surface them)

**From the system (auto-pulled):**

- Research Agent pulls McKinsey / Gartner / Forrester / IDC / Deloitte benchmarks matched to the use case domain
- Federation-internal patterns from `lib/aaa-catalog.ts` (in the seed) — in real deployment this would be firm IP / prior engagements
- Vendor reference data — the published partner ecosystem (Capacity, DXC, Salesforce, Darktrace, Norton, etc.)
- Regulatory citations (sector-specific — Texas codes for ERS, GLBA for insurance, etc.)
- Citations are scored on a 0–100 relevance score against the use case

---

## 3. AI behaviour

**Research Agent system prompt** (from `lib/agent-prompts.ts`):

> *Pull relevant industry benchmarks, peer adoption data, competitive context, regulatory signals, and market sizing for the use case. Every claim must have a source (vendor / regulation / research / internal / partner) with a year where available. Score relevance against the use case domain on a 0–100 scale. Return strict JSON matching ResearchSchema.*

**Output schema:**

```ts
type ResearchResult = {
  benchmarks: Array<{
    claim:        string;
    source:       string;
    sourceType:   "vendor" | "regulation" | "research" | "internal" | "partner";
    year?:        number;
    relevance:    number;       // 0-100
  }>;
  peerAdoption: {
    rate:         string;       // e.g. "62% of federation peers"
    leaders:      string[];     // named peers
    maturityNote: string;       // where the client sits relative to peers
  };
  competitive:  Array<{ competitor: string; status: string; note: string }>;
  regulatory:   Array<{ regulation: string; type: "tailwind" | "headwind"; impact: string }>;
  marketSizing: { tam: string; sam: string; som: string };
};
```

**Where AI stops:**

- The agent never decides which benchmarks make the client deck. That's the partner's call (and it's a decision, not an extraction).
- The agent never claims a relevance score it can't justify. If a benchmark is borderline, it gets flagged amber and the case team chooses.
- The agent does not synthesise across benchmarks — that's S3.

**Latency target:** initial dossier in < 8 seconds. The federation maturity ladder renders progressively as each peer's data resolves.

---

## 4. Irreducibly human decisions

| # | Decision | Consequence of getting it wrong |
|---|---|---|
| 1 | Which benchmarks make the deck vs which stay as backing notes | A deck dies of too many sources. 8–12 in deck is partner-quality; > 15 is research-paper-quality. |
| 2 | Sourcing tier — primary (firm IP, expert calls) vs secondary (published reports) | Clients buying our fee expect primary. A dossier that's all secondary signals we did desk research, not real consulting. |
| 3 | Which competitors get named in the analysis | Naming the wrong competitor offends the client. Missing the actual competitor undermines credibility. Partner judgment, not associate decision. |
| 4 | The single "peer reference" we lead with on page 1 of the deck | The lead-with peer becomes the implicit benchmark for the rest of the engagement. Pick one whose context is closest to the client's. |
| 5 | Which regulatory signals are deck-worthy vs operational footnotes | The regulatory page is the page the client's General Counsel reads first. It must be defensible without explanation. |
| 6 | Market sizing — TAM/SAM/SOM in client's terms vs sector terms | Sector TAM ($240B "global P&C insurance") tells the client nothing. SOM in client's terms ("$200M roadside spend at Round Rock") is the only honest number. |
| 7 | Which "doesn't exist yet" signals to flag (the gaps that S3 will reckon with) | Honestly flagged gaps strengthen the case. Hidden gaps blow up in the client steering committee. |

---

## 5. Output artifact

**Internal data structure:** `ResearchResult` (typed above), persisted at `ws.draft.{caseId}.research`.

**Client-facing presentation form:**

Three deck pages, in order:

**Page A — the lead peer and the proof point**

```
┌─────────────────────────────────────────────────────────────────┐
│  THE PEER REFERENCE: AAA Washington                             │
│                                                                 │
│  WHAT THEY RUN     Autonomous-SOC + Darktrace Antigena posture  │
│  WHAT THEY GOT     ~24 months operational, 60–70% deflection    │
│  WHY THEY MATTER   Closest federation analog · same regulatory  │
│                    regime · same vendor stack                   │
│                                                                 │
│  SOURCES                                                        │
│  · Capacity case study (2025) — 30M+ federation calls handled  │
│  · DXC + AAA reference (2025) — 80%+ first-attempt VIN voice   │
│  · AAA Foundation for Traffic Safety (2024) — roadside crash   │
│    reduction up to 90% with hazard broadcast                   │
└─────────────────────────────────────────────────────────────────┘
```

**Page B — the federation maturity ladder**

```
            Stage 0   Stage 1     Stage 2      Stage 3        Stage 4
            Exploring Experimenting Deploying   Optimising    Industrialising

AAA Texas   ●
AAA WA                                          ●
ACG                                ●
AAA Inc                                                       ●
CSAA                  ●
─────────────────────────────────────────────────────────────────────────────
GAP: 4 maturity stages behind the federation leader.
     ~24 months of cumulative effort already proven inside AAA.
```

**Page C — the regulatory map (compact)**

```
┌────── Tailwinds ─────────────────────┬─── Headwinds ────────────┐
│ Texas §545.157  Hazard broadcast      │ PCI-DSS    Voice payments│
│ AAA Foundation  Safety reduction data │   tokenization required  │
│ NIST AI RMF     Federal alignment     │ GLBA       Member-data   │
│                                       │   sharing constraints     │
└──────────────────────────────────────┴──────────────────────────┘
```

---

## 6. Quality bar — partner-grade checks

If any answer is **no**, the Step is not done.

- [ ] Every benchmark on a deck page has a citation (source + year)
- [ ] At least 60% of cited sources are < 24 months old
- [ ] At least one source is **primary** (firm IP / expert call / first-party reference) — not all desk research
- [ ] The lead peer reference is named, with their stack and their numbers
- [ ] The federation maturity ladder positions the client honestly (no "we're closer than we look" bias)
- [ ] Competitive landscape names ≥ 3 specific competitors with status
- [ ] Regulatory map has at least one tailwind and one headwind
- [ ] Market sizing has a *client-context* SOM, not just sector TAM
- [ ] The "gaps to S3" list is explicit
- [ ] A senior associate has cross-checked every numeric claim against its source before partner review

---

## 7. Frameworks woven in

| Framework | Why it fits this moment |
|---|---|
| **PEST analysis** | The regulatory and competitive pages are PEST-flavoured — Political (regulation), Economic (TAM/SOM), Sociocultural (peer adoption patterns), Technological (vendor maturity). |
| **Porter's 5 Forces** | The competitive landscape page is a compact 5-Forces read — buyer power, vendor power, threat of substitution all matter for adoption pace. |
| **McKinsey Horizon Model** | Benchmarks map to Horizons 1/2/3 — H1 = "deployed federation peer," H2 = "early-stage industry," H3 = "frontier research." Deck leads with H1. |
| **Forrester Wave / Gartner Magic Quadrant** | Vendor landscape page borrows the maturity-vs-completeness axes when applicable. |
| **Benchmark relevance scoring** | Each citation carries a 0–100 relevance score — this is firm IP, not a published method. The scoring is what differentiates a McKinsey dossier from a Statista report. |

---

## 8. Anti-patterns

**1. Stale benchmarks (the 2019 report problem).** *Associate pulls a 2019 BCG study on "AI in Insurance." It was breakthrough at the time. By 2026, three of its named "leaders" have exited the market.* What to do instead: every benchmark over 24 months old gets a justification — *"this is the most recent published number; primary expert call confirms direction."*

**2. Vendor marketing posing as research.** *Capacity's published "30M+ calls handled" appears in the dossier as a benchmark. It's true, but it's vendor-published. A skeptical CTO will spot it instantly.* What to do instead: tag every vendor-sourced claim with `sourceType: "vendor"` and pair it with a `sourceType: "internal"` or `"research"` corroboration. Single-source vendor claims do not enter the deck.

**3. Over-pulling — a deck dies of too many sources.** *Associate proudly pulls 47 citations. Partner spends 4 hours culling. Deck still feels dense.* What to do instead: the dossier has 30+ sources. The **deck** has 8–12. The partner's job is the culling, not the pull.

**4. Ignoring the regulatory thread the client just got hit with.** *Client mentioned in S1: "we got an OCC letter last quarter." S2 dossier produces a generic regulatory map without referencing the OCC letter.* What to do instead: every regulatory bullet from S1 gets a paired entry in S2's regulatory map — even if it's just to mark "no direct impact, monitoring."

**5. Sector TAM presented as the addressable opportunity.** *Dossier headline: "global P&C insurance AI market is $240B by 2030." Client CFO asks: "what's our slice?" Associate stammers.* What to do instead: market sizing always lands on SOM in *the client's terms* — their geography, their member base, their revenue scope. TAM is context, not headline.

---

## Transition out

S2 is complete when:

1. Dossier exists with ≥ 8 cited benchmarks (and ≥ 60% < 24 months old)
2. Lead peer reference is named and qualified
3. Federation maturity ladder positions the client
4. Competitive landscape has ≥ 3 named competitors
5. Regulatory map has tailwinds + headwinds
6. Market sizing has client-context SOM
7. "Gaps to S3" list is explicit
8. Senior associate has signed cross-check
9. Workspace "Continue to Invest" path is available (note: today this is implicit — there's no formal button, partner-recommended that we **add an explicit S3 step before Invest**)

**Next Step:** S3 (Match outside to inside). The dossier and the S1 signals together become the synthesis input.

---

## Example walkthrough — AAA Texas Roadside Triage

***

***Associate inherits the advance hypothesis from S1: Autonomous triage on Capacity + DXC + Amazon Lex at Round Rock, 90-day pilot scoping. "Deferred to S2" list includes: validate 18% redispatch rate, document Capacity reference deployments, surface Texas §545.157 implications.***

***Research Agent fires. Within ~6 seconds the dossier populates:***

- ***Benchmarks (12 in deck-eligible tier, 18 in backing notes):***
  - ***Capacity case study (2025) — AAA federation, 30M+ annual calls handled autonomously [vendor, relevance 96]***
  - ***DXC + AAA reference (2025) — 80%+ first-attempt VIN voice-recognition accuracy [vendor, relevance 92]***
  - ***Forrester TEI: Field Service Automation (2025) [research, relevance 88]***
  - ***AAA Foundation for Traffic Safety (2024) — roadside crash reduction up to 90% with hazard broadcast [research, relevance 81]***
  - ***Federation operations benchmark (2025) — 66% deflection rate · Cost-per-Call reduction [internal, relevance 95]***
  - ***Texas Transportation Code §545.157 — Slow Down, Move Over hazard mandate [regulation, relevance 84]***
  - ***PCI-DSS Council — Tokenized voice payments via AWS Connect [regulation, relevance 72]***
- ***Peer adoption: 62% of federation peers active or piloting; AAA Washington and ACG named as leaders; AAA Texas at stage 0 (exploring).***
- ***Competitive: Capacity (primary vendor, federation-deployed), Five9 (alternative voice automation, not federation-deployed), TalkRabbit (early-stage challenger).***
- ***Regulatory tailwinds: Texas §545.157, AAA Foundation safety data, NIST AI RMF. Headwinds: PCI-DSS for voice payments, GLBA implications via CSAA insurance link.***
- ***Market sizing: SOM (Round Rock-context) = $200M annual roadside spend; addressable bite at 25% deflection ≈ $50M annual value.***

***Senior associate culls deck-eligible tier to 9 citations: drops two duplicate Capacity references, drops one vendor-only TalkRabbit claim, drops a 2019 Forrester piece in favour of the 2025 update. Documents the cull rationale in backing notes.***

***Lead peer reference: AAA Washington — closest analog stack, same regulatory regime, ~24 months operational. ACG runs as the secondary peer.***

***Federation maturity ladder positions AAA Texas at stage 0. Gap callout: "4 maturity stages behind the federation leader. ~24 months of cumulative effort already proven inside AAA — the modernisation question is execution sequencing, not feasibility."***

***Regulatory map produces two deck-eligible bullets per side. "Gaps to S3" list documents two open items: (1) federation log residency policy not yet confirmed, (2) Round Rock-specific PCI-DSS scope assessment needed before voice payments enabled.***

***Senior associate signs cross-check. Partner takes a 30-minute look — challenges the omission of the McKinsey 2024 *AI in P&C* piece (associate finds and includes it). Approves dossier.***

***Workflow advances. Partner schedules S3 synthesis for end-of-week — note: this is where the *missing surface* (the `/plan/match` route) would render. Today the partner does it manually in a whiteboard session.***

***

---

## Critical files

- **Surface:** `app/(workspace)/plan/research/page.tsx`
- **Agent:** `research` in `lib/agent-prompts.ts`
- **Persistence:** `ws.draft.{caseId}.research` in localStorage
- **Seed data:** `lib/aaa-catalog.ts` — `Citation` types and the seeded benchmarks for each AAA case
- **Reads from:** `getDraft("discover")` — the title + objective seed the Research prompt
- **Feeds into:** S3 (Match) and S4 (Invest) — invest agent currently consumes research raw; should consume S3 output once the Match surface ships

---

## A note on what S2 buys us as a firm

S2 is where the firm's structural advantage shows. Three years of prior engagements = three years of comparable references no SaaS report has. Two years of expert-network calls = a credibility base the client cannot replicate.

If S2 produces a dossier the client could have ordered from Gartner, the engagement is a commodity. The associate's job is to make sure the dossier has at least 30% sources the client could not have found themselves.

That's why the *internal* sourceType matters most. A benchmark tagged `sourceType: "internal"` is the partner's evidence that the firm earned the fee.
