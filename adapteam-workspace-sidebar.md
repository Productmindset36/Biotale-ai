# Adapteam AI Workspace — Sidebar Navigation

## Overview

The workspace sidebar is the primary navigation shell that appears after a user logs in. It is organised into one top-level container (**Workspace - Base**) with four functional sections, each containing named actions or views.

---

## Structure

```
Workspace - Base
│
├── Plan
│   ├── Discover
│   ├── Research
│   └── Invest
│
├── AI Registry
│
├── Design
│   ├── Adopt
│   ├── Build
│   ├── Context
│   └── Govern
│
└── Execute
    ├── Prototype
    └── Solution
```

---

## Sections & Items

### Plan
The entry point for any new AI initiative. Users identify problems, evaluate the market, and confirm investment decisions before building anything.

| Item         | Purpose                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------ |
| **Discover** | Pain mapping, use case generation, quadrant placement (Invest / Moonshot / Harvest / Hold) |
| **Research** | Market intelligence, competitive benchmarks, peer adoption data                            |
| **Invest**   | Investment case builder — NPV, IRR, payback, stakeholder voting                            |

---

### AI Registry
Standalone top-level item. The central catalogue of all use cases, agents, tools, and models registered in the organisation. Links the Plan and Design phases — what was decided becomes what is tracked.

| Item | Purpose |
|------|---------|
| **AI Registry** | View, search, and manage all registered use cases · agent and tool matching · build canvas |

---

### Design
The configuration and architecture phase. Users define how the selected use case will be built, governed, and adopted before any code runs.

| Item | Purpose |
|------|---------|
| **Adopt** | Change management plan, stakeholder identification, AI literacy requirements, adoption timeline |
| **Build** | Solution architecture — business blueprint, technical blueprint, agent and tool selection |
| **Context** | Operating model — people, costs, metrics, production support requirements |
| **Govern** | AI governance plan — compliance steps, regulation considerations, registry alignment |

---

### Execute
The build and delivery phase. Users move from blueprint to working prototype and then to production solution.

| Item | Purpose |
|------|---------|
| **Prototype** | Rapid prototype generation — agentic workbench, agent console, live testing |
| **Solution** | Production-ready solution deployment, monitoring, and continuous improvement |

---

## Navigation Rules

- **Workspace - Base** is the container label shown at the top of the sidebar — it is not a clickable item
- **AI Registry** is a standalone item with no children — it sits between Plan and Design as a persistent reference layer
- **Plan → AI Registry → Design → Execute** represents the intended workflow sequence, though users can navigate non-linearly
- Each section header (**Plan**, **Design**, **Execute**) is a label, not a navigation target — only the child items are clickable
- Active item is highlighted with the brand blue (`#0143FF`) background tint

---

## Workflow Sequence

```
Log in
  └── Plan
        ├── Discover     ← Generate use cases from pain mapping
        ├── Research     ← Validate with market data
        └── Invest       ← Build the investment case

  └── AI Registry        ← Register approved use cases · match existing assets

  └── Design
        ├── Govern       ← Define compliance and governance plan
        ├── Build        ← Architect the solution (agents, tools, models)
        ├── Context      ← Define operating model and production support
        └── Adopt        ← Plan change management and stakeholder comms

  └── Execute
        ├── Prototype    ← Build and test in the workbench
        └── Solution     ← Deploy and monitor in production (detail solutuoin approch and recommendation only)
```

---

## Notes

- The sidebar structure mirrors the **AI use case lifecycle** described in the platform spec: Discover → Govern → Build → Adopt → Execute
- **AI Registry** acts as the handoff layer between planning and design — what is decided in Plan becomes a registered asset that Design phases draw from
- **Execute** is the only phase where code runs; all prior phases are planning and configuration
- Future sidebar items may include: **Risk** (risk identification plan), **Measure** (performance tracking), **Scale** (multi-use-case orchestration)
