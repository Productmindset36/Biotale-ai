# Biotale — All Use Cases Reference

## Biotale Core Use Cases (5)

Used across: `onboarding.html`, `dashboard.html`, `workbench.html`, `ai-registry.html`, `investment-case.html`, `share.html`

---

### UC1 — Payroll Support Automation

| Field | Value |
|-------|-------|
| ID | `uc1` |
| Title | Payroll Support Automation |
| Urgency | Cost Bleed |
| Urgency colour | `#C8200E` (--bleed) |
| Quadrant | Invest |
| Status | review |
| Score | 95 |
| Team | Finance |
| Year 1 savings | $355K |
| Payback | 7.2mo |
| IRR | 127% |
| 3-yr NPV | $4.8M |
| Trigger | Real-time (Event Trigger) |
| Last run | 12 mins ago |

**Problem:** Growing org with multi-region operations (US + Canada/EU). Core Finance/Tax experts centralized in US. Hard/expensive to hire in secondary regions. FAQs in SharePoint/internal KB. Headcount growing 12% YoY. Employees wait avg 4 hours for payroll inquiries.

**Objective:** Reduce costs and response times by 30%. 70% deflection rate. 95% accuracy. Sub-5-minute response.

**Workflow:**
Employee Inquiry Event (📨 Trigger) → Knowledge Retrieval (🔍 RAG) → Payroll Agent (🤖 Agent) → Guardrail Check (🛡️ Validation) → Respond or Escalate (💬 Routing)

**Evals:**
1. Response accuracy ≥95% faithfulness to source
2. Jurisdictional correctness (US, Canada, EU)
3. Response latency <5 seconds
4. Deflection rate ≥70%

**Guardrails:**
1. Never provide specific tax filing advice — include disclaimer
2. Mask all PII (SSN, bank accounts, DOB) — AES-256
3. Auto-escalate when confidence <85%
4. Payroll modifications require human sign-off
5. Cite specific SharePoint KB article in every response

**System prompt role:** Multi-Regional Finance & Tax Automation Expert

**Matched agents:** `ag1` (Payroll KB Agent), `ag2` (Intent Classifier), `ag3` (Compliance Validator)
**Matched tools:** `tl1` (SharePoint Connector), `tl2` (Multilingual Translator), `tl3` (Policy Rules Engine), `tl4` (PII Masker)
**Matched models:** `m1` (Claude Sonnet 4.5), `m2` (Claude Haiku 4.5)

---

### UC2 — Customer Service Chatbot

| Field | Value |
|-------|-------|
| ID | `uc2` |
| Title | Customer Service Chatbot |
| Urgency | Falling Behind |
| Urgency colour | `#0143FF` (--blue) |
| Quadrant | Invest |
| Status | active |
| Score | 92 |
| Team | CX |
| Year 1 savings | $280K |
| Payback | 9mo |
| IRR | 108% |

**Problem:** 8,000+ inquiries/month. Avg response 45 min. 60% are repetitive Tier-1. CSAT stagnates at 72%.

**Objective:** Automate 70% Tier-1, response <30s, CSAT >90%, 12 languages.

**Workflow:**
Customer Message (💬) → Intent Classifier (🧠) → Order Lookup (📦) → Response Generator (🤖) → Sentiment Check (❤️)

---

### UC3 — Fraud Detection Pipeline

| Field | Value |
|-------|-------|
| ID | `uc3` |
| Title | Fraud Detection Pipeline |
| Urgency | Double-Sided Risk |
| Urgency colour | `#7C3AED` (--purple) |
| Quadrant | Invest |
| Status | active |
| Score | 88 |
| Team | Risk |
| Year 1 savings | $2.0M |
| Payback | 11mo |
| IRR | 89% |

**Problem:** 40% false positives. 6hr review backlog. $3.2M annual fraud losses.

**Objective:** Reduce false positives 60%, maintain 95% detection, <500ms latency.

**Workflow:**
Transaction Event (💳) → Feature Extraction (⚙️ 48 features) → ML Scoring (🧠 Ensemble) → Threshold Check (🛡️) → Alert Dispatch (🚨)

**Guardrails:** PCI-DSS compliance, never log full card/CVV/PIN, disparate impact monitoring, auto-rollback if AUC-ROC <0.88, human review for blocks >$10K.

---

### UC4 — Expense Report Processor

| Field | Value |
|-------|-------|
| ID | `uc4` |
| Title | Expense Report Processor |
| Urgency | Ops Ceiling |
| Urgency colour | `#5B21B6` (purple variant) |
| Quadrant | Harvest |
| Status | active |
| Score | 82 |
| Team | Finance |
| Year 1 savings | $120K |
| Payback | 6mo |
| IRR | 145% |
| Trigger | Daily at 09:00 AM |

**Problem:** 20 hrs/week on 300+ reports. 15% policy violations. 12-day reimbursement cycle.

**Objective:** 85% automated, <2% violations, 3-day cycle.

**Workflow:**
Receipt Upload (📄) → OCR Extraction (👁️) → Policy Check (📋) → Approval Routing (✅)

---

### UC5 — Predictive Hiring Scorer

| Field | Value |
|-------|-------|
| ID | `uc5` |
| Title | Predictive Hiring Scorer |
| Urgency | Talent Hemorrhage |
| Quadrant | Invest |
| Status | draft |
| Score | 72 |
| Team | HR |
| Year 1 savings | 45% faster hiring |
| Payback | 14mo |
| IRR | — |

**Problem:** 500+ apps per role. 42-day hire. 30% first-year attrition. $1.2M agency spend.

**Objective:** 45% faster hire, 50% less attrition, 60% less agency spend.

**Workflow:**
Application (📝) → Resume Parser (📄) → Fit Scoring (🤖) → Bias Audit (⚖️) → Shortlist (✅)

**STRICT guardrails:** Never use age, gender, ethnicity, disability in scoring. EEOC compliant. Monthly disparity analysis — auto-pause if >10%. Advisory only, humans decide.

---

## ARIS Use Cases (6)

Used in: `aris-onboarding.html`, `aris-usecases.html`, `aris-workbench.html`

---

### ARIS-UC1 — KYC & Customer Onboarding Transformation

| Field | Value |
|-------|-------|
| ID | `uc1` |
| Title | KYC & Customer Onboarding Transformation |
| Urgency | Cost Bleed | Colour: #DC2626 |
| Quadrant | Invest |
| Status | Active |
| Score | 96 |
| Team | Banking Ops |
| Year 1 | −75% TAT |
| Payback | 6.2mo |
| IRR | 142% |
| NPV | $6.8M |
| Phase | Insights (step 2) |
| Conformance | 88.6% |

**Before:** TAT 103d, Cost $3.73K, Rework 35%, FP 9%
**After:** TAT 25d, Cost $2.5K, Rework 8%, FP 3%

**Gap statement:** Corporate onboarding averages 103 days. Root Cause Miner identified rework in document collection (29%) and 4-eyes review bottleneck (21%) as primary drivers. 518 cases declined due to incomplete processing.

**BPMN lanes:**
- Customer: Apply → Submit docs (⟲ 29% rework)
- Bank Office: KYC Scoring (failures) → 4-eyes review (14.2d) → Check identity → Txn analysis (SKIP 20%)
- KYC System: Load KYC data → Risk rating → Source wealth (SKIP 15%) → Onboarded (71.3%)

**ARIS modules:** Process Discovery, Root Cause Miner, Conformance Check, Action Trigger

**Next actions:**
1. Deploy ARIS Process Mining on KYC event log
2. Run Root Cause Miner: filter TAT > 103 days
3. Identify top 3 bottleneck activities
4. Set action trigger: alert when document collection > 14 days

**Source citations:** McKinsey 2024 + Fenergo KYC Report

---

### ARIS-UC2 — Compliance Conformance Monitoring

| Field | Value |
|-------|-------|
| ID | `uc2` |
| Score | 93 |
| Payback | 7.4mo | IRR 128% | NPV $5.2M |
| Conformance | 88.56% |

**Issue:** "check of KYC results must not occur after check autorization signatures"
- 568 cases (100% of non-conformant)
- +1.37wk TAT impact (2.99mo → 3.31mo)
- −0.05 activities per case

**ARIS fix:** Block authorization signatures step until KYC results check completed. Expected: +10.3% conformance, −$780K/yr.

---

### ARIS-UC3 — False Positive & KYC Cost Reduction

| Field | Value |
|-------|-------|
| ID | `uc3` |
| Score | 90 |
| Payback | 8mo | IRR 115% | NPV $4.1M |

**Root causes:**
- "identify source of wealth" skipped in 15% of cases
- "perform transaction analysis" skipped in 20% of cases
- Both correlate at 83% with false positive outcomes

**Industry benchmark:** KYC review costs $1,500–$3,500 for 65% of banks (Fenergo). Current: $2,000 avg → target $1,500 (−25%).

---

### ARIS-UC4 — Mortgage Processing Acceleration

| Field | Value |
|-------|-------|
| ID | `uc4` |
| Score | 87 |
| Payback | 9.1mo | IRR 98% | NPV $3.4M |

**McKinsey benchmark:** 46-day average US mortgage. 15–40% shorter with process automation.
**ARIS Loan Application Accelerator** — pre-built, deploys in days.

---

### ARIS-UC5 — Purchase-to-Pay Optimisation (SAP)

| Field | Value |
|-------|-------|
| ID | `uc5` |
| Score | 83 | Quadrant: Harvest |
| Payback | 11mo | IRR 88% | NPV $2.9M |

**ARIS P2P SAP Accelerator** — pre-built KPIs, activity classifications, benchmark comparisons. Zero custom configuration.

---

### ARIS-UC6 — Full Process Intelligence Platform

| Field | Value |
|-------|-------|
| ID | `uc6` |
| Score | 78 | Quadrant: Moonshot |
| Payback | 16mo | IRR 74% | NPV $14.5M |

All core processes: KYC + P2P + Loan + Compliance. 550+ connectors. Unified dashboards. Cross-process conformance. Process Intelligence CoE.

---

## Investment Case — Key Numbers (Biotale Core)

| Metric | Value |
|--------|-------|
| Total Addressable Value | $2.9M/yr (direct + indirect) |
| Payback Period | 7.2 months |
| 3-Year NPV | $4.8M at 12% discount rate |
| Risk-Adjusted IRR | 127% |
| Total Y1 Investment | $1.24M |
| Y1 Gross Savings | $1,280,000 |
| Y1 Total Costs | ($924,000) |
| Y1 Net Value | $356,000 |
| Y2 Net Value | $1,275,000 |
| Y3 Net Value | $1,675,000 |
| 3-yr Cumulative | $3,306,000 |

**Investment scoring (6 dimensions):**
| Dimension | Weight | Score |
|-----------|--------|-------|
| Financial Return | 25% | 92 |
| Strategic Alignment | 20% | 95 |
| Technical Feasibility | 20% | 88 |
| Organisational Readiness | 15% | 72 |
| Risk Profile | 10% | 78 |
| Competitive Urgency | 10% | 90 |
| **Weighted composite** | — | **87.4** |

**Stakeholder voting (initial counts):**
- Automate Payroll Support: 14 votes
- Customer Service Chatbot: 11 votes
- Fraud Detection ML Pipeline: 8 votes
- AI Back Office Platform: 6 votes
- Predictive Hiring Scorer: 3 votes

---

## Org Health Metrics (Biotale Dashboard)

| Metric | Value | Target |
|--------|-------|--------|
| AI maturity | 28/100 | 80+ |
| Use cases in flight | 5 | 12+ |
| Data pipeline coverage | 62% | 90% |
| Talent readiness | 41% | 75% |
| Governance score | 55% | 90% |

---

## Marketplace Agents (AI Registry — External)

| ID | Name | Type | Provider | Price |
|----|------|------|----------|-------|
| mkt-ag1 | Document Q&A Agent | RAG | Biotale Labs | Free |
| mkt-ag2 | Multi-Language NLU | NLU | LinguaAI | $49/mo |
| mkt-ag3 | Guardrail Sentinel | Safety | SafeAI Co | $29/mo |
| mkt-ag4 | Smart Summarizer | Generative | Biotale Labs | Free |
| mkt-ag5 | Anomaly Detector | ML | DataSense | $99/mo |
| mkt-ag6 | Contract Extractor | Vision | LexAI | $79/mo |

## Marketplace Tools (AI Registry — External)

| ID | Name | Type | Provider | Price |
|----|------|------|----------|-------|
| mkt-tl1 | Slack Notifier | Notification | Biotale Labs | Free |
| mkt-tl2 | Salesforce CRM Sync | Integration | CloudBridge | $59/mo |
| mkt-tl3 | PDF Parser Pro | Document | DocAI | $39/mo |
| mkt-tl4 | Vector Store (Pinecone) | Data | Pinecone | Usage |
| mkt-tl5 | Email via SendGrid | Communication | Twilio | Free tier |
| mkt-tl6 | Webhook Router | Integration | Biotale Labs | Free |

## Marketplace Models (AI Registry — External)

| ID | Name | Provider | Context | Speed | Cost |
|----|------|----------|---------|-------|------|
| mkt-m1 | Claude Opus 4.6 | Anthropic | 200K | Moderate | $$$ |
| mkt-m2 | GPT-4o mini | OpenAI | 128K | Very fast | $ |
| mkt-m3 | Llama 3.1 70B | Meta (OSS) | 128K | Fast | Self-host |
