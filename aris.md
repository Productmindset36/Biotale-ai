# ARIS Process Mining — Context & Data Reference

## What is ARIS?

**ARIS** (Architecture of Integrated Information Systems) is Software AG's process intelligence platform. It combines:
- Process documentation (BPMN modelling)
- Process mining (event log analysis)
- Conformance checking (as-is vs to-be)
- Root cause analysis (AI-based)
- Action triggers (insight-to-action)
- Business impact monitoring

**Market position:**
- Forrester Wave Q3 2023: **Leader** (highest current offering score)
- Gartner Magic Quadrant 2023: **Leader**
- Gartner Critical Capabilities: **#1 in Digital Transformation and Automation Opportunities**
- 500+ successful process mining projects
- 550+ connectors
- 20+ years experience in Process Mining

---

## Source Documents (uploaded by user)

### 1. BPMN Sales Order Processing (ARIS, March 2023)
ARIS Enterprise BPMN collaboration diagram — Sales order processing as-is.
Three swim lanes: Local dealership sales rep / Regional sales administrator / PRO-ORDER.
Key steps: Check sales contract → Check customer master data → Enter vehicle data → Check stock → Allocate/Create sales order → Inform client.

### 2. ARIS Process Mining Banking Demo (November 2023, 18 slides)
Primary data source for all KPIs. Corporate customer onboarding use case.

**4-phase demo structure:**
- 01 Discovery — What is happening?
- 02 Insights — Why is it happening? (Root causes)
- 03 Change — How to set actions?
- 04 Business Impact — Monitoring results

**Key KPIs from demo:**
| Metric | Value |
|--------|-------|
| Total cases | 2,480 |
| Avg TAT Onboarding | 103.76 days |
| Avg TAT KYC | 39.23 days |
| Case cost (avg) | $3,730 |
| False positive rate | 9% |
| Rework rate | 35% |
| Conformance rate | 88.56% |
| Non-conformant cases | 568 |
| Conformance issue types | 1 |
| TAT impact of conformance issue | +1.37 weeks |

**Root cause findings (ranked by score):**
| Score | Finding | Cases | Symptom rate |
|-------|---------|-------|-------------|
| 599 | isRework = 1 | 881 | 83% |
| 522 | Non-compliant: Rule check | 1,550 | 63% |
| 522 | Non-compliant: Case compliance | 1,550 | 63% |
| 393 | false · KYC started | 545 | 79% |
| 360 | Yes · False Positive | 218 | 100% |
| 304 | Reviewer Role | 1,970 | 50% |
| 304 | Review customer (4-eyes principle) | 1,970 | 50% |
| 265 | customer onboarded · Current case status | 1,770 | 51% |

**Top 8 most time-consuming activities:**
1. Calculate risk rating (KYC Scoring) — 13.94d
2. Review customer (4-eyes principle) — 12.3d
3. Check of KYC results — 11.8d
4. Check document completeness — 11.4d
5. Request customer documents — 4.9d
6. Perform transaction analysis — 4.6d
7. Check identity — 3.1d
8. Identify source of wealth — 4.12d

**Top 8 most expensive activities:**
1. Review customer (4-eyes principle) — $2,700
2. Calculate risk rating (KYC Scoring) — $1,400
3. Check of KYC results — $640
4. Identify source of wealth — $444
5. Analyse ownership structures — $333
6. Perform transaction analysis — $333
7. Perform media search — $111
8. Initiate KYC (define risk class) — $80

**Conformance issue (single identified):**
> "check of KYC results must not occur after check autorization signatures"
> — 568 cases (100% of non-conformant), +1.37wk TAT, −0.05 activities per case

**Business Impact (before vs after transformation):**
| KPI | Before | After |
|-----|--------|-------|
| TAT Customer Onboarding | 103.76d | 77.94d |
| KYC Turn around time | 39.23d | 37.22d |
| Costs | 3.73k | 2.47k |
| False positive | 9% | 7% |
| Rework % | 35% | 24% |

### 3. ARIS Sales Deck (April 2023)
7 biggest business challenges (Forbes): Inflation, Supply Chain, Customer Expectations, Digital Transformation, War for Talent, Data Security, Sustainability.

Outcomes claimed:
- 20–50% cost reduction
- 60% NPS improvement
- 60% productivity improvement
- 40% operational efficiency
- 42% employee motivation
- 46% customer trust
- 60% revenues

Customer proof points:
- Leading global bank: onboarding 11 days → less than 1 hour
- City administration: approval 3 months → 21 days
- Leading German insurance: process costs −20%
- Specialist in payments: hundreds of thousands CHF savings

---

## Industry Benchmarks (McKinsey, Fenergo, PWC)

| Process | Current avg | Target | Source | Reduction |
|---------|------------|--------|--------|-----------|
| Corporate onboarding | 100 days | 25 days | McKinsey / PWC | −75% |
| KYC review duration | 31–60 days | 15 days | Fenergo / McKinsey | −70% |
| KYC review cost | $1,500–$3,500 | $1,500 | Fenergo / McKinsey | −25% |
| Mortgage processing | 46 days | 37 days | McKinsey | −20% |

---

## ARIS Process Mining Accelerators (Ready-to-use)

Pre-built mining templates that deploy in days:

| Category | Accelerator |
|----------|------------|
| Banking | Loan Application |
| Procurement | Purchase-to-Pay for SAP®, Purchase-to-Pay for Oracle® |
| Service Management | Incident-to-Resolution for ServiceNow, Incident-to-Resolution for Freshworks |
| R&D Operations | Issue-to-Implement (JIRA) |
| Sales | Lead-to-Order for SAP® |
| Finance | Accounts Receivable for SAP®, Accounts Payable for SAP®, Record-to-Report for SAP® |
| Order Management | Order-to-Cash for SAP®, Order-to-Cash for Oracle® |
| HR | Hire-to-Retire for SAP® |
| Plant Maintenance | Plant Maintenance for SAP® |
| Quality | QM – Master Data for SAP® |
| Supply | Order-to-Delivery |

---

## ARIS Modules (used in Workbench)

| Module | Icon | Purpose |
|--------|------|---------|
| Process Discovery | 🔍 | Automated process map from event log |
| Root Cause Miner | 🧠 | AI-ranked root causes by influence score |
| Conformance Check | ✓ | As-is vs BPMN comparison, fitness scoring |
| Action Trigger | ⚡ | Automated alerts, blocks, notifications |
| Business Impact | 📈 | Before/after KPI trend monitoring |
| KPI Analysis | 📊 | TAT, cost, rework, false positive dashboards |
| Variant Analysis | 🔀 | Process path comparison by segment |
| Process Explorer | 🗺️ | Interactive process flow viewer |
| BPMN Editor | 📐 | Visual process model editor |

---

## ARIS 6 Use Cases (Registry)

### UC1 — KYC & Customer Onboarding Transformation
**Urgency:** Cost Bleed | **Quad:** Invest | **Score:** 96 | **Status:** Active
- Before: 103.76d TAT, $3.73K, 35% rework, 9% FP
- After: 25d TAT, $2.5K, 8% rework, 3% FP
- NPV: $6.8M | Payback: 6.2mo | IRR: 142%
- Primary root cause: isRework=1 (score 599, 881 cases, 83% symptom rate)
- ARIS modules: Process Discovery, Root Cause Miner, Conformance Check, Action Trigger

### UC2 — Compliance Conformance Monitoring
**Urgency:** Regulatory Risk | **Quad:** Invest | **Score:** 93 | **Status:** Active
- 568 non-conformant cases, +1.37wk TAT per case
- Single issue: "KYC results check after auth signatures" — 100% affected
- NPV: $5.2M | Payback: 7.4mo | IRR: 128%
- ARIS modules: Conformance Check, Rule Check, Fitness Score, Deviation Alert

### UC3 — False Positive & KYC Cost Reduction
**Urgency:** Cost Drain | **Quad:** Invest | **Score:** 90 | **Status:** In Review
- 9% FP rate → $2M+ excess review cost annually
- Root cause: "identify source of wealth" skipped 15%, "perform transaction analysis" skipped 20%
- Both correlate at 83% with false positive outcomes
- NPV: $4.1M | Payback: 8mo | IRR: 115%

### UC4 — Mortgage Processing Acceleration
**Urgency:** Competitive Gap | **Quad:** Invest | **Score:** 87 | **Status:** In Review
- 46-day avg US mortgage (McKinsey) → target 37d (−20%)
- ARIS Loan Application Accelerator: pre-built, deploys in days
- NPV: $3.4M | Payback: 9.1mo | IRR: 98%

### UC5 — Purchase-to-Pay Optimisation (SAP)
**Urgency:** Ops Ceiling | **Quad:** Harvest | **Score:** 83 | **Status:** Draft
- P2P cycle bottlenecks: approval routing, invoice matching, goods receipt validation
- ARIS P2P SAP Accelerator — no custom configuration required
- NPV: $2.9M | Payback: 11mo | IRR: 88%

### UC6 — Full Process Intelligence Platform (ARIS Suite)
**Urgency:** Moonshot | **Quad:** Moonshot | **Score:** 78 | **Status:** Draft
- All core processes: KYC + P2P + Loans + Compliance
- 550+ connectors, unified dashboards, cross-process conformance
- NPV: $14.5M | Payback: 16mo | IRR: 74%

---

## KYC Process BPMN (from banking demo)

Three swim lanes in the as-is BPMN:

**Customer lane:**
Contract finalised → Submit documents (rework loop 29%)

**Bank Office lane:**
KYC Scoring (failures: incomplete processing, 518 cases) → 4-eyes review (avg 14.2d wait) → Check identity → Transaction analysis (SKIPPED 20%) → Customer declined (28.7% / 714 cases) OR Customer onboarded (71.3% / 1,770 cases)

**KYC System lane:**
Load KYC data → Initiate KYC → Check document completeness → Request customer docs → Check identity → Perform sanction screening → Check of KYC results → Calculate risk rating → Review customer (4-eyes principle) → Analyse ownership structures → Identify source of wealth (SKIPPED 15%) → Perform transaction analysis (SKIPPED 20%) → Perform media search → Risk rating → Customer onboarded

**Key rework loop:** "Request customer documents" — 29% of cases, 714 instances, avg duration 2.14 months per loop

---

## Action Triggers (3 configured in workbench)

### 1. isRework Alert
```
WHEN case.isRework == 1
AND case.current_activity == "request_customer_documents"
THEN notify(compliance_lead, "Rework loop detected")
// Impact: prevents avg 27% TAT increase for 881/2480 cases
```
Status: Active

### 2. Block: Enforce KYC Sequence
```
WHEN next_activity == "check_authorization_signatures"
AND NOT completed("check_of_KYC_results")
THEN block_step(), notify_case_owner()
// Fixes conformance issue: +10.3% rate, −$780K/yr
```
Status: Active (block type)

### 3. Document Deadline Alert
```
WHEN step("request_customer_documents").duration > 14d
AND step.status == "waiting"
THEN email([case_owner, manager], template="doc_deadline_alert")
// Targets avg 29% doc rework — $1.2M annual impact
```
Status: Draft

---

## ARIS Design Tokens Summary

```css
/* Primary brand */
--teal:    #00A896;    /* buttons, active states, highlights */
--teal-bg: #E6F7F5;    /* light teal fills */
--teal-d:  #007A6E;    /* hover state, darker text */
--teal-dim: rgba(0,168,150,0.08);  /* focus rings */

/* Navigation / dark surfaces */
--navy:    #0D1B3E;    /* sidebar background, dark panels */
--navy2:   #1A2B52;    /* slightly lighter dark bg */
--navy3:   #243260;    /* gradient endpoint */

/* Text on dark (ARIS) */
--t1: #0D1B3E;   /* navy headings */
--t2: #3D4F6E;   /* body text */
--t3: #8A97AE;   /* tertiary / labels */
--t4: #C5CCD8;   /* placeholders / borders */
```

---

## ARIS Workbench — Completion Status

| Phase | Tab | Status |
|-------|-----|--------|
| 01 Discovery | KPI cards, process flow, top activities | ✅ Done |
| 02 Root Cause Mining | Findings list, detail panel | ✅ Done |
| 03 Conformance | Overview KPIs, conformance issue detail | ✅ Done |
| 04 Change & Actions | 3 trigger cards with code blocks | ✅ Done |
| 05 Business Impact | Before/after, trend chart, analyst quotes | 🚧 Needs build |

**Business Impact tab required elements:**
- `impact-compare` grid: left panel (navy, before KPIs) / arrow / right panel (teal, after KPIs)
- Before: 103.76d, 39.23d, $3.73K, 9%, 35%
- After: 77.94d, 37.22d, $2.47K, 7%, 24%
- Trend chart: multi-line bars by month (TAT, KYC TAT, False Positive %, Rework %)
- Analyst quote cards: Forrester Q3 2023 quote, Gartner MQ 2023 quote
