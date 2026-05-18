# adapteam.ai — Project Memory for Claude Code

> This file is loaded at the start of every Claude Code terminal session.
> Keep it under 200 lines. Full detail lives in `docs/` — reference with @docs/filename.md.

---

## What is adapteam.ai?

**adapteam.ai** is an AI adoption intelligence platform. It helps enterprise buyers discover, justify, and manage AI use cases — surfacing process gaps, ROI framing, and market intelligence in a structured, decision-ready format.

- **Pricing:** $10/month · $299 founding member lifetime deal
- **Stack:** Next.js 15 App Router · React 19 · Prisma · Clerk · Anthropic SDK · Google Generative AI
- **Fonts:** DM Serif Display (headings), DM Sans (body), JetBrains Mono (numbers)
- **Primary persona:** Navin Peiris, VP Technology & Data Insights · AAA Texas (Auto Club Enterprises). Demo data is themed around the American Automobile Association federation — see `company/AAA.md` for the source narrative (Capacity + DXC ERS triage, Salesforce Agentforce dispatch, CSAA / NetSuite, Darktrace Antigena, Norton 360, AAR network, Round Rock TX branch).

---

## Workspace structure (per PRD)

The post-login workspace is built around a four-section lifecycle: **Plan → Design → Execute**, with **AI Registry** as the persistent reference layer.

```
Plan  →  Design  →  Execute
            ↕
        AI Registry
```

Routes:

```
/dashboard
/plan/{discover,research,invest}
/registry
/design/{govern,build,context,adopt}    ← unlocks after a use case is selected
/execute/{prototype,solution}            ← unlocks after Design phases complete
```

Marketing pages stay as static HTML in `/public`: `landing.html`, `auth.html`, `onboarding.html`, `share.html`.

---

## Colour tokens

Single source of truth: `app/globals.css`.

```css
--bg:#F4F5F7;  --white:#FFFFFF;  --muted:#ECEEF2;  --muted2:#F8F9FA;
--border:#E2E4EA;  --border-l:#EDEEF2;
--blue:#0143FF;  --blue-bg:#EBF0FF;  --blue-dim:rgba(1,67,255,0.06);
--cyan:#20CEFE;
--green:#0D9668;  --green-bg:#E8F5EF;
--amber:#D97706;  --amber-bg:#FFF8EB;
--red:#DC2626;  --red-bg:#FFF1F1;
--purple:#7C3AED;  --purple-bg:#F3EEFF;
--gold:#C9A84C;  --gold-bg:rgba(201,168,76,0.1);
--bleed:#C8200E;  --bleed-bg:#FFF1EF;
--t1:#111827;  --t2:#4B5563;  --t3:#9CA3AF;  --t4:#D1D5DB;
```

---

## Page roster

| Route / file | Purpose |
|---|---|
| `public/landing.html` | Marketing homepage, founding-member pricing |
| `public/auth.html` | Signup/login split-screen (Clerk) |
| `public/onboarding.html` | 5-step org profiling flow |
| `app/(workspace)/dashboard` | Command centre, "resume where you left off" |
| `app/(workspace)/plan/discover` | Pain mapping → live signal extraction → quadrant placement |
| `app/(workspace)/plan/research` | Market benchmarks, peer adoption, competitive context |
| `app/(workspace)/plan/invest` | NPV/IRR investment case + stakeholder voting + use-case repository |
| `app/(workspace)/registry` | AI Registry — use cases, agents, tools, models |
| `app/(workspace)/design/govern` | Compliance plan, risk register, guardrails |
| `app/(workspace)/design/build` | Business + technical blueprint, build canvas |
| `app/(workspace)/design/context` | Operating model — people, costs, metrics, support |
| `app/(workspace)/design/adopt` | Stakeholder map, comms plan, literacy plan, timeline |
| `app/(workspace)/execute/prototype` | Agentic workbench — runs, test suite, eval, prompts |
| `app/(workspace)/execute/solution` | Generated PRD, project plan, deployment spec |
| `public/share.html` | CFO briefing export/share |

---

## Workspace state model

Prototype-grade persistence via **localStorage** with a `__ws_active` cookie mirror so server-rendered components (the Sidebar) can determine Design/Execute lock state on first paint.

Key files:
- `lib/workspace-state.ts` — typed accessors, cookie sync, completion tracking
- `lib/hooks/useWorkspaceState.ts` — React hook with `storage`-event sync
- `lib/agent-prompts.ts` — prompt templates for the 8 workspace AI agents
- `app/api/agent/route.ts` — generic dispatcher: `{ agent, useCaseId, inputs }`

Phases: `discover`, `research`, `invest`, `govern`, `build`, `context`, `adopt`, `prototype`, `solution`.

---

## Key design rules — never break these

1. **All backgrounds are light** — white or #F4F5F7.
2. **Text tokens:** use `--t1/t2/t3/t4` — never hardcode greys.
3. **Animations:** `fadeUp`, `slideRight`, `barGrow`, `pulse` — always use `var(--ease)`.
4. **Persona:** All references are **Navin Peiris**, VP Technology & Data Insights · AAA Texas (Auto Club Enterprises). Avatar initials: `NP`. The fictional org is the Round Rock, TX branch operating under the AAA federation alongside CSAA Insurance, AAR network, and AAA Inc (Heathrow, FL). See `company/AAA.md` for the canonical narrative.
5. **Brand text:** Always lowercase **`adapteam.ai`**.
6. **Urgency bands:** Cost Bleed (red/bleed), Falling Behind (blue), Ops Ceiling (purple), Double-Sided Risk (amber), Talent Hemorrhage (green), Moonshot (gold).
7. **Workspace nav is a single component** — `app/(workspace)/_components/Sidebar.tsx`. Don't hardcode sidebar HTML in pages.

---

## Reference docs

- @docs/design-system.md — full CSS token reference, component patterns
- @docs/pages.md — detailed spec for every page
- @docs/use-cases.md — seed use cases with full data
- @adapteam-workspace-prd.md — full workspace PRD
- @adapteam-workspace-sidebar.md — sidebar navigation spec
