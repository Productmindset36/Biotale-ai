# adapteam.ai — All Use Cases Reference

## adapteam.ai Core Use Cases (5)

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

## Investment Case — Key Numbers (adapteam.ai Core)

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

## Org Health Metrics (adapteam.ai Dashboard)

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
| mkt-ag1 | Document Q&A Agent | RAG | adapteam.ai Labs | Free |
| mkt-ag2 | Multi-Language NLU | NLU | LinguaAI | $49/mo |
| mkt-ag3 | Guardrail Sentinel | Safety | SafeAI Co | $29/mo |
| mkt-ag4 | Smart Summarizer | Generative | adapteam.ai Labs | Free |
| mkt-ag5 | Anomaly Detector | ML | DataSense | $99/mo |
| mkt-ag6 | Contract Extractor | Vision | LexAI | $79/mo |

## Marketplace Tools (AI Registry — External)

| ID | Name | Type | Provider | Price |
|----|------|------|----------|-------|
| mkt-tl1 | Slack Notifier | Notification | adapteam.ai Labs | Free |
| mkt-tl2 | Salesforce CRM Sync | Integration | CloudBridge | $59/mo |
| mkt-tl3 | PDF Parser Pro | Document | DocAI | $39/mo |
| mkt-tl4 | Vector Store (Pinecone) | Data | Pinecone | Usage |
| mkt-tl5 | Email via SendGrid | Communication | Twilio | Free tier |
| mkt-tl6 | Webhook Router | Integration | adapteam.ai Labs | Free |

## Marketplace Models (AI Registry — External)

| ID | Name | Provider | Context | Speed | Cost |
|----|------|----------|---------|-------|------|
| mkt-m1 | Claude Opus 4.6 | Anthropic | 200K | Moderate | $$$ |
| mkt-m2 | GPT-4o mini | OpenAI | 128K | Very fast | $ |
| mkt-m3 | Llama 3.1 70B | Meta (OSS) | 128K | Fast | Self-host |
