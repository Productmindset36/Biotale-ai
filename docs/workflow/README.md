# Adapteam Workflow — Consulting Playbook (S1 → S10)

**Audience:** consulting principals, senior associates, and case team members using Adapteam.ai to generate client-ready AI use cases.
**Style:** internal MBB practice playbook. Frameworks named. Anti-patterns called by name. Partner voice.
**Companion docs:** see *Where this fits* below.

---

## What this folder is

Ten Steps, ten MDs. Each MD is the playbook for one Step in the workflow — written as a partner would brief an associate before a client engagement. Each Step file follows the same eight-section template so case teams can find the same answer in the same place every time.

Use these MDs:

- **Before kicking off an engagement** — read S1–S3 to scope the case structure
- **Mid-engagement** — open the S-file for the Step you're in to check the quality bar and anti-patterns
- **Reviewing an associate's deliverable** — use the *Quality bar* section as the review checklist
- **Onboarding a new case team member** — start with this README, then S1 + S8 (the two anchoring Steps)

---

## The four arcs

Adapteam takes a use case through four arcs. Sell runs in parallel with everything from S2 onward.

```
  SENSE  →  Outside meets inside     S1 · S2 · S3 · S4
            ↓
  SHAPE  →  Idea becomes artifact    S5 · S6 · S7
            ↓                          ↑
  SHIP   →  Artifact becomes system  S9 · S10
                                       │
            SELL (parallel) — S8 — coalition forms continuously from day 2
```

---

## The ten Steps at a glance

| # | Step | Arc | Owner (RACI) | Partner-quality output |
|---|---|---|---|---|
| **S1** | [Capture the operational problem](./S1-capture-problem.md) | Sense | Senior associate (R) · Partner (A) | Structured problem statement · extracted signals · 2–3 hypotheses |
| **S2** | [Pull market intelligence](./S2-pull-market-intelligence.md) | Sense | Associate (R) · Senior associate (A) | Cited research dossier · benchmark matrix · vendor landscape |
| **S3** | [Match outside to inside](./S3-match-outside-inside.md) | Sense | **Partner (R+A)** | Translated playbook · per-dimension match scores · "doesn't apply" callouts |
| **S4** | [Build the investment case](./S4-investment-case.md) | Sense | Senior associate (R) · Partner (A) | NPV/IRR/payback + 3-scenario sensitivity + 6-dim score |
| **S5** | [Govern (risk, compliance, registry)](./S5-govern.md) | Shape | Risk partner (R+A) | Compliance plan · risk register · guardrail list · HITL boundary |
| **S6** | [Solution architecture](./S6-architecture.md) | Shape | Digital partner (R+A) · Architect (R) | Business + technical blueprint · reuse manifest · gap list |
| **S7** | [Operating context](./S7-operating-context.md) | Shape | Op-strat partner (R+A) | Target operating model · FTE plan · cost model · KPI dashboard spec |
| **S8** | [Build the coalition (Adopt)](./S8-coalition-adopt.md) | Sell (parallel) | Transformation partner (R+A) · Engagement Manager (R) | 1-pager · coalition mosaic · feedback inbox · Acknowledgement Score |
| **S9** | [Prototype](./S9-prototype.md) | Ship | Senior associate (R) · Architect (A) | Working prototype meeting eval gate · prompt set · performance data |
| **S10** | [Solution PRD + handoff](./S10-solution-prd.md) | Ship | Partner (R+A) · Engagement Manager (R) | PRD · project plan with RACI · deployment spec · handoff pack |

---

## How the engagement runs

A typical 4–6 week engagement maps to Steps as follows:

```
Week 1   S1 (kickoff Monday)   S2 (research W–Th)   S3 (synthesis Fri)
Week 2   S4 (financials)       S5 (govern review)
Week 3   S6 (architecture)     S7 (operating)
Week 4   S9 (prototype)        — parallel —
Week 5–6 S10 (PRD + handoff)
                                ▲
       S8 (Adopt) starts day 2, runs continuously through Week 5
```

S8 is not week 6. S8 is the *spine* that keeps the case alive through every other Step. The 1-pager exists from the moment S1 has a problem statement.

---

## The eight-section template

Every S-file uses these sections in this order. Open any Step file and you'll know where to find:

1. **The consultant's intent** — what this Step is in plain language. Why a partner would name this Step.
2. **Inputs** — what the consultant brings · what Adapteam auto-pulls
3. **AI behaviour** — exactly what the underlying agent does. Output schema. Where AI hands back to human.
4. **Irreducibly human decisions** — every call the consultant must own and the consequence of getting each wrong.
5. **Output artifact** — internal data structure AND client-facing presentation form (slide / exhibit / table).
6. **Quality bar — partner-grade checks** — 6–10 yes/no checks. If any fail, the Step is not done.
7. **Frameworks woven in** — the MBB toolkit used. Each framework gets one line on *why this fits this moment*.
8. **Anti-patterns** — the five most common failure modes for this Step. Partner voice — what an experienced partner would say to an associate.

Plus a **Transition out** block and an **Example walkthrough** using the AAA Texas Roadside Triage seed case.

---

## How to extend a Step

When the practice learns a new framework or runs into a new failure mode, add it to the relevant S-file:

- **New framework** → add a row to the *Frameworks woven in* section with the one-line *why this fits*.
- **New failure mode** → add to *Anti-patterns* using the partner voice. Don't generalise — name the specific mistake.
- **New decision** → add a numbered row to *Irreducibly human decisions* with the consequence.
- **New quality check** → add to *Quality bar*. Must be yes/no, must be testable on the artifact alone.

Never edit *Output artifact* without updating the system (the typed schema lives in the codebase — see *Critical files* at the bottom of each S-file).

---

## Where this fits in the broader doc set

| Doc | What it covers | When to read |
|---|---|---|
| `adapteam-workspace-prd.md` | The master PRD | Onboarding to the platform |
| `adapteam-workspace-workflow.md` | The four-arc workflow narrative | Pre-engagement scoping |
| `adapteam-workspace-sidebar.md` | Workspace navigation reference | If you can't find a route |
| `skill-adoption.md` | Adopt section deep-dive (12 sub-steps) | When working in S8 |
| `docs/workflow/*` (this folder) | Per-Step playbooks | During engagement, every day |

---

## A note on the AAA Texas worked example

Five of the ten S-files trace one use case end-to-end: **Autonomous Roadside Triage & Dispatch** at AAA Texas (Round Rock branch, federation affiliate of Auto Club Enterprises). 2.4M roadside calls/yr at $83 Cost-per-Call. Capacity + DXC Technology + Amazon Lex stack. $4.7M Yr-1 savings, 5-month payback, score 92. This case exists in seed data and the workspace renders it on first boot.

The worked example is in **bold-italic prose** in each S-file, separated from the abstract template. Skim past it if you're not on a roadside-triage engagement.

---

## Quick reference — decision rights by Step

```
S1   Senior associate runs · Partner reviews
S2   Associate runs · Senior associate reviews
S3   Partner runs — this is the consulting moment, not delegable
S4   Senior associate runs · Partner reviews · CFO signs
S5   Risk partner runs · Engagement partner reviews
S6   Digital partner runs · Architect executes
S7   Op-strat partner runs · COO (client side) signs
S8   Transformation partner owns coalition · Engagement Manager runs week-to-week
S9   Senior associate runs · Architect reviews
S10  Partner writes executive summary · Senior associate assembles · Engagement Manager owns handoff
```

If a Step has no named partner role on a given engagement, escalate before starting it.
