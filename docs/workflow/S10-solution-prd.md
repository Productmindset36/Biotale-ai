# S10 — Solution PRD + Handoff

**Arc:** Ship (Execute)
**Owner (RACI):** Partner (R + A — writes the executive summary) · Senior associate (R — assembles) · Engagement Manager (R — owns handoff) · Client CTO (sign-off on PRD)
**Time:** 1–2 weeks, Weeks 5–6
**Workspace route:** `/execute/solution`
**Agent:** `prd` (see `lib/agent-prompts.ts`)
**Status:** ✅ Shipped (AgentPanel stub generates PRD + project plan + deployment spec). PRD pulls from Discover output today; should pull from pitch slots (S8 output) — ⬜ planned.

---

## 1. The consultant's intent

S10 is the engagement-ending artifact. The deck has been read. The pilot has run. The coalition has signed. Now the partner produces the **handoff package** that the client's engineering team picks up and ships:

1. **Product Requirements Document (PRD)** — what to build, in client-engineering language
2. **Project plan** — phases, milestones, RACI, gates
3. **Deployment spec** — infrastructure, integrations, security, monitoring, rollback

Plus the partner's two artifacts that don't appear in any agent's output:

4. **Executive summary paragraph** — the line the client paraphrases for the board
5. **Acceptance criteria** — the explicit conditions under which the engagement is *done*

S10 is the only Step where the partner personally writes prose that ships unchanged. The agent assembles the components; the partner provides the voice.

**The moment-of-truth question this Step answers:** *"Has the engagement produced an artifact the client's engineers can build from, with no further consultant involvement required?"*

A PRD that requires the consultant to be in the room when it's read is a PRD that hasn't done its job.

---

## 2. Inputs

**From the consultant (manual):**

- The 1-pager from S8 — becomes the executive summary anchor
- The pitch slots from S8 — fill the PRD's sections directly
- S3 translation cards — become "out of scope" entries and "future phase" markers
- S4 financial case — appears in the PRD's economic justification
- S5 risk register + guardrails — become the PRD's compliance and operational constraint sections
- S6 architecture — becomes the PRD's technical specification
- S7 operating model — becomes the PRD's *Day-2 operations* section
- S9 prototype evidence — becomes the PRD's *Validation* section
- Partner's executive summary paragraph (the line — partner-owned, agent never writes it)
- Acceptance criteria (the engagement's done-condition, partner-written)

**From the system (auto-pulled):**

- All prior phase outputs from `getDraft()` for the active use case
- Pitch slots from `lib/pitch-slots.ts`
- Coalition state from S8 — feeds the "Who has shaped this" section
- AI Registry record (status auto-updates to "In Execution" on S10 close)

---

## 3. AI behaviour

**PRD Agent system prompt** (from `lib/agent-prompts.ts`):

> *Generate a Product Requirements Document from all prior phase outputs. Sections: executive summary, problem/objective (from S1), financials (from S4), architecture (from S6), governance (from S5), operating model (from S7), adoption plan (from S8), prototype results (from S9), acceptance criteria, out-of-scope, project plan (4 phases with milestones), deployment spec (infrastructure / integrations / security / monitoring / rollback). Output strict JSON.*

**Output schema:**

```ts
type PRDResult = {
  executiveSummary: string;          // agent draft; partner rewrites
  problem: string;
  objective: string;
  financials: { yr1: string; payback: string; npv: string; irr: string };
  architecture: ArchitectureSpec;
  governance: GovernanceSpec;
  operatingModel: OperatingModelSpec;
  adoptionPlan: AdoptionSpec;
  prototypeResults: ValidationSpec;
  acceptanceCriteria: string[];
  outOfScope: string[];
  projectPlan: Array<{ phase: string; duration: string; milestones: string[]; owner: string; dependencies: string[] }>;
  deploymentSpec: DeploymentSpec;
};
```

**Where AI stops:**

- The agent **never writes the final executive summary**. The agent's draft is starting prose; the partner rewrites in client voice.
- Acceptance criteria are agent-drafted but partner-locked. Acceptance criteria define when the firm's commitment ends; this is not delegable.
- The agent does not assign engineering owners on the client side. Those names come from the steering committee, not the AI.

**Currently:** the PRD agent pulls from `getDraft("discover")` raw. Should pull from S8 pitch slots so the narrative is consistent. Marked ⬜ in `adapteam-workspace-workflow.md` §Step 9.

---

## 4. Irreducibly human decisions

| # | Decision | Consequence of getting it wrong |
|---|---|---|
| 1 | The executive summary paragraph | This is the line that survives the engagement. Generic prose = forgettable PRD. Specific prose = the line the client uses next quarter. |
| 2 | Acceptance criteria — the engagement's done-condition | Vague criteria = the engagement never closes. Over-specific = scope creep dressed as completion. |
| 3 | Out-of-scope items — what stays as future-phase | The PRD's out-of-scope section is the partner's most-read section in Year 2. Honest now = no awkward Year-2 conversations. |
| 4 | The project plan's critical path | If the critical path is wrong, the timeline is wrong. Critical path identification is partner judgement. |
| 5 | Named engineering owners on client side | An owner-less handoff is a handoff that doesn't happen. Names from the steering committee. |
| 6 | What the deck shows vs what the PRD shows | The deck is the executive narrative; the PRD is the engineering document. Different audiences, different depth. Partner curates both. |

---

## 5. Output artifact

**Internal data structure:** `PRDResult`, persisted at `ws.draft.{caseId}.solution`.

**Client-facing presentation form:**

Three artifacts ship from S10:

**Artifact A — the deck readout (S10's 90-minute presentation)**

```
  SLIDE 1   Executive summary — the partner's paragraph
  SLIDE 2   Why this works (1-pager why-it-works rows: Hook · Validation · Numbers)
  SLIDE 3   The case in numbers (S4 financial summary)
  SLIDE 4   Architecture (S6 swim-lane + reuse manifest)
  SLIDE 5   Operating model (S7 people + cost + KPI dashboard)
  SLIDE 6   Compliance posture (S5 one-page summary)
  SLIDE 7   Prototype validation (S9 pass-rate + failures + recommendation)
  SLIDE 8   Coalition (S8 mosaic + sponsor + pull-quotes)
  SLIDE 9   Project plan — Phase 0/1/2/3 timeline + critical path
  SLIDE 10  Acceptance criteria — the done-condition
  SLIDE 11  Out of scope (future-phase markers)
  SLIDE 12  What we ask the steering committee to approve today
```

**Artifact B — the PRD document (the engineering handoff)**

Multi-page document, structured for the client's engineering team. Includes everything from the deck *plus* the operational specs the deck doesn't carry: API contracts, data schemas, prompt versions from S9, model configurations, escalation runbooks.

**Artifact C — the project plan with RACI**

```
  PHASE 0   PRE-LAUNCH (week 1-2)
    · Engineering kickoff · Vendor contracts · Dev environment standup
    · OWNER  Client engineering lead   ACCOUNTABLE Client CTO

  PHASE 1   PILOT BUILD (weeks 3-8)
    · Build 2 gap components · Reuse-integration · S9 prompts → prod
    · OWNER  Client engineering + Capacity-embedded   ACCOUNTABLE Architect

  PHASE 2   PILOT RUN (weeks 9-20)
    · 90-day Round Rock pilot · KPI tracking · Member NPS sampling
    · OWNER  Dispatch ops lead   ACCOUNTABLE Client COO

  PHASE 3   FEDERATION SHARE (weeks 21+)
    · Pilot retrospective · Federation governance review · Club-by-club opt-in
    · OWNER  Federation AI ops liaison   ACCOUNTABLE ACE COO
```

---

## 6. Quality bar — partner-grade checks

- [ ] Executive summary paragraph is partner-rewritten (not agent draft)
- [ ] Executive summary contains a verb of action, a scope, and a worst-case bound
- [ ] Acceptance criteria are testable yes/no statements
- [ ] Out-of-scope section is non-empty (honest deferrals)
- [ ] Project plan has a critical path identified
- [ ] Every project phase has a named owner (a *person*, not a team)
- [ ] PRD's financial section reconciles with S4 (no drift)
- [ ] PRD's architecture section reconciles with S6 (no drift)
- [ ] PRD's operating model reconciles with S7 (no drift)
- [ ] Prototype validation section cites S9's pass rate and failure categorisation
- [ ] Coalition section names the sponsor and ≥ 4 endorsers
- [ ] Deployment spec includes rollback plan (not just go-live)
- [ ] Client CTO has signed the PRD
- [ ] Engagement Manager has signed the handoff RACI

---

## 7. Frameworks woven in

| Framework | Why it fits this moment |
|---|---|
| **Pyramid Principle** | The PRD's argument structure follows Minto — recommendation up top, supporting arguments grouped, data at the bottom. Same structure for the deck. |
| **RACI matrix** | The project plan's owner column is RACI-shaped (Responsible / Accountable / Consulted / Informed) — practice norm. |
| **McKinsey 4-quadrant project plan** | Phase 0 (pre-launch) / Phase 1 (build) / Phase 2 (pilot) / Phase 3 (scale) — the practice's standard project structure; clients are pre-conditioned. |
| **Critical path method** | The PRD's project plan has an identified critical path — the sequence whose delay delays the engagement. |
| **Acceptance criteria as contract** | The done-condition is the consultant–client contract. Partner-written, partner-signed. |

---

## 8. Anti-patterns

**1. PRD that contradicts the financial model.** *S4 says payback in 5 months. PRD project plan shows Phase 1 + Phase 2 totalling 8 months before pilot KPIs are measurable. Math doesn't work.* What to do instead: every numeric claim in the PRD is checked against S4. Reconciliation is mandatory before partner signs.

**2. Timeline with no critical path.** *Project plan shows four phases in sequence. No phase is flagged as critical. The client engineering team picks Phase 1's API integration as the first job because it "feels foundational." Six weeks later, Phase 2's eval suite is the actual critical path and it hasn't been started.* What to do instead: critical path is explicitly identified in the plan. The client engineering lead reads the critical path before sequencing.

**3. Handoff with no named eng owner on the client side.** *PRD ships with "Client CTO" as the owner of everything. Six weeks later, no engineer has been assigned. The case stalls.* What to do instead: before S10 close, the partner extracts a named engineering owner from the client's CTO. Named — not titled.

**4. Executive summary that buries the recommendation.** *Paragraph opens: "Following extensive analysis across multiple dimensions including financial, architectural, and operational considerations..." Five lines later: "we recommend exploring..."* What to do instead: opening verb is an action. "Approve the 90-day Round Rock pilot at $0.4M scope budget." Done. The rest of the paragraph is bound, scope, and floor.

**5. Acceptance criteria that aren't testable.** *"Pilot is successful when AAA Texas is satisfied with the deployment."* What to do instead: every criterion is yes/no on a measurable outcome. *"Pilot is successful when (a) deflection rate ≥ 60% across 4 consecutive weeks, (b) member NPS ≥ 70 in same window, (c) confidence-gated escalation rate ≤ 25%, (d) no Sev-1 incident in pilot period."*

---

## Transition out

S10 is complete when:

1. Executive summary is partner-rewritten and ≤ 80 words
2. PRD reconciles across S4 / S5 / S6 / S7
3. Project plan has critical path + named owners (people)
4. Acceptance criteria are yes/no testable statements
5. Out-of-scope items are explicit
6. Coalition section names the sponsor + ≥ 4 endorsers
7. Client CTO has signed the PRD
8. Engagement Manager has signed the handoff RACI
9. Workspace marks `solution` complete; AI Registry status auto-updates to "In Execution"

**No next Step. The engagement closes.**

What runs after S10 is *deployment*, owned by the client's engineering team. The firm's role is shaped by the project plan — typically a 2-week post-handoff support window, plus structured check-ins at pilot midpoint and pilot close.

---

## Example walkthrough — AAA Texas Roadside Triage

***

***End of Week 5. All prior Steps are done. Coalition has 12 endorsers, 2 sponsors (Sarah Mitchell CFO + Brian Walsh ACE COO), 1 pilot commit (Tom Reyes, Round Rock Branch Manager). Prototype passed at 84%. Architecture is 60% reuse with 2 build components. Operating model is 0 net hires.***

***PRD Agent fires. Pulls from all 8 prior drafts. Produces:***

- ***Executive summary (agent draft, 110 words): "Following analysis of AAA Texas roadside operations spanning financial, architectural, operational, and adoption dimensions, we recommend a 90-day pilot of autonomous roadside triage at the Round Rock branch, with federation-share decisioning gated on pilot outcomes. The proposed solution leverages 60% federation-proven reuse, requires no net new hires, achieves 5-month payback at $4.7M Yr-1 savings, and has earned 12 cross-functional endorsements including the CFO and ACE COO. Risks include cross-club governance constraints and sponsor continuity, both with mitigation paths documented. The case clears the firm's responsible-AI bar and the client's compliance regime."***

***Partner rewrites (final, 76 words): "Approve the 90-day Round Rock pilot at $0.4M scope. The case clears: payback 5 months, 60% reuse from federation-proven stack, 12 endorsers including the CFO and ACE COO, prototype validated at 84% pass with documented mitigation for the two failing cases. Federation-share decision is gated on Q2 pilot outcomes. Worst-case NPV holds at $9.1M including the culture-risk scenario. The case is ready for engineering. The recommendation is approve."***

***Acceptance criteria (partner-written):***
1. ***Pilot is successful when deflection rate ≥ 60% across 4 consecutive weeks in Round Rock dispatch.***
2. ***Member NPS post-call ≥ 70 across the same 4-week window.***
3. ***Confidence-gated escalation rate ≤ 25% (matches operating model HITL budget).***
4. ***No Sev-1 incident in the pilot period.***
5. ***Capacity-embedded engineering hand-off complete by Week 12 (no engineering dependency on vendor post-pilot).***

***Project plan: Phase 0 (Pre-launch, 2 weeks — Client engineering kickoff, vendor contracts), Phase 1 (Pilot build, 6 weeks — 2 build components, S9 prompts to production), Phase 2 (Pilot run, 12 weeks — 90-day measurement window), Phase 3 (Federation share, 4+ weeks — pilot retrospective, governance review).***

***Critical path identified: Phase 1's dispatch orchestrator build is the critical path — pilot cannot start until it lands. Named owner: client engineering lead (TBD by client CTO before S10 close).***

***Out of scope (deferred to future phase): Spanish-language path (Sprint 2), federation-wide rollout (post-pilot), fraud-pattern detection (separate use case), insurance claims hand-off (separate use case `uc_aaa_claims_vca_v1`).***

***Client CTO reviews the PRD. Names the engineering lead: Hugo Vasquez (Federation Architect — already in the coalition as an endorser).***

***Engagement Manager signs the handoff RACI. The 1-pager (now with sponsor + endorser names visible) ships as the deck's executive summary slide.***

***Steering committee approves. Engagement closes. The firm's role shifts to scheduled check-ins at pilot Week 4 and Week 12.***

***

---

## Critical files

- **Surface:** `app/(workspace)/execute/solution/page.tsx`
- **Agent:** `prd` in `lib/agent-prompts.ts`
- **Persistence:** `ws.draft.{caseId}.solution`
- **Reads from:** all prior `getDraft()` outputs across the 8 prior phases — currently raw, should leverage S8 pitch slots
- **Registry update:** on completion, AI Registry record status auto-updates to "In Execution"
- **Handoff artifacts:** Slack/email/exec/deck variants generated via `lib/pitch-artifacts.ts` (re-uses the same factory the share-page consumed)

---

## A note on what S10 is, and what it is not

S10 is the engagement's *final artifact*. It is not the engagement's *deployment*.

A practice that confuses the two ships PRDs the engineers ignore, because the engineers were never in the room. A practice that respects the distinction ships PRDs the engineers were partly authoring — through the coalition feedback in S8, through the architecture review in S6, through the prototype work in S9.

The PRD's quality is determined ten Steps earlier. By S10, the partner's job is to assemble what the engagement already built, write the executive paragraph that holds it together, and sign the handoff. The rest is the operating system that produced it.

The firm's reputation for *engagements that ship* is what S10 measures. The engagements that ship are the engagements where S8 ran from Day 2.
