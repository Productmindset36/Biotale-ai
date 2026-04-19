# Biotale — Project Memory for Claude Code

> This file is loaded at the start of every Claude Code terminal session.
> Keep it under 200 lines. Full detail lives in `docs/` — reference with @docs/filename.md.

---

## What is Biotale?

**Biotale** is an AI adoption intelligence platform. It helps enterprise buyers discover, justify, and manage AI use cases — surfacing process gaps, ROI framing, and market intelligence in a structured, decision-ready format.

- **Pricing:** $10/month · $299 founding member lifetime deal
- **Stack:** Standalone HTML/CSS/JS — no framework, no bundler
- **Fonts:** Playfair Display (headings), DM Sans (body), JetBrains Mono (numbers)
- **Primary persona:** Navin Peiris, VP Strategy & AI · Acme Corporation

---

## Two Product Lines

### 1. Biotale (core)
AI use case discovery for any enterprise. Blue (#0143FF) + light theme.

### 2. ARIS / Software AG variant
Process mining flavour themed around ARIS Process Mining.
Teal (#00A896) + Navy (#0D1B3E) design system.
Based on real ARIS banking demo KPIs: 103d TAT, $3.73K case cost, 88.56% conformance, 35% rework, 9% false positive.

---

## Colour tokens — Biotale (core)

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

## Colour tokens — ARIS variant

```css
--teal:#00A896;  --teal-bg:#E6F7F5;  --teal-d:#007A6E;
--navy:#0D1B3E;  --navy2:#1A2B52;  --navy3:#243260;
/* same red/amber/purple/blue as Biotale core */
--t1:#0D1B3E;  --t2:#3D4F6E;  --t3:#8A97AE;  --t4:#C5CCD8;
```

---

## All Pages

| File | Purpose | Status |
|------|---------|--------|
| `landing.html` | Marketing homepage, founding member pricing | ✅ Done |
| `auth.html` | Signup/login split-screen | ✅ Done |
| `onboarding.html` | 5-step AI discovery flow (Biotale) | ✅ Done |
| `dashboard.html` | Command centre, KPI strip, pipeline, activity | ✅ Done |
| `workbench.html` | 9-tab AI IDE (Biotale) | ✅ Done |
| `ai-registry.html` | Pick-and-choose agents/tools/models marketplace | ✅ Done |
| `market-intelligence.html` | Use case cards with urgency bands | ✅ Done |
| `investment-case.html` | Board-ready NPV/IRR case with voting | ✅ Done |
| `share.html` | CFO briefing share flow | ✅ Done |
| `aris-onboarding.html` | ARIS 5-step process mining discovery | ✅ Done |
| `aris-usecases.html` | ARIS use case registry with BPMN view | ✅ Done |
| `aris-workbench.html` | ARIS process mining IDE (5-phase) | 🚧 Partial |

---

## Page flow / routing

```
landing.html
  └─ auth.html
       └─ [new user] onboarding.html → dashboard.html
       └─ [returning] dashboard.html
            ├─ ai-registry.html
            ├─ workbench.html
            ├─ investment-case.html
            ├─ market-intelligence.html
            └─ share.html

ARIS variant:
  aris-onboarding.html → aris-usecases.html → aris-workbench.html
```

---

## Key design rules — never break these

1. **All backgrounds are light** — white or #F4F5F7. No dark backgrounds except the ARIS sidebar (navy) and the Workbench topbar (navy).
2. **Text tokens:** use `--t1/t2/t3/t4` — never hardcode greys.
3. **Animations:** `fadeUp`, `slideRight`, `barGrow`, `pulse` — always use `var(--ease)`.
4. **Persona:** All references are **Navin Peiris**, VP Strategy & AI · Acme Corp. Avatar initials: `NP`.
5. **No frameworks** — vanilla HTML/CSS/JS only. Google Fonts via CDN.
6. **Urgency bands:** Cost Bleed (red/bleed), Falling Behind (blue), Ops Ceiling (purple), Double-Sided Risk (amber), Talent Hemorrhage (green), Moonshot (gold).

---

## ARIS KPIs (from real documents)

| Metric | Current | Target | Source |
|--------|---------|--------|--------|
| Onboarding TAT | 103.76d | 25d (−75%) | McKinsey / ARIS Demo |
| KYC TAT | 39.23d | 15d (−70%) | Fenergo / ARIS Demo |
| Case cost | $3.73K | $2.5K (−25%) | Fenergo |
| Conformance rate | 88.56% | 99% | ARIS Demo |
| Non-conformant cases | 568 | <50 | ARIS Demo |
| Rework rate | 35% | <10% | ARIS Demo |
| False positive rate | 9% | <3% | ARIS Demo |
| KYC cost range | $1,500–$3,500 | — | Fenergo |

---

## Reference docs

- @docs/design-system.md — full CSS token reference, component patterns
- @docs/pages.md — detailed spec for every page
- @docs/aris.md — ARIS variant context, KPIs, use cases
- @docs/use-cases.md — all 5 Biotale + 6 ARIS use cases with full data
