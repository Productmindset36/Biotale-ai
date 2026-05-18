# Adapteam AI Workspace — Product Requirements Document

**Product:** Adapteam AI AI Adoption Intelligence Platform  
**Module:** Workspace  
**Version:** 1.0  
**Status:** Draft  
**Owner:** Product Mindset  
**Date:** May 2026  

---

## 1. Executive Summary

The Workspace is the authenticated shell a user enters after logging in to Adapteam AI. It is the operational core of the platform — the place where AI adoption happens, not just where it is planned.

The Workspace is structured around a single, opinionated lifecycle:

```
Plan  →  Design  →  Execute
               ↕
          AI Registry
```

**Plan** frames the problem and surfaces the right use case to work on next.  
**Design** structures how that use case will be built, governed, and adopted.  
**Execute** turns the design into a technical implementation and project plan.  
**AI Registry** is the enterprise source of truth — every use case, agent, tool, and model is registered here and referenced across all three phases.

The Workspace is not a project management tool. It is an **AI adoption intelligence layer** that makes the decision of *what to build*, *how to build it*, and *how to govern it* faster, more evidence-based, and repeatable at scale.

---

## 2. Problem Statement

Enterprise AI teams face a consistent set of failure modes:

| Failure mode | What it looks like |
|-------------|-------------------|
| **Ideas with no structure** | Scattered AI ideas in slide decks, emails, and whiteboards — never consolidated, never prioritised |
| **Pilots that never ship** | 68% of AI pilots fail to reach production (Deloitte, 2024). The gap between idea and implementation is structural, not technical |
| **No institutional memory** | When the same use case is proposed again six months later, nobody knows it was already tried |
| **Governance as afterthought** | Compliance, risk, and governance are bolted on at the end, delaying deployment or creating regulatory exposure |
| **Agents built in silos** | Teams build redundant agents and tools with no visibility into what already exists in the organisation |
| **No repeatable framework** | Each use case reinvents the wheel — discovery, investment case, architecture, adoption plan all done from scratch |

The Workspace solves all of these with four pages that enforce a structured, repeatable AI adoption cycle — without being bureaucratic.

---

## 3. Users & Personas

| Persona | Role | Primary need |
|---------|------|-------------|
| **Navin Peiris** | VP Strategy & AI | Oversee the full AI programme, prioritise investments, present to board |
| **Sarah Mitchell** | CFO | Financial justification, ROI defensibility, cost avoidance tracking |
| **Michael Tanaka** | CTO | Technical architecture, feasibility, integration complexity, security |
| **Anika Kapoor** | CCO | Compliance posture, regulatory alignment, governance plan |
| **Julia Lindqvist** | VP Operations | Operating model, FTE redeployment, production support requirements |
| **David Rodriguez** | CRO | Revenue impact, customer experience, competitive positioning |

**Primary user** for the Workspace: **Navin Peiris** — the AI programme lead responsible for moving ideas from proposal to production.

---

## 4. Design Principles

1. **One source of truth.** A use case lives in one place (AI Registry) and every phase references it. No duplication.
2. **Continue where you left off.** Every page shows prior work. The platform remembers context across sessions.
3. **Agentic, not bureaucratic.** AI agents do the heavy lifting — extracting signals, generating investment cases, producing architecture blueprints. The user directs; the platform executes.
4. **Progressive disclosure.** Simple view by default. Depth on demand. A use case card shows the headline; drilling in reveals the full financial model, architecture, and governance plan.
5. **Evidence-based decisions.** Every recommendation is grounded in the user's own data (pain signals, headcount, volumes) plus external benchmarks (McKinsey, Gartner, Forrester). Nothing is generic.
6. **Governance built in.** Compliance, risk, and AI registry steps are embedded in the design phase — not added at the end.

---

## 5. Workspace Architecture

### 5.1 Shell

The Workspace shell is a persistent application frame:

```
┌─────────────────────────────────────────────────────────┐
│  TOPBAR  — Breadcrumb · Search · Notifications · Profile │
├──────────┬──────────────────────────────────────────────┤
│          │                                              │
│ SIDEBAR  │           MAIN CONTENT AREA                  │
│          │                                              │
│  Plan    │   (rendered by active page)                  │
│  ├ Discover                                             │
│  ├ Research                                             │
│  └ Invest                                               │
│                                                         │
│  AI Registry                                            │
│                                                         │
│  Design                                                 │
│  ├ Adopt                                                │
│  ├ Build                                                │
│  ├ Context                                              │
│  └ Govern                                               │
│                                                         │
│  Execute                                                │
│  ├ Prototype                                            │
│  └ Solution                                             │
│          │                                              │
├──────────┴──────────────────────────────────────────────┤
│  USER — Avatar · Name · Role · Org                       │
└─────────────────────────────────────────────────────────┘
```

### 5.2 Sidebar Navigation

first time user goes through onboarding experience 

| Section         | Items                         | Notes                                            |
| --------------- | ----------------------------- | ------------------------------------------------ |
| **Plan**        | Discover, Research, Invest    | First entry point for new users                  |
| **AI Registry** | (standalone)                  | Persistent reference layer; visible at all times |
| **Design**      | Adopt, Build, Context, Govern | Unlocks after a use case is selected from Plan   |
| **Execute**     | Prototype, Solution           | Unlocks after Design phase items are completed   |

- design phase :  business blue print and technical blue print and high level cost model (people, and tokens)
- execute phase : wirte MD files and setup for cludecode (skills + rules) (phase 1 )
	- setup a first version (phase 2)


**Active use case context strip** appears below the topbar when a use case is in progress — showing the use case name, current phase, score, and a "resume" indicator. This persists across all four pages.

---

## 6. Page 1 — Plan

### 6.1 Purpose

Plan is where ideas become structured use cases and structured use cases become investment decisions. It has three functions:

1. **Capture** — take a raw problem statement, operational pain, or AI idea and turn it into a structured use case
2. **Consolidate** — view all use cases the organisation has ever generated, filter by status, score, and team
3. **Pick** — select the use case to move forward with and carry it into Design

Plan is also the user's **re-entry point**. When they return to the platform after a break, Plan shows them exactly where they left off.

### 6.2 Sub-pages

#### 6.2.1 Discover

**What it does:** Converts a raw operational problem into a structured AI use case with financial signals and a quadrant placement.

**Entry states:**
- New user: blank canvas with guided prompts
- Returning user: last session surfaced automatically with "Resume where you left off" CTA

**Core interaction — Discover Agent:**

The user describes their problem in plain language in a free-text field. The **Discover Agent** processes the input in real-time (~240ms throttle) and extracts structured signals:

| Signal extracted | Example input trigger |
|-----------------|----------------------|
| TAT (turnaround time) | "takes 3 weeks", "103 days average" |
| Rework rate | "manual corrections", "has to be re-done", "error rate" |
| Volume | "500 applications per month", "50,000 daily transactions" |
| Case cost | "$3,700 per case", "$45 per receipt processed" |
| Regulatory context | "GDPR", "FCA", "Basel III", "OCC consent order" |
| Investment horizon | "this quarter", "next year", "strategic priority" |
| Headcount signal | "team of 6", "can't hire fast enough", "agency spend" |

Each signal renders as a live chip in an intelligence panel alongside the textarea. As the user continues typing, the panel builds — the investment case constructs itself from the user's own words.

**Output from Discover:**
- Structured use case object with title, problem statement, objective, and extracted signals
- Preliminary quadrant placement (Invest / Moonshot / Harvest / Hold) with reasoning
- Preliminary financial estimate (savings range, payback estimate)
- Use case saved to AI Registry draft state automatically

**Resume state:**
The last in-progress Discover session is surfaced on page load with the partial extraction visible. The user can continue from exactly where they stopped — the extracted signals, the input text, and the partial use case are all preserved.

**Key UI components:**
- Pain mapping textarea (full-width, large, placeholder-guided)
- Live intelligence panel (right side) — streaming signal chips as they are extracted
- Quadrant preview — live placement as signals accumulate
- Financial estimate bar — builds as volume/cost/headcount signals are detected
- Discover Agent status indicator — "Analysing…" / "Extracting signals…" / "Ready"

---

#### 6.2.2 Research

**What it does:** Validates and enriches the use case with market data, peer benchmarks, competitive context, and external research — so the investment case is grounded in evidence, not just internal opinion.

**Core interaction — Research Agent:**

Given the structured use case from Discover, the Research Agent:

1. Pulls relevant industry benchmarks (McKinsey, Gartner, Forrester, IDC, Deloitte) matched to the use case domain
2. Identifies peer adoption data — what percentage of similar organisations are doing this, at what maturity level
3. Surfaces competitive context — what competitors have announced or deployed
4. Identifies regulatory tailwinds or headwinds relevant to the use case
5. Generates a market sizing estimate (TAM, SAM, SOM) contextualised to the org's footprint

**Output from Research:**
- Market benchmarks panel (sourced, cited, specific to use case domain)
- Peer adoption rate and maturity comparison
- Competitive landscape snapshot
- Regulatory context summary
- Updated financial estimate with external data incorporated

**Key UI components:**
- Source cards — each benchmark shown as a card with claim, source, year, and relevance score
- Peer comparison bar — where the org sits vs industry average vs leader
- Competitive matrix — simplified view of what peers have deployed
- Citations sidebar — all sources listed with links for review

---

#### 6.2.3 Invest

**What it does:** Produces a board-ready investment case for the use case — NPV, IRR, payback period, sensitivity analysis, and a weighted investment score.

**Core interaction — Investment Case Builder:**

Combines the signals from Discover (internal data) with the benchmarks from Research (external data) to produce a full financial model:

| Financial output | Inputs used |
|-----------------|-------------|
| Year 1 gross savings | Volume × cost-per-unit × automation rate |
| Labor cost avoidance | FTE cost × deflection rate |
| Error reduction value | Error rate × correction cost × volume |
| Implementation cost | Scoping estimate based on use case complexity |
| NPV (3-year, 12% discount) | All above, discounted |
| IRR | Internal rate of return on investment |
| Payback period | Break-even month |
| Investment score | Weighted composite across 6 dimensions |

**Investment scoring (6 dimensions):**

| Dimension | Weight |
|-----------|--------|
| Financial Return | 25% |
| Strategic Alignment | 20% |
| Technical Feasibility | 20% |
| Organisational Readiness | 15% |
| Risk Profile | 10% |
| Competitive Urgency | 10% |

**Stakeholder voting:**
Each use case in Invest shows a voting panel where named stakeholders (CFO, CRO, CTO, CCO, VP Ops) can cast votes. Top-voted use cases are surfaced as priority candidates for Design.

**Output from Invest:**
- Full financial model (3-year P&L, sensitivity analysis)
- Weighted investment score with per-dimension breakdown
- Stakeholder vote count and composition
- Formal use case record updated in AI Registry with financials attached
- "Move to Design" CTA unlocked when score ≥ threshold or explicit decision made

**Use Case Repository (Invest view):**

Below the investment case builder, **all previously generated use cases** are displayed as cards — filterable by:
- Status (Draft / Invest / In Design / In Execution / Deployed)
- Quadrant (Invest / Moonshot / Harvest / Hold)
- Team / function
- Score range
- Date created

A use case card shows: title, urgency band, score, yr-1 savings, payback, current status, and a "Resume" or "View" CTA. This is the user's **idea repository** — nothing is lost; everything is findable.

**Resume from prior session:**
If the user generated a use case in a previous session and left before completing the investment case, it appears in the repository with a "Continue" indicator showing which step was last completed.

---

### 6.3 Plan — Data Model

```
UseCase {
  id                  UUID
  title               string
  status              draft | invest | design | execute | deployed | hold
  quad                Invest | Moonshot | Harvest | Hold
  score               0–100
  team                string
  createdAt           timestamp
  updatedAt           timestamp
  lastActivePhase     discover | research | invest | design | execute
  lastActiveStep      string
  
  // Discover outputs
  problemStatement    string
  objective           string
  extractedSignals    Signal[]
  
  // Research outputs
  benchmarks          Benchmark[]
  peerAdoptionRate    number
  regulatoryContext   string[]
  
  // Invest outputs
  financials          FinancialModel
  investmentScore     InvestmentScore
  stakeholderVotes    Vote[]
}
```

---

## 7. Page 2 — Design

### 7.1 Purpose

Design is the agentic development lifecycle phase. It takes a use case that has been decided on in Plan and structures it for implementation — answering four questions in parallel:

1. **Govern** — What compliance, regulatory, and governance steps are required before this goes to production?
2. **Build** — What is the technical architecture? Which agents, tools, and models will power it?
3. **Context** — What does the operating model look like? Who supports it, what does it cost, how is it measured?
4. **Adopt** — Who are the stakeholders? What do they need to know? What AI literacy do they require?

These four sub-pages can be worked in any order but all four must be completed before Execute unlocks.

### 7.2 Active Use Case Context

At the top of every Design page, the active use case is shown:

```
┌──────────────────────────────────────────────────────┐
│  📋 Payroll Support Automation   Score: 95   Finance  │
│  Design phase  ·  Govern ✓  Build ●  Context —  Adopt — │
└──────────────────────────────────────────────────────┘
```

The user can switch to a different use case via the "Switch use case" control, which takes them back to Plan → Invest repository view.

### 7.3 Sub-pages

#### 7.3.1 Govern

**What it does:** Produces an AI governance plan for the specific use case — covering regulatory alignment, compliance steps, AI registry verification, and production readiness requirements.

**Core interaction — Governance Agent:**

1. **AI Registry check** — Is there an existing registered use case that matches this one? (semantic similarity search across registry)
   - If match found: flag it, show the existing entry, allow append or link
   - If no match: create a new AI Registry entry for this use case
2. **Compliance plan generation** — Based on the use case domain and regulatory context extracted in Discover, the Governance Agent produces a structured compliance checklist:
   - Review and approval steps required
   - Regulatory considerations (GDPR, FCA, OCC, SR 11-7, EU AI Act, Basel III — as applicable)
   - Data residency requirements
   - Human-in-the-loop requirements
   - Audit trail requirements
   - PII / data handling obligations
3. **Risk identification** — Surfaces the top risks for this use case with suggested mitigations
4. **Guardrail recommendations** — Specific guardrails the agent architecture should enforce

**Output from Govern:**
- AI Registry entry created or linked
- Compliance checklist (step-by-step, ownable, with completion tracking)
- Risk register (risks, likelihood, impact, mitigation)
- Guardrail list (mandatory enforcement rules for the agent architecture)
- Governance plan saved to AI Registry record

---

#### 7.3.2 Build

**What it does:** Produces the solution architecture for the use case — both a business-level blueprint and a technical-level blueprint.

**Core interaction — Solution Architecture Agent:**

1. **Registry asset check** — Query AI Registry for existing agents, tools, and models that match this use case
   - Show matched assets with reuse/extend recommendation
   - Highlight which components already exist vs what needs to be built
2. **Business blueprint** — High-level process flow showing:
   - Trigger → Agent steps → Human touchpoints → Output
   - Swim lane diagram by role (User / AI Agent / Validation / Human Review)
   - Integration points with existing systems
3. **Technical blueprint** — Architecture specification:
   - Agent types required (RAG, NLU, ML, Vision, Orchestration)
   - Tools required (connectors, data pipelines, security layers)
   - Model selection with rationale (Claude Sonnet for reasoning, Haiku for classification, Custom Ensemble for ML)
   - Guardrail layer placement
   - Data flow diagram
4. **Build canvas** — Interactive component assembler:
   - Drag and match agents, tools, and models from the AI Registry
   - Gaps (components not yet in registry) flagged as "needs build"
   - "Add to registry" flow for new components

**Output from Build:**
- Business blueprint (shareable, executive-readable)
- Technical blueprint (developer-ready architecture spec)
- Component list: agents, tools, models — sourced from registry + gaps identified
- All new components added to AI Registry as draft entries
- Build canvas state saved and resumable

---

#### 7.3.3 Context

**What it does:** Defines the operating model — what it takes to support this use case when it goes to production.

**Core interaction — Operating Model Agent:**

Produces a structured operating model covering:

| Dimension | What is defined |
|-----------|----------------|
| **People** | Roles required in production (FTE type, count, skills), roles that can be redeployed |
| **Costs** | Ongoing run cost breakdown: LLM API, infrastructure, personnel, monitoring, governance |
| **Metrics** | Production KPIs — deflection rate, accuracy, latency, CSAT, cost-per-transaction |
| **Support** | Escalation path, human-in-the-loop SLAs, incident response |
| **Improvement** | Feedback loop mechanism, retraining cadence, eval schedule |

**Data sources used:**
- Internal: extracted signals from Discover (headcount, volume, costs)
- External: industry benchmarks for comparable deployments (Forrester TEI studies, published operating models)
- Registry: existing agents and tools inform run-cost estimates

**Output from Context:**
- Operating model document (people / costs / metrics / support / improvement)
- Run-rate cost estimate (Year 1 and steady-state)
- Metrics dashboard spec (what to measure, at what threshold)
- Headcount plan (new hires needed, redeployment opportunities)

---

#### 7.3.4 Adopt

**What it does:** Produces the AI adoption and change management plan — ensuring the right people are engaged in the right way before, during, and after deployment.

**Core interaction — Adoption Planning Agent:**

1. **Stakeholder identification** — Based on use case domain and org context, surfaces the roles that need to be engaged:
   - Sponsors (exec sign-off required)
   - Champions (active advocates needed)
   - Affected users (will use or be displaced by the AI)
   - Reviewers (governance, legal, compliance)
2. **Communication plan** — What each stakeholder group needs to know, when, and in what format
3. **AI literacy mapping** — What level of AI understanding each group requires, matched to learning resources:
   - Executive briefing (30 min)
   - Practitioner training (half-day)
   - Technical onboarding (full day)
   - Compliance briefing (regulatory-specific)
4. **Adoption timeline** — Phased rollout plan:
   - Pre-launch (governance sign-off, training, comms)
   - Pilot (limited rollout, feedback capture)
   - Scale (full deployment, monitoring)
   - Optimise (continuous improvement, feedback loop)

**Output from Adopt:**
- Stakeholder map with roles, influence level, and engagement plan
- Communication plan (audience / message / channel / timing)
- AI literacy plan (audience / level / resources / owner)
- Adoption timeline (phases, milestones, owners)

---

### 7.4 Design — Completion State

When all four sub-pages are complete:
- Design phase status updates to ✓ Complete in the active use case context strip
- AI Registry record updated with governance plan, architecture, operating model, and adoption plan attached
- Execute phase unlocks
- Summary card displayed: "Design complete — N components in build, N governance steps defined, N stakeholders mapped"

---

## 8. Page 3 — Execute

### 8.1 Purpose

Execute is where the design becomes a working implementation. It has two sub-pages:

- **Prototype** — rapid build and test in the agentic workbench
- **Solution** — production implementation plan, PRD, and project plan

Execute assumes Design is complete. All architectural decisions, governance requirements, operating model specifications, and adoption plans are treated as inputs.

### 8.2 Sub-pages

#### 8.2.1 Prototype

**What it does:** Provides a live agentic workbench where the user can run, test, and iterate on the use case architecture defined in Build.

**Core components:**

| Component | Description |
|-----------|-------------|
| **Agent Console** | Run agents against test inputs, see step-by-step execution, inspect intermediate outputs |
| **Streaming Log** | Live agent execution log — tool calls, retrieval results, confidence scores, guardrail checks |
| **Test Suite** | Upload or define test cases — expected inputs, expected outputs, pass/fail evaluation |
| **Prompt Editor** | Edit system prompts, guardrails, and tool configurations inline |
| **Eval Runner** | Run the agent eval criteria defined in Build against the current configuration |
| **Performance Panel** | Latency, token usage, accuracy metrics against the KPIs defined in Context |

**Prototype states:**
- **Not started** — empty workbench with component list from Build pre-loaded
- **In progress** — active test runs, partial eval results, prompt iterations saved
- **Ready for review** — eval criteria passing, performance within KPI thresholds, flagged for human sign-off

**Resume state:** All test runs, prompt versions, eval results, and performance data are persisted. The user returns to exactly the state they left.

---

#### 8.2.2 Solution

**What it does:** Produces the full technical implementation package — a PRD, a project plan, and the production deployment specification.

**Core outputs:**

**Product Requirements Document (PRD):**
- Executive summary of the use case (from Plan)
- Problem statement and objective (from Discover)
- Financial justification (from Invest)
- Architecture specification (from Build)
- Governance and compliance requirements (from Govern)
- Operating model (from Context)
- Adoption plan (from Adopt)
- Prototype results summary (from Prototype)
- Acceptance criteria
- Out of scope

**Project Plan:**
- Phase breakdown: Discovery → Build → Test → Pilot → Scale
- Milestones and estimated durations
- Dependencies and risks
- Resource requirements (FTE, tooling, budget)
- Sign-off gates (governance, compliance, executive)

**Production Deployment Spec:**
- Infrastructure requirements
- Integration specifications (APIs, connectors, data pipelines)
- Security and data handling requirements
- Monitoring and alerting configuration
- Rollback plan

**Output from Solution:**
- PRD document (downloadable, shareable)
- Project plan (timeline view, milestone list)
- Deployment spec
- AI Registry record marked as "In Execution"
- Handoff pack for the engineering team

---

## 9. Page 4 — AI Registry

### 9.1 Purpose

The AI Registry is the enterprise-level catalogue of everything the organisation has built, is building, or is planning to build with AI. It is the single source of truth that all three phases reference.

It answers three questions:
1. **What AI use cases does this organisation have?** (at every stage of maturity)
2. **What agents, tools, and models exist?** (available for reuse across any use case)
3. **What is the governance status of each asset?** (who approved it, under what conditions, with what guardrails)

### 9.2 Who uses the Registry

| User | How they use it |
|------|----------------|
| **AI programme lead** | Track all use cases, identify duplication, measure portfolio value |
| **Solution architect** | Find existing agents and tools before building new ones |
| **Compliance officer** | Verify governance status, audit trail, regulatory alignment |
| **CTO** | Technical asset inventory, integration map, model catalogue |
| **CFO** | Financial summary across the full AI portfolio |

### 9.3 Registry Structure

The Registry has four tabs:

#### 9.3.1 Use Cases

Every use case that has been created in Plan is registered here — from draft ideas to deployed solutions.

**Each use case record contains:**

| Field | Source |
|-------|--------|
| Title, description | Discover |
| Problem statement, objective | Discover |
| Extracted signals (TAT, volume, cost, regulatory) | Discover Agent |
| Market benchmarks | Research |
| Financial model (NPV, IRR, payback, score) | Invest |
| Stakeholder votes | Invest |
| Quadrant placement | Invest |
| Governance plan | Design → Govern |
| Architecture (business + technical blueprint) | Design → Build |
| Component list (agents, tools, models) | Design → Build |
| Operating model | Design → Context |
| Adoption plan | Design → Adopt |
| Prototype results | Execute → Prototype |
| PRD, project plan | Execute → Solution |
| Current status | Auto-updated across lifecycle |
| Owner, team | Profile |
| AI Registry ID | Auto-generated on creation |

**Status lifecycle:**

```
Draft → Invest → In Design → In Execution → Pilot → Deployed → Deprecated
                                                           ↕
                                                        Paused
```

**Filtering:**
- Status
- Quadrant (Invest / Moonshot / Harvest / Hold)
- Team / function
- Score range
- Date range
- Phase completed (Govern ✓ / Build ✓ / Context ✓ / Adopt ✓)

---

#### 9.3.2 Agents

Catalogue of all AI agents built, deployed, or planned within the organisation.

**Each agent record contains:**

| Field | Description |
|-------|-------------|
| Name, type | RAG / NLU / ML / Vision / Generative / Orchestration / Safety |
| Status | Active / Beta / Draft / Deprecated |
| Description | What it does |
| Capabilities | Tagged capabilities (semantic search, sentiment analysis, feature extraction, etc.) |
| Used in | Which use cases reference this agent |
| Performance metrics | Accuracy, latency, throughput (where available) |
| Governance status | Validated / Pending review / Not reviewed |
| Guardrails applied | List of active guardrails |
| Owner, team | |
| Registry ID | |
| Source | Internal / Marketplace |

**Reuse signal:** Agents used in multiple use cases are flagged with a ♻️ Reuse indicator and a count of how many use cases they serve.

---

#### 9.3.3 Tools

Catalogue of all integration tools, connectors, data pipelines, and infrastructure components available to AI agents.

**Each tool record contains:**

| Field | Description |
|-------|-------------|
| Name, type | Connector / Data / Security / Workflow / Comms |
| Status | Active / Beta / Draft |
| Description | What it enables |
| Capabilities | Tagged capabilities |
| Used by agents | Which agents depend on this tool |
| Used in use cases | Indirect usage via agents |
| Integration status | Connected / Configured / Pending |
| Owner, team | |
| Source | Internal / Marketplace |

---

#### 9.3.4 Models

Catalogue of all language models, ML models, and custom-trained models used or available.

**Each model record contains:**

| Field | Description |
|-------|-------------|
| Name, provider | Anthropic / OpenAI / Internal / Other |
| Model type | LLM / Embedding / ML ensemble / Custom |
| Context window | Token limit |
| Speed tier | Very fast / Fast / Medium |
| Cost tier | $ / $$ / $$$ / Self-hosted |
| Recommended for | Use case types it is best suited to |
| Used in | Use cases and agents referencing this model |
| Performance benchmarks | AUC-ROC (ML), accuracy, latency |
| Governance status | Approved / Pending / Not approved |
| Data residency | Where inference runs (cloud region / on-premise) |

---

### 9.4 Registry — Cross-Phase Registration Rules

The AI Registry is not manually maintained — it is auto-populated by platform actions:

| Trigger | Registry action |
|---------|----------------|
| Use case created in Discover | Draft use case record created |
| Use case scored in Invest | Financial model attached to record |
| Govern sub-page completed | Governance plan attached; status → In Design |
| Build sub-page completed | Component list (agents, tools, models) attached |
| New agent/tool identified in Build | Draft agent/tool record created in Registry |
| Prototype completed | Eval results attached to use case record |
| PRD published in Solution | Full record updated; status → In Execution |
| Deployment confirmed | Status → Deployed; production metrics tracking begins |

**Duplicate detection:** When a new use case is created in Discover, the Registry performs a semantic similarity search against all existing use cases. If a match above threshold is found, the user is alerted: *"A similar use case already exists — would you like to extend it or start fresh?"*

---

### 9.5 Registry — Build Canvas

The Registry includes a **Build Canvas** — an interactive tool for assembling the components needed for a specific use case:

1. Select a use case
2. Canvas auto-populates with all matched agents, tools, and models from the Registry
3. Encourage banner shows: *"N existing assets ready to reuse"*
4. User can add, remove, or replace components
5. Gaps (required components not yet in Registry) are flagged as "needs build"
6. Canvas state is saved and referenced in Design → Build

---

## 10. Cross-Page Features

### 10.1 Resume & Continuity

The most important cross-page feature. Every page in the Workspace shows the user's prior work and makes resuming frictionless:

| Location | Resume behaviour |
|----------|----------------|
| Plan → Discover | Last in-progress discovery session surfaced automatically |
| Plan → Invest | Use case repository shows all prior use cases with status |
| Design | Active use case context strip shows completion status of all four sub-pages |
| Execute → Prototype | Last prototype session state restored (test runs, prompt versions) |
| AI Registry | All records persist indefinitely; full history accessible |

### 10.2 Active Use Case Context Strip

A persistent banner that appears across all pages when a use case is actively being worked on:

```
┌────────────────────────────────────────────────────────────────┐
│  📋 Payroll Support Automation  ·  Finance  ·  Score: 95       │
│  Plan ✓  →  Design ● (Build in progress)  →  Execute —         │
│                                          [Switch use case ↓]   │
└────────────────────────────────────────────────────────────────┘
```

### 10.3 AI Registry Auto-Registration

Every meaningful action in the Workspace creates or updates a Registry record automatically. Users never need to manually register a use case — it happens as a by-product of doing the work.

### 10.4 Agentic Actions

Each page exposes one or more AI agents that do heavy lifting autonomously:

| Page / Sub-page | Agent | What it produces autonomously |
|----------------|-------|------------------------------|
| Discover | Discover Agent | Signal extraction, quadrant placement, financial estimate |
| Research | Research Agent | Benchmark retrieval, peer analysis, regulatory context |
| Invest | Investment Agent | Financial model, sensitivity analysis, investment score |
| Govern | Governance Agent | Compliance checklist, risk register, guardrail list |
| Build | Architecture Agent | Business blueprint, technical blueprint, component list |
| Context | Operating Model Agent | People / cost / metrics / support plan |
| Adopt | Adoption Agent | Stakeholder map, comms plan, literacy plan, timeline |
| Solution | PRD Agent | Full PRD document, project plan, deployment spec |

### 10.5 Notifications & Alerts

| Event | Notification type |
|-------|-----------------|
| Use case match found in Registry | In-app alert on Discover |
| Governance step requires human review | Email + in-app |
| Investment score crosses threshold | In-app on Invest |
| Prototype eval criteria passing | In-app on Prototype |
| Stakeholder vote received | Email + in-app |
| Use case moved to next phase | Email summary |

---

## 11. Technical Requirements

### 11.1 Performance

| Metric | Requirement |
|--------|-------------|
| Page load | <2 seconds |
| Discover Agent signal extraction latency | <250ms after keystroke |
| AI Registry search | <500ms |
| Agent run (Prototype) | Streaming; first token <2s |
| Build canvas auto-populate | <1s after use case selection |

### 11.2 Data Persistence

- All Workspace state persists across sessions indefinitely
- Use case records are versioned — every edit creates a new version with timestamp
- Deleted records are soft-deleted (recoverable for 90 days)
- AI Registry records are immutable once in Deployed status (governance requirement)

### 11.3 Access Control

| Role | Plan | AI Registry | Design | Execute |
|------|------|-------------|--------|---------|
| Viewer | Read | Read | Read | Read |
| Contributor | Create / Edit | Create / Edit | Create / Edit | Read |
| Reviewer | Read | Read + Approve | Read + Approve | Read |
| Admin | Full | Full | Full | Full |

### 11.4 Integrations

The Workspace connects to external systems via the tool registry:

- **Knowledge sources:** SharePoint, Confluence, Google Drive (RAG pipeline)
- **Communication:** Slack, email (notifications, approvals)
- **Identity:** SSO (SAML, OIDC)
- **Export:** PDF (PRD, investment case), CSV (registry export), JSON (API)

---

## 12. Success Metrics

| Metric | Definition | Target |
|--------|-----------|--------|
| Time-to-investment-case | Time from first Discover session to completed Invest page | <90 minutes |
| Time-to-design-complete | Time from Invest completion to all four Design sub-pages done | <1 week |
| Use case reuse rate | % of new use cases that reuse ≥1 existing registry asset | >40% |
| Design-to-execution rate | % of completed Design phases that proceed to Execute | >70% |
| Registry coverage | % of deployed AI use cases with complete Registry records | >90% |
| Session resume rate | % of returning users who resume an in-progress use case | >60% |

---

## 13. Out of Scope (v1.0)

- Real-time multi-user collaborative editing within a single use case record
- Native mobile application (web-responsive only)
- Direct integration with Jira / Azure DevOps for project plan sync
- Automated deployment pipelines (Execute produces the spec; deployment is handled by engineering)
- Usage analytics dashboard (tracked internally; not surfaced to users in v1.0)

---

## 14. Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | What is the minimum viable set of Design sub-pages required before Execute unlocks? All four, or configurable by org? | Product | TBD |
| 2 | Should AI Registry be accessible to non-Workspace users (e.g. read-only view for executives)? | Product | TBD |
| 3 | How is the Discover Agent powered — streaming inference, background batch, or hybrid? | Engineering | TBD |
| 4 | What is the duplicate detection similarity threshold for use case matching in Registry? | AI / Product | TBD |
| 5 | Does the PRD auto-generated in Solution require human editing before it is considered the official record? | Product | TBD |

---

*Adapteam AI — Product Mindset*  
*Document version: 1.0 · May 2026*  
*Status: Draft — pending stakeholder review*
