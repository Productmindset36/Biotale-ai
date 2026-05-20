# Adapteam AI — Workspace Workflow

**Version:** 1.0 · 2026-05-20
**Status:** Living doc. Add sub-steps as the product grows.
**Sibling docs:** [`adapteam-workspace-prd.md`](./adapteam-workspace-prd.md) (PRD), [`skill-adoption.md`](./skill-adoption.md) (Adopt deep-dive), [`adapteam-workspace-sidebar.md`](./adapteam-workspace-sidebar.md) (nav).

---

## The premise — vibe coding for enterprise AI use cases

McKinsey-style consulting is the gold standard of going from *external market intelligence* to *internal organisational action*. A partner brings frameworks (BCG matrix, McKinsey 7-S, ADKAR, Porter's 5), pulls outside data (industry benchmarks, peer adoption, regulatory context), maps it onto the client's reality, and produces a deck the board signs off on.

It costs millions and takes months.

**Adapteam is that engagement, productised — and amplified by AI.** The protagonist (typically a VP-level operator with a real problem) sits down in the workspace and *vibe-codes a use case* from raw idea to deployment-ready artifact:

- They describe a problem in plain language. The Discover Agent extracts structured signals.
- They press a button. The Research Agent pulls McKinsey, Gartner, Forrester benchmarks matched to that domain.
- They press another button. The Invest Agent builds an NPV / IRR / payback model + a 6-dimension score.
- They iterate, share, endorse, refine — the case earns its legitimacy in public.
- By the time it reaches the CFO, it has fingerprints on it from twelve named colleagues.

This is **vibe coding for use cases**: loose, iterative, AI-led on the heavy lifting, with the protagonist directing and their organisation shaping. The same metaphor Karpathy used for software — *I tell the model what I want, I steer, I don't write every line* — applied to enterprise transformation work.

The workflow has **four arcs**: **Sense → Shape → Sell → Ship**. Sense is the outside-to-inside translation. Shape is structuring the artifact. Sell runs in parallel — building the coalition that makes the case real. Ship turns the design into a working system.

---

## Status legend

| Symbol | Meaning |
|---|---|
| ✅ | Shipped — usable in the workspace today |
| 🟡 | Partial — surface or model exists but pieces stubbed |
| ⬜ | Planned for v1.1 — owner + definition of done are clear |
| 🔮 | Future — known extension point, not committed |

---

## The four arcs at a glance

```
  ┌──────────────────── SENSE ────────────────────┐
  │  Plan: Discover → Research → Invest           │
  │  Outside (market) meets inside (org)          │
  └───────────────────────────────────────────────┘
                       │
                       ▼
  ┌──────────────────── SHAPE ────────────────────┐
  │  Design: Govern → Build → Context             │
  │  Idea becomes architected artifact            │
  └───────────────────────────────────────────────┘
                       │
                       ▼              ┌────── SELL (parallel) ──────┐
  ┌──────────────────── SHIP  ────────┤  Adopt (runs throughout)    │
  │  Execute: Prototype → Solution    │  Coalition / 1-pager /       │
  │  Design becomes deployable        │  feedback / endorsements      │
  └───────────────────────────────────┴──────────────────────────────┘
```

**Why Sell runs in parallel:** Adoption isn't a downstream phase. The case earns legitimacy *while* it's being built. The 1-pager grows slot-by-slot as Sense + Shape phases land their lines; colleagues react and endorse from the moment the first slot is filled. See [`skill-adoption.md`](./skill-adoption.md) for the full Adopt workflow.

---

# ARC 1 — SENSE (Plan)

Outside view meets inside view. The McKinsey-in-a-box arc. By the end of Sense, the protagonist has a structured use case, validated against market peers, with a board-ready financial model.

## Step 1 — Capture the operational problem (inside view)

The protagonist starts with raw text — *"our Round Rock dispatch handles 2.4M roadside calls/yr at $83 Cost-per-Call manual…"* — and ends with a structured use case.

| # | Sub-step | Owner | Status |
|---|---|---|---|
| 1.1 | Pain-mapping textarea on `/plan/discover` | User | ✅ |
| 1.2 | Discover Agent extracts structured signals (TAT, volume, cost, rework, regulatory, headcount) | Agent | ✅ |
| 1.3 | Live signal chips render alongside the textarea (~240ms throttle) | System | ✅ |
| 1.4 | Auto-place in quadrant (Invest / Moonshot / Harvest / Hold) | Agent | ✅ |
| 1.5 | Preliminary financial estimate (savings range, payback) | Agent | ✅ |
| 1.6 | Discovered use cases grid — all use cases the federation has surfaced | System | ✅ |
| 1.7 | Resume in-progress Discover session on return | User | ✅ |
| 1.8 | Streaming response (first signal in <250ms) | Agent | 🟡 |
| 1.9 | Multi-paste mode — drop a slide deck or doc, agent extracts signals | User · Agent | 🔮 |
| 1.10 | Voice capture mode — speak the problem, agent transcribes + extracts | User · Agent | 🔮 |

## Step 2 — Pull market intelligence (outside view)

The Research Agent brings external benchmarks matched to the use case. This is the literal McKinsey-as-a-product moment.

| # | Sub-step | Owner | Status |
|---|---|---|---|
| 2.1 | Research Agent pulls relevant benchmarks (McKinsey, Gartner, Forrester, IDC, Deloitte) | Agent | ✅ |
| 2.2 | Peer adoption rate matched to use case domain | Agent | ✅ |
| 2.3 | Competitive landscape snapshot — what peers have deployed | Agent | ✅ |
| 2.4 | Regulatory tailwinds / headwinds summary | Agent | ✅ |
| 2.5 | Market sizing — TAM / SAM / SOM contextualised to org footprint | Agent | 🟡 |
| 2.6 | Source cards with claim · source · year · relevance score | System | ✅ |
| 2.7 | Citations sidebar with all sources + links | System | ✅ |
| 2.8 | Cite vendor docs from the partner ecosystem (Capacity, DXC, Darktrace, Salesforce) | Agent | ✅ |
| 2.9 | Real-time web search for new benchmarks (vs static training data) | Agent | 🔮 |
| 2.10 | Per-domain RAG corpus (legal · clinical · financial · ops) | Agent | 🔮 |

## Step 3 — Match outside to inside (the consulting moment)

Industry pattern meets the protagonist's specific context. Honest about where the pattern doesn't apply.

| # | Sub-step | Owner | Status |
|---|---|---|---|
| 3.1 | Split view — "Industry pattern" vs "Your context" with match indicators | System | 🔮 |
| 3.2 | Match confidence score per dimension (volume / regulatory / headcount / tech stack) | Agent | 🔮 |
| 3.3 | "Doesn't apply" callouts — *Capacity assumes centralized SOC; AAA Texas doesn't have one* | Agent | 🔮 |
| 3.4 | Translation cards — federation/regional adaptation of the industry pattern | Agent | 🔮 |
| 3.5 | Confidence bar on the use case (overall match quality) | System | 🔮 |

> **Why this is the missing piece today.** Discover and Research currently run side-by-side but don't *cross-reference*. The Match step is the McKinsey-style synthesis that turns *"here's the industry"* + *"here's you"* into *"here's why this works for you specifically."* High-leverage v1.1 work.

## Step 4 — Build the board-ready investment case

| # | Sub-step | Owner | Status |
|---|---|---|---|
| 4.1 | Year-1 gross savings (volume × cost × automation rate) | Agent | ✅ |
| 4.2 | Labor cost avoidance (FTE × deflection rate) | Agent | ✅ |
| 4.3 | Error reduction value (error rate × correction cost × volume) | Agent | ✅ |
| 4.4 | Implementation cost estimate | Agent | ✅ |
| 4.5 | NPV (3-year, 12% discount) | Agent | ✅ |
| 4.6 | IRR | Agent | ✅ |
| 4.7 | Payback period | Agent | ✅ |
| 4.8 | 6-dimension weighted investment score | Agent | ✅ |
| 4.9 | Sensitivity analysis (best/base/worst) | Agent | ✅ |
| 4.10 | Stakeholder voting panel | User · Colleague | ✅ |
| 4.11 | Use-case repository view — all prior cases, filterable | User | ✅ |
| 4.12 | Editable assumption sliders — re-compute live | User | ⬜ |
| 4.13 | Auto-pull org's own benchmarks (last quarter's actuals) | Agent | 🔮 |

---

# ARC 2 — SHAPE (Design)

Idea becomes architected artifact. Three sub-arcs running in any order: **Govern · Build · Context**. All three must complete before Execute unlocks.

## Step 5 — Govern (compliance + risk + AI registry)

| # | Sub-step | Owner | Status |
|---|---|---|---|
| 5.1 | AI Registry duplicate check — semantic similarity vs existing cases | Agent | ✅ |
| 5.2 | If match found → flag, allow extend-vs-link | User | 🟡 |
| 5.3 | If no match → mint a new Registry entry | System | ✅ |
| 5.4 | Compliance plan generation (review steps, regulatory, residency, HITL, audit, PII) | Agent | ✅ |
| 5.5 | Risk register with likelihood × impact × mitigation | Agent | ✅ |
| 5.6 | Guardrail recommendations for the agent architecture | Agent | ✅ |
| 5.7 | Per-domain regulatory pattern library (GDPR / FCA / OCC / EU AI Act / Basel III) | Agent | 🟡 |
| 5.8 | Compliance owner assignment | User | ⬜ |
| 5.9 | Compliance sign-off workflow (visible state on the 1-pager) | User | ⬜ |
| 5.10 | Auto-detect newly-published regulation that affects this case | Agent | 🔮 |

## Step 6 — Build (architecture)

Reuse first. Build only what the registry doesn't already have.

| # | Sub-step | Owner | Status |
|---|---|---|---|
| 6.1 | Registry asset check — query agents/tools/models matching the use case | Agent | ✅ |
| 6.2 | Show matched assets with reuse/extend recommendation | System | ✅ |
| 6.3 | Business blueprint — swim-lane process flow | Agent | ✅ |
| 6.4 | Technical blueprint — agent types · tools · models · guardrails · data flow | Agent | ✅ |
| 6.5 | Build Canvas — drag/match assets, flag gaps | User · System | 🟡 |
| 6.6 | "Needs build" markers on missing components | System | 🟡 |
| 6.7 | Auto-register new components as Registry draft entries | System | ⬜ |
| 6.8 | Model recommendation matched to use case complexity | Agent | ✅ |
| 6.9 | Cost-aware model selection (cheap router → expensive reasoner) | Agent | 🔮 |

## Step 7 — Context (operating model)

What it takes to run this in production.

| # | Sub-step | Owner | Status |
|---|---|---|---|
| 7.1 | People plan — FTE roles, count, skills, redeployment opportunities | Agent | ✅ |
| 7.2 | Cost model — LLM API + infra + personnel + monitoring + governance | Agent | ✅ |
| 7.3 | Production KPIs — deflection · accuracy · latency · CSAT · cost-per-tx | Agent | ✅ |
| 7.4 | Support model — escalation path, HITL SLAs, incident response | Agent | ✅ |
| 7.5 | Improvement loop — feedback capture, retraining cadence, eval schedule | Agent | ✅ |
| 7.6 | Year-1 vs steady-state cost breakdown | Agent | ✅ |
| 7.7 | Metrics dashboard spec — what to measure, at what threshold | Agent | ✅ |
| 7.8 | Headcount plan — new hires + redeployments quantified | Agent | ✅ |
| 7.9 | Org-specific labour cost calibration | System | ⬜ |
| 7.10 | Sensitivity on operating cost (LLM price changes, volume spikes) | Agent | 🔮 |

---

# ARC 3 — SELL (Adopt, runs in parallel)

Coalition-building. The case earns legitimacy *while* it's being built — not after Design completes. See [`skill-adoption.md`](./skill-adoption.md) §3b for the full 12-step Adopt workflow.

**Summary of Adopt sub-arcs** (mirror of `skill-adoption.md` §3b):

| Step | Title | Status summary |
|---|---|---|
| A1 | Pick a use case to champion | ✅ (single-owner) · 🔮 multi-owner |
| A2 | Build the pitch (8 phase slots + hero + open questions) | ✅ |
| A3 | Generate the canonical 1-pager | ✅ |
| A4 | Share the pitch (link + Slack/email/exec/deck artifacts) | ✅ (clipboard) · ⬜ real integrations |
| A5 | Build the coalition (MVC + candidate routing) | ✅ |
| A6 | Receive feedback (reactions / comments / endorsements) | ✅ |
| A7 | Decide on each piece of feedback (Inbox) | ✅ |
| A8 | Refine the case via Adoption Agent | ✅ (deterministic clustering) · ⬜ embeddings |
| A9 | Track legitimacy (Score + decay) | ✅ |
| A10 | Earn the next conversation (CFO / board) | ✅ (advisory) · ⬜ enforce |
| A11 | Watch the case mature (Activity) | ✅ stream · 🟡 refinement history |
| A12 | Hand off to Execute | 🟡 (today: discover→solution, not pitch→solution) |

**Crucial difference from the old PRD:** Adopt is *not* a sub-phase of Design that runs after Govern/Build/Context. It runs **in parallel** with every phase from Discover onward. The 1-pager exists from the moment Discover lands its first slot. The coalition forms as the case matures. This is why the workspace has a global `UseCasePicker` and `UseCaseStrip` — the active case is workspace-wide context, not Design-bound.

---

# ARC 4 — SHIP (Execute)

Design becomes deployable. Two sub-arcs: **Prototype · Solution**.

## Step 8 — Prototype

Live agentic workbench. Run the case architecture against test inputs, iterate prompts, watch evals.

| # | Sub-step | Owner | Status |
|---|---|---|---|
| 8.1 | Agent Console — run agents against test inputs, see step-by-step execution | User | 🟡 |
| 8.2 | Streaming log — tool calls · retrieval · confidence · guardrail checks | System | 🟡 |
| 8.3 | Test suite — upload or define cases with expected outputs | User | ⬜ |
| 8.4 | Prompt editor — inline edit system prompts + guardrails | User | 🟡 |
| 8.5 | Eval runner — runs against criteria defined in Build | System | ⬜ |
| 8.6 | Performance panel — latency · tokens · accuracy vs Context KPIs | System | 🟡 |
| 8.7 | Resume prior prototype state (test runs, prompt versions, eval results) | System | ⬜ |
| 8.8 | Side-by-side prompt comparison | User | 🔮 |
| 8.9 | Production-shadow mode — run live traffic in dry-run | System | 🔮 |
| 8.10 | A/B testing harness | System | 🔮 |

## Step 9 — Solution

The implementation package. PRD, project plan, deployment spec. All sourced from the pitch + design artifacts.

| # | Sub-step | Owner | Status |
|---|---|---|---|
| 9.1 | Auto-generate PRD from accumulated phase outputs | Agent | 🟡 |
| 9.2 | PRD pulls from pitch slots (not raw Discover output) | Agent | ⬜ |
| 9.3 | Project plan — phases · milestones · dependencies · risks · resources · gates | Agent | ✅ |
| 9.4 | Deployment spec — infra · integrations · security · monitoring · rollback | Agent | ✅ |
| 9.5 | Engineering handoff pack (PRD + plan + spec + prototype state) | System | ⬜ |
| 9.6 | Registry record → "In Execution" status | System | ✅ |
| 9.7 | Post-handoff lock (case becomes read-only) | System | ⬜ |
| 9.8 | Post-deployment retro folded back into the case | User | 🔮 |
| 9.9 | Production metrics dashboard live-linked into Activity | System | 🔮 |
| 9.10 | Use-case fork for federation entity adaptation | User | 🔮 |

---

## The vibe-coding feel — what makes it different from a PM tool

Five properties define the experience. If any of these fade, the metaphor breaks.

1. **Agent-first, human-directed.** Every phase has an agent that does the heavy lifting. The user supplies the prompt and the directorial calls — *use this benchmark, drop that risk, sharpen this number.* The agent never blocks; the user never has to start from a blank page.

2. **Always running, always resumable.** The workspace remembers everything. Step out for a week and come back to exactly where you were — same active case, same draft, same pitch slot in progress.

3. **Loose to tight.** Discover is loose — free text. By Solution it's tight — a PRD with exact specs. The workflow moves the user up the formality gradient without forcing it.

4. **Outside-to-inside, transparently.** Every external claim cites its source. Every inside signal traces back to the words the user typed. Trust is built by traceability.

5. **The artifact is the conversation.** The 1-pager isn't a deck the user emails around. It *is* the URL their colleagues react on. By the time it's signed off, the artifact has a social biography.

---

## How to add complexity

Same convention as `skill-adoption.md` §3b — rows in the appropriate Step's table.

- **New sub-step inside an existing Step** → add a row, give it a status.
- **New Step inside an existing Arc** → insert with a clear protagonist intent.
- **New Arc** → only if the journey gains a fundamentally new phase. (Example: a hypothetical *"Scale"* arc post-Ship — multi-region rollout, federation cascade. Don't add until needed.)
- **Cross-cutting feature that touches multiple Steps** (notifications, search, mobile, permissions) → list once in the Future Complexity section of `skill-adoption.md` §16, cross-reference here.

---

## Where the workspace lives

| Arc | Route(s) | Component(s) |
|---|---|---|
| **Sense — Discover** | `/plan/discover` | `app/(workspace)/plan/discover/page.tsx` |
| **Sense — Research** | `/plan/research` | `app/(workspace)/plan/research/page.tsx` |
| **Sense — Invest** | `/plan/invest` | `app/(workspace)/plan/invest/page.tsx` |
| **AI Registry** (cross-arc) | `/registry` | `app/(workspace)/registry/page.tsx` |
| **Shape — Govern** | `/design/govern` | `app/(workspace)/design/govern/page.tsx` |
| **Shape — Build** | `/design/build` | `app/(workspace)/design/build/page.tsx` |
| **Shape — Context** | `/design/context` | `app/(workspace)/design/context/page.tsx` |
| **Sell — Adopt** | `/design/adopt/{,pitch,coalition,inbox,activity}` | full Adopt section, see `skill-adoption.md` |
| **Ship — Prototype** | `/execute/prototype` | `app/(workspace)/execute/prototype/page.tsx` |
| **Ship — Solution** | `/execute/solution` | `app/(workspace)/execute/solution/page.tsx` |
| **Public share** | `/share/[caseId]?token=…` | `app/share/[caseId]/page.tsx` |

---

## Changelog

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-05-20 | Initial workflow doc. Reframes the workspace as vibe-coding for use cases. Four arcs (Sense → Shape → Sell → Ship) with Adopt running in parallel. 9 top-level Steps across the journey. Status tagging from `skill-adoption.md` carried forward. |

---

*Adapteam AI — Product Mindset*
*adapteam-workspace-workflow.md · v1.0 · 2026-05-20*
*Status: living workflow. Extend by adding sub-steps to the appropriate Step.*
