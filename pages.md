# Biotale — Page Specifications

## Navigation / Routing

```
landing.html  ──▶  auth.html
                      │
              ┌───────┴────────┐
          new user         returning
              │                │
     onboarding.html    dashboard.html
              │                │
        dashboard.html   ┌─────┼──────────┬──────────┐
                         │     │          │          │
               ai-registry  workbench  investment  share
                                         -case
```

ARIS variant routing:
```
aris-onboarding.html ──▶ aris-usecases.html ──▶ aris-workbench.html
```

---

## landing.html

**Purpose:** Marketing homepage. Convert visitors to founding member sign-ups.

**Key sections:**
- Hero: "The AI adoption intelligence platform" — CTA → auth.html
- Social proof: ARIS, Gartner, McKinsey citation marks
- Feature blocks: Discovery → Justify → Manage
- Urgency bands explainer
- Pricing section: $10/mo · $299 founding member lifetime deal
- Footer with navigation

**Design notes:**
- Full-width, scroll page (not app shell)
- Uses Biotale blue gradient hero
- Founding member badge: `--gold` colour, `Founding` label
- All CTAs route to `auth.html`

---

## auth.html

**Purpose:** Signup and login. Two-column split screen.

**Layout:**
- Left column: Biotale logo, headline, 3 social proof stats, background pattern
- Right column: Tab switcher (Sign up / Log in), form fields, submit button

**Routing:**
- New signup → `onboarding.html`
- Returning login → `dashboard.html`

**Form fields:**
- Sign up: Full name, Work email, Company, Password
- Log in: Work email, Password

---

## onboarding.html (Biotale core)

**Purpose:** 5-step AI use case discovery flow.

### Step 1 — Org profile
- Role/title input
- Department selector
- Industry selector + custom industry option with related chip selector
- Org size selector
- AI goals chips (multi-select): reduce costs, improve compliance, eliminate bottlenecks, etc.
- Pain functions grid (max 3): Finance, HR, CX, Risk, Ops, etc.
- Regions grid: 9 regions, multi-select

### Step 2 — AHA moment (industry intelligence)
Fires immediately after Step 1. Shows real peer data.

`INDUSTRY_DATA` object keys: `Banking`, `Insurance`, `Manufacturing`, `Healthcare`, `Retail`, `Government`, `Logistics`, `Telecoms`, `default`

Each entry has: `peers`, `gap`, `velocity`, `savings`, `title`, `body`, `insight`, `ucCards[]`

4 use case quick cards rendered from `AHA_UCS` array — clicking any goes to Step 3.

Two CTAs: "Skip to analysis" → Step 4 · "Define objective" → Step 3

### Step 3 — Objective (optional)
- Contenteditable field pre-populated with industry-specific text
- 6 idea cards (clickable to fill textarea)
- 6 business metric inputs
- Moonshot toggle (shows textarea when ON)

### Step 4 — Sources (external only)
Three sections with `toggleSrc()`:
- Premium (McKinsey, Gartner, Forrester, Deloitte, MIT, Stanford) — max 3
- Academic (Stanford HAI, OECD, arXiv, BPM) — max 3
- Tech Benchmarks (OpenAI, Anthropic, Google, AWS) — max 3

### Step 5 — Claude API Analysis
6-step animated progress → Claude API call → JSON use cases → results

**Claude API call:**
```js
fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1000,
    messages: [{ role: "user", content: prompt }]
  })
});
```

Results show: gap statement, 5–10 use cases, workflow chain, build plan accordion (8 items each), actions bar.

**Actions bar CTAs:** Dashboard, Share, PPT, Email

**Known bugs (fixed):**
- `goTo()` uses `==` not `===` (loose equality)
- `setTimeout(buildAHA, 50)` for DOM readiness
- `_set()` null-guard helper for textContent
- `DOMContentLoaded` wrapping for init

---

## dashboard.html

**Purpose:** Command centre. First screen after onboarding.

**Layout:** App shell (256px sidebar + main)

**Topbar:** Biotale logo, breadcrumb, "Share briefing" CTA → `share.html`

**Sidebar sections:**
- Workspace: Dashboard (active), AI Discovery, Market Intelligence
- Build: AI Registry, AI Workbench, Investment Case
- Govern: Governance, Stakeholder Votes

**Main content:**
1. **KPI strip (4 cards)** — animated count-up on load: Use Cases Identified, Total Potential Savings, Avg Payback Period, Urgency Score
2. **Use case pipeline tabs** — All / Invest / Moonshot / Harvest / Hold — cards with urgency bands
3. **Next actions checklist** — checkable items, links to relevant pages
4. **Research pulse** — latest signal cards
5. **Activity feed** — timestamped event log
6. **Org health sidebar** — bar chart, status indicators
7. **Bloomberg ticker** — scrolling market intelligence strip at bottom

---

## workbench.html (Biotale core)

**Purpose:** 9-tab AI use case development IDE.

**Active use case:** Payroll Support Automation (score 95, Finance, Cost Bleed)

**Topbar:** Navy background, Biotale logo, breadcrumb, status dot (live), Run Agent CTA

**Left nav (200px):** Section labels + nav items with emoji icons and count badges

**Tab system (9 tabs):**
1. `overview` — Hero (blue gradient), problem statement, objective, 3 metric cards
2. `workflow` — BPMN-style pipeline builder with nodes, connectors, node inspector
3. `prompt` — Dark code editor + output panel, run button, Claude API integration
4. `evals` — Editable list of evaluation criteria with add/delete
5. `guardrails` — Editable guardrail rules with red accent
6. `data` — Data source configuration, connectors
7. `roi` — Financial model table, sensitivity sliders
8. `governance` — EU AI Act status, approval workflow
9. `collab` — Team members, comments

**Workflow nodes (Payroll use case):**
Employee Inquiry → Knowledge Retrieval → Payroll Agent → Guardrail Check → Respond/Escalate

---

## ai-registry.html

**Purpose:** Pick-and-choose marketplace for agents, tools, models. Build canvas on right.

**Layout:** App shell + two-panel (left browser + right build canvas)

**Left panel — 4 tabs:**
- Use Cases — cards with urgency band, KPIs, match pill
- Agents — Your Org / Marketplace sub-tabs
- Tools — Your Org / Marketplace sub-tabs
- Models — Your Org / Marketplace sub-tabs

**Marketplace sub-tabs:** Toggle between registered items (Your Org) and partner items (Marketplace)

**Your Org data:** 9 agents, 12 tools, 6 models
**Marketplace data:** 6 agents, 6 tools, 3 models

**Right panel — Build Canvas:**
- UC selector (shows selected use case name + meta)
- 3 assembly slots: Agents / Tools / Models
- Each slot: items with remove button (×), reuse flag (♻)
- Footer: Total / Reused / Marketplace counts + Clear / Save / Workbench buttons
- Auto-suggest on UC select: pre-populates slots with matched items
- Reuse encourage banner if existing org items in slots

**Key functions:**
- `selectUC(id)` — selects use case, auto-suggests, re-renders canvas
- `addToBuild(id, type, source)` — adds item to slot, toggles if already present
- `removeFromBuild(id, type)` — removes from slot
- `clearBuild(silent)` — clears all slots
- `renderBuildCanvas()` — updates right panel header, slots, footer

---

## market-intelligence.html

**Purpose:** Use case cards with urgency bands and research signals.

**Layout:** App shell

**Use case cards** with left accent band in urgency colour:
- Title, urgency badge, quadrant badge, status badge
- Description
- Workflow chain (step → step → ...)
- Metrics row: Year 1 savings, payback, IRR, score

**Right sidebar:** Research signals, industry pulse, recent signals

---

## investment-case.html (strategy-analysis.html)

**Purpose:** Board-ready AI investment case. Tabs + exportable view.

**6 tabs:**
1. Executive Summary — 4 KPI cards, Investment Thesis, AI Strategy Alignment (3 pillars)
2. Market & Sizing — TAM/SAM/SOM, industry adoption benchmarks with animated bars
3. Financial Model — 3-year table (savings / costs / net value / cumulative), sensitivity analysis
4. Competitive Landscape — comparison table vs competitors A, B, C, Industry Leader
5. Investment Scoring — 6-dimension spider: Financial Return (25%), Strategic Alignment (20%), Technical Feasibility (20%), Org Readiness (15%), Risk Profile (10%), Competitive Urgency (10%)
6. Stakeholder Voting — vote cards with live tally, closes March 7 2026

**Key numbers:**
- NPV: $4.8M at 12% discount rate
- IRR: 127%
- Payback: 7.2 months
- 3-yr net value: $3.3M
- Total investment Y1: $1.24M

**Citations:** McKinsey, Gartner, Deloitte, MIT Sloan/BCG, Forrester, IDC, Stanford HAI, OECD

---

## share.html

**Purpose:** Dual-mode briefing share flow — sender view + CFO recipient view.

**Sender mode (default):**
- Reviewer selection (avatars, checkboxes)
- Message composer
- Scope selection: Full briefing / Executive summary / Use case cards
- Deadline picker
- Send button → success animation

**Recipient/CFO mode (toggle):**
Full briefing document shown as if the CFO received it:
- Investment headline: "Your AI blindspot is costing $2.9M/yr"
- 4 metric cards
- Use cases ranked by vote count
- Financial table (3-year)
- Urgency statement
- Stakeholder voting (live tally)
- Biotale upsell (founding member CTA)

**Toggle:** "Preview as recipient" button switches between modes.

---

## aris-onboarding.html

**Purpose:** ARIS-branded 5-step process mining discovery. Same structure as Biotale onboarding but themed teal/navy and contextualised around process mining.

### Step 1 — Org profile
Industry selector (Banking/Insurance/Manufacturing etc.), org size, role, dept, AI goals, process areas grid (KYC, Payments, Loans, P2P, Compliance, O2C)

### Step 2 — AHA: Industry intelligence
`INDUSTRY_DATA` keys: `Banking`, `Insurance`, `Manufacturing`, `default`

Banking data: 103d onboarding, 39d KYC, 35% rework, −75% reduction possible.
McKinsey/Fenergo/PWC citations. 4 use case quick cards.

### Step 3 — Objective (optional)
6 ARIS-specific idea cards: KYC acceleration, mortgage processing, false positives, conformance, rework, case cost.

### Step 4 — Sources
- Management Consulting (McKinsey, PwC, Fenergo, Gartner, Forrester)
- ARIS Process Mining Accelerators (Loan, P2P, O2C, Hire-to-Retire, ServiceNow, JIRA)
- Academic (Stanford HAI, OECD, arXiv, BPM Conference)

### Step 5 — Analysis
6-step animation → shows 6 `RESULT_UCS` with full data → build plan accordions.

**ARIS sidebar** shows: benchmark bars (−75%, −70%, −25%), registry health, Navin Peiris user block.

---

## aris-usecases.html

**Purpose:** ARIS use case registry with BPMN process view and right-panel inspector.

**KPI strip:** 103d TAT, $3.73K case cost, 88.56% conformance, 35% rework (all with targets)

**Discovery phase stepper:** 01 Discovery ● 02 Insights · 03 Change · 04 Business Impact

**6 use cases:**
| ID | Title | Score | Status |
|----|-------|-------|--------|
| uc1 | KYC & Customer Onboarding | 96 | Active |
| uc2 | Compliance Conformance | 93 | Active |
| uc3 | False Positive Reduction | 90 | In Review |
| uc4 | Mortgage Processing | 87 | In Review |
| uc5 | Purchase-to-Pay (SAP) | 83 | Draft |
| uc6 | Full Process Intelligence Suite | 78 | Draft |

**Right panel (on card click):**
- UC summary with colour accent
- Encourage banner (teal): "X ARIS modules apply"
- BPMN process visualisation (navy dark)
- Before/after KPI comparison (red vs teal panels)
- ARIS modules to deploy (with descriptions)
- Next actions numbered list
- Open in Workbench CTA

---

## aris-workbench.html

**Purpose:** ARIS process mining IDE. KYC Onboarding use case.

**Status:** Partially built — Discovery, Root Cause, Conformance, Change tabs done. Business Impact tab needs completion.

**Topbar:** Navy, ARIS logo, breadcrumb, Live status dot + "2.48K cases loaded", Trigger Action CTA

**Left nav:** Process Mining section (Discovery, Root Cause Mining, Conformance, Change, Business Impact) + ARIS Suite section (BPMN Editor, KPI Dashboard, Connectors 550+, Notifications) + Quick stats

**UC Hero bar:** Dark navy, Cost Bleed + Invest badges, current KPIs: 103.76d TAT, $3.73K, 35% rework, Score 96

**5 phase tabs:**

**01 Discovery:**
- 3 KPI cards: TAT 103.76d (with customer/banking breakdown bars), KYC 39.23d (by group A/B/C), $3.73K case cost + false positive/rework
- Interactive BPMN lanes: Customer / Bank Office / KYC System — nodes clickable with toast
- Top 8 time-consuming activities bar chart
- Top 8 expensive activities bar chart

**02 Root Cause Mining:**
- Finding rows ranked by score (599 isRework, 522 non-compliant rule, 522 non-compliant case, 393 false KYC, etc.)
- Selected finding detail with distribution chart (24-bar histogram) + AI insight
- ARIS Recommendation banner → link to Change tab

**03 Conformance:**
- 4 KPI cards: 568 non-conformant, 1 issue type, +1.37wk impact, 88.56% rate
- Conformance/fitness bar visualisation
- Single conformance issue detail: "check of KYC results must not occur after check authorization signatures" — 100% of cases, +1.37wk TAT impact
- ARIS fix recommendation → link to Change tab

**04 Change & Actions:**
- 3 action trigger cards with dark code blocks:
  1. isRework alert → notify compliance lead
  2. Block: enforce KYC sequence (active)
  3. Document deadline email alert
- Each shows ARIS syntax with colour coding (`.kw`, `.val`, `.cmt`)

**05 Business Impact:** *(needs build)*
- Before/after KPI comparison panels (navy vs teal)
- Multi-line trend chart (TAT, KYC TAT, False Positive %, Rework %)
- Analyst quote cards (Forrester, Gartner)
