# adapteam.ai — Sitemap

The live source-of-truth for every page, navigation element, and section in the current app-router build. Generated 2026-05-18.

> The legacy `pages.md` describes the static-HTML era and is kept only for historical reference. This file supersedes it.

---

## Routes

| Path | Type | Auth | What it is |
|---|---|---|---|
| `/` | redirect | mixed | If signed in → `/dashboard`; else → `/landing.html` |
| `/landing.html` | static | public | Marketing site (Instrument Serif hero, AAA copy) |
| `/auth.html` | static | public | Clerk-wired auth — success routes to `/onboarding/chat` |
| `/onboarding/chat` | RSC + client | post-auth | 5-question conversational with the Discover Agent |
| `/onboarding/analyze` | client | post-auth | 6-sec animated analyze → AHA reveal card → CTA to `/dashboard` |
| `/dashboard` | RSC + client islands | auth | Workspace home: snapshot, KPI strip, use cases grouped by dept |
| `/plan/discover` | client | auth | Pain mapping textarea + live intelligence panel |
| `/plan/research` | client | auth | Market benchmarks · peer adoption · competitive · regulatory · market sizing |
| `/plan/invest` | client | auth | Financials / score / sensitivity / recommendation + use case repository |
| `/registry` | client | auth | Tabs: Use cases / Agents / Tools / Models |
| `/design/govern` | client | auth (gated) | Registry match · compliance checklist · risks · guardrails · data handling |
| `/design/build` | client | auth (gated) | Business + technical blueprint · agents · tools · models · gaps |
| `/design/context` | client | auth (gated) | People · run costs · metrics · support · improvement loop |
| `/design/adopt` | client | auth (gated) | Stakeholders · comms · literacy · adoption timeline |
| `/execute/prototype` | client | auth (gated) | System prompt editor · eval suite · performance card · test runs |
| `/execute/solution` | client | auth (gated) | Synthesized PRD: exec summary, problem, financials, architecture, plan, deploy spec |
| `/api/agent` | route | auth | Dispatches to `lib/aaa-catalog` mocks; LLM call when keys set |
| `/api/use-cases` | route | auth | DB-backed; falls back to catalog when empty/401 |

---

## Sidebar nav

| Group | Item | Route | Gating |
|---|---|---|---|
| — | Dashboard | `/dashboard` | none |
| **Plan** | Discover | `/plan/discover` | none |
|  | Research | `/plan/research` | none |
|  | Invest | `/plan/invest` | none |
| **Registry** | AI Registry | `/registry` | none |
| **Design** | Govern | `/design/govern` | unlocks when `activeId` is set |
|  | Build | `/design/build` | ↑ |
|  | Context | `/design/context` | ↑ |
|  | Adopt | `/design/adopt` | ↑ |
| **Execute** | Prototype | `/execute/prototype` | unlocks when all 4 Design phases marked complete |
|  | Solution | `/execute/solution` | ↑ |

**Sidebar header**: Logo · `adapteam.ai` · **Department dropdown** (AAA Texas / AAA Washington / The Auto Club Group / Auto Club Enterprises / CSAA Insurance Group / AAA Inc · Heathrow FL) — company "AAA Federation" is locked.

**Sidebar footer**: User tile → **User menu** (Reset onboarding · Clear workspace state · Sign out [muted]).

---

## Topbar (above main content)

| Element | Behavior |
|---|---|
| Breadcrumb root: `workspace` | → `/dashboard` (clickable) |
| Breadcrumb crumbs: `plan / discover` etc. | Each is a clickable Link; parents (`plan`, `design`, `execute`) route to first child; leaf is `aria-current="page"` |
| Spacer | flex-1 |
| Search input | placeholder UI; not wired |
| Notifications button | placeholder UI; not wired |

**Use-case strip** (visible on Design + Execute pages only): serif title from catalog · mono phase dots (Govern / Build / Context / Adopt / Prototype / Solution) · "Switch ↓" button → `/plan/invest`.

---

## Sections per page

| Page | Sections (top-to-bottom) |
|---|---|
| Dashboard | Display greeting · Onboarding banner (conditional) · AAA snapshot + KPI strip · Resume card · Your dept (cards) · Federation recommendations (cards) · Start something new (3 cards) |
| Discover | Page header · split: problem textarea + actions / live intelligence card (Title · Objective · Quadrant · Signals chips · Financials) |
| Research | Page header · agent panel: Benchmarks · Peer adoption · Competitive · Regulatory · Market sizing |
| Invest | Page header · agent panel: Financials grid · Investment score · Sensitivity table · Recommendation · Use case repository (7 cards) |
| Registry | Page header · tabs (Use cases / Agents / Tools / Models) · `ws-table` |
| Govern | Strip · header · Registry match · Compliance checklist · Risk register · Guardrails · Data handling |
| Build | Strip · header · Business blueprint · Tech blueprint (agents/tools/models) · Data flow · Gaps |
| Context | Strip · header · People · Run costs · Metrics · Support · Improvement loop |
| Adopt | Strip · header · Stakeholder map · Comms plan · Literacy · Adoption timeline |
| Prototype | Strip · header · System prompt editor / Performance metric card / Test runs |
| Solution | Strip · header · Exec summary · Problem · Justification · Governance · Acceptance · Out of scope · Project plan · Deployment spec |
| Onboarding chat | Topbar · chat head (display + progress dots) · chat stream (5 turns) · Generate footer |
| Onboarding analyze | Topbar · spinner + 5-step checklist → reveal card (eyebrow · title · 3 metrics · CTA) |

---

## Landing page sections (`/landing.html`)

| Order | Section |
|---|---|
| 1 | Nav (logo · "Sign in" · "Get Started") |
| 2 | Hero (eyebrow tick · serif display headline · Round Rock AAA copy · primary CTA) |
| 3 | Mockup card (pain framing) |
| 4 | Ticker (federation peer-proof line, repeating) |
| 5 | Features grid (3-up) |
| 6 | Long mockup (interactive workbench preview) |
| 7 | Live tick band ("27 federation clubs deployed Autonomous Roadside Triage this quarter") |
| 8 | Testimonial (Navin Peiris, AAA Texas) |
| 9 | Pricing (Founding $299 LTD · $10/mo) |
| 10 | Footer |

---

## State / persistence map

| Key | Where | Purpose |
|---|---|---|
| `ws.active` | localStorage + cookie mirror | Active use case ID — drives strip + mocks dispatch + Design unlock |
| `ws.completions` | localStorage | Per-use-case phase completion map (Discover ✓ etc.) — drives Execute unlock |
| `ws.draft.<id>.<phase>` | localStorage | Per-phase result payload (saved after running agent) |
| `ws.dept` | localStorage | Selected department in sidebar dropdown |
| `ws.onboarding` | localStorage | `{name, company, dept, pain, maturity, federationReuse}` |
| `ws.onboarding-completed` | localStorage | `"1"` flag — hides the onboarding banner |
| `__ws_active` | cookie | Server-side mirror of active-id + completions for first-paint Design/Execute lock |

---

## Component inventory

### Shell (`app/(workspace)/_components/`)

| File | Role |
|---|---|
| `Logo.tsx` | 3-path geometric mark from `design-system.md` |
| `Sidebar.tsx` | Server-rendered nav with active-state side rail; reads cookie for lock state |
| `Topbar.tsx` | Client breadcrumb + search + notifications |
| `DepartmentSelect.tsx` | Sidebar dropdown for federation entity |
| `UserMenu.tsx` | Sidebar footer menu (reset onboarding, clear state) |
| `UseCaseStrip.tsx` | Active use case strip above Design/Execute pages |
| `PhaseProgress.tsx` | Dot row showing Govern/Build/Context/Adopt/Prototype/Solution status |
| `LockGate.tsx` | Wraps sidebar groups whose lock state is reactive |
| `AgentPanel.tsx` | Generic phase shell — fetches mock fallback, renders result, marks complete |
| `WorkspaceBoot.tsx` | One-shot effect that seeds default active use case on first visit |

### Dashboard (`app/(workspace)/dashboard/`)

| File | Role |
|---|---|
| `page.tsx` | RSC shell — header, snapshot, KPI strip, "Start something new" |
| `DashboardClient.tsx` | Client islands: greeting, onboarding banner, use cases grouped by dept |
| `ResumeCard.tsx` | "Resume where you left off" card |
| `AnimatedNumber.tsx` | RAF-driven count-up with prefix/suffix preservation |

### Onboarding (`app/onboarding/`)

| File | Role |
|---|---|
| `layout.tsx` | Full-screen frame with brand + "Setup · 60 seconds" |
| `chat/page.tsx` | Scripted 5-turn conversation with typing indicator + chips |
| `analyze/page.tsx` | Animated checklist → reveal card |
| `onboarding.css` | Bubbles · chips · analyze steps · reveal card glow |

### Data (`lib/`)

| File | Role |
|---|---|
| `aaa-catalog.ts` | 7 use case summaries + per-use-case Discover + 3 themed phase bundles (ers/claims/threat) |
| `agent-prompts.ts` | LLM prompts (used when API key configured) |
| `workspace-state.ts` | localStorage + cookie persistence primitives |
| `hooks/useWorkspaceState.ts` | Reactive workspace state hook |
| `hooks/useOnboarding.ts` | Reactive onboarding answers + completion flag |

---

## Design tokens (`app/globals.css`)

- **Fonts**: `--serif: 'Instrument Serif'` · `--sans: 'Geist'` · `--mono: 'Geist Mono'`
- **Spacing**: `--space-1..8` on 8px base
- **Radius**: `--r-xs: 4px` · `-sm: 8px` · `-md: 12px` · `-lg: 16px` · `-pill: 999px`
- **Motion**: `--dur-fast: 120ms` · `-base: 200ms` · `-slow: 320ms` · `--ease: cubic-bezier(0.16, 1, 0.3, 1)`
- **Type scale**: display 48 · h1 32 · h2 20 · h3 14 · body 14 · metric 26/40 · eyebrow 11
- **Color**: single accent `--blue #0143FF`; semantic tones (`--bleed/blue/purple/amber/green/gold`) used only as data signals
