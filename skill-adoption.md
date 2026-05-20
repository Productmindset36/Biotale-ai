# Adapteam AI — Adoption Page Spec (`skill-adoption.md`)

**Module:** Design → Adopt
**Version:** 0.1 (draft, post-brainstorm)
**Owner:** Product
**Date:** 2026-05-19
**Status:** Spec ready for implementation planning

---

## 1. Why this page is different

Most enterprise tools render "adoption" as a deliverable — a stakeholder grid, a comms calendar, an AI literacy syllabus. That treats adoption as something *planned* and *executed downward*.

This page inverts that. It treats adoption as a **legitimacy engine built upward from one protagonist**. The use case is an artifact whose social biography is visible: who shaped it, who endorsed it, what got refined, what was dismissed. By the time the case reaches the boardroom, it already has fingerprints on it from the people whose buy-in is being asked for.

The closest analog is not Prosci or Kotter. It is **growth marketing for an internal idea**. GitHub stars + Google Docs commenting + an LP-style 1-pager + an AI agent that clusters feedback. Applied to enterprise AI use cases.

---

## 2. The protagonist & their job-to-be-done

**Protagonist:** A mid-level person (Navin Peiris persona) who walked into the workspace, picked up a use case, and now needs to turn personal conviction into organisational momentum.

**Job-to-be-done:**
1. Validate the use case is worth pitching internally.
2. Find the right first conversations.
3. Pitch the case to colleagues, framed for each audience.
4. Make it easy for those colleagues to engage at the right depth.
5. Aggregate engagement into visible social proof.
6. Convert engagement into commitment.
7. Earn the right to escalate (CFO, board, deployment).

**Anti-job:** They do not want to upload a doc and hope someone reads it.

---

## 3. Three design principles

1. **Pitch-first.** Every phase (Discover → Solution) earns one line on the case 1-pager. The pitch is built backwards from the desired headline, not forward from raw analysis. The 1-pager is always live, always shareable, always *visibly incomplete* until phases are done.

2. **Owner-sovereign.** Anyone with the share link can react, comment, suggest. Only the case **owner** decides what to apply, what to dismiss, what to hand to the agent. Dismissals carry a one-line reason, public on the 1-pager. Transparent disagreement beats silent ignoring.

3. **Agent-assisted.** The Adoption Agent clusters feedback, drafts refinements, surfaces decay risk, and writes the next conversation. The owner approves; the agent never auto-applies.

---

## 3a. Adopt is a section, not a single page (sub-nav)

The Adopt page has five sub-surfaces, each on its own route. They map to distinct daily workflows for the protagonist — not arbitrary tabs.

```
Design / Adopt
├── Overview     /design/adopt              ← default landing, the dashboard
├── Pitch        /design/adopt/pitch        ← pitch slot builder + artifact factory
├── Coalition    /design/adopt/coalition    ← Who-should-I-work-with + MVC
├── Inbox        /design/adopt/inbox        ← feedback queue + agent refinements
└── Activity     /design/adopt/activity     ← chronological stream + decay panel
```

| Sub-page | When the protagonist opens it | Surfaces |
|---|---|---|
| **Overview** | First load · "where am I?" | 1-pager preview, Acknowledgement Score, Coalition mosaic, Next Move card |
| **Pitch** | "I need to pitch X to Y" | Pitch slot builder, artifact factory (Slack / email / deck / brief), Open Questions editor |
| **Coalition** | "Who haven't I reached?" | Candidate cards with Why-them / Typed-ask / Draft-message, Minimum Viable Coalition panel |
| **Inbox** | Daily landing for active cases | Feedback queue with state filters, agent clustering, dismissal-with-reason flow |
| **Activity** | Weekly check-in | Chronological stream, Refinement history timeline, Decay risk panel |

**Why sub-routes, not in-page tabs**

- A colleague can be DM'd `/design/adopt/coalition` directly.
- The Adoption Agent's Next Move CTA can deep-link to the right surface.
- Each surface keeps URL state on reload — critical for Inbox filters.
- Distinct routes make the workspace nav addressable, which is consistent with the project's "vibe-coding a use case end-to-end" philosophy.

**Sidebar treatment**

The current workspace sidebar is two levels deep (Design → Adopt). Going three levels deep would crowd it. Instead: render Adopt's sub-pages as a **contextual sub-nav strip** at the top of every `/design/adopt/*` page — horizontal pills, blue-accent on active. Pattern borrowed from Linear and Vercel dashboards.

**Inbox vs Activity — kept separate on purpose**

Inbox is the *actionable* slice — what needs the owner's decision. Its count badge should always represent "real work to do." Activity is the *informational* slice — what has happened, including things you don't need to act on. Collapsing them into one stream destroys the Inbox count as a signal.

---

## 4. The adoption funnel (the spine of the page)

| Stage | Colleague action | Protagonist's signal |
|---|---|---|
| **Aware** | Opened share link | Eyeballs (view count) |
| **Interested** | Reacted 👍 / 🤔 / 👎 | Sentiment |
| **Engaged** | Section-anchored comment OR section vote | Substantive feedback |
| **Endorsed** | Publicly backed the whole case or a section | Named social proof |
| **Committed** | "I'll co-own / pilot / sponsor" | Coalition member |

Every feature must move someone one step right. No feature earns space unless it converts a stage.

---

## 5. The case 1-pager (canonical surface)

When the protagonist hits **Share**, recipients land on this — not the full workspace. Authenticated via signed share link (auth-light: react/comment with name + email; endorse requires full SSO).

```
┌────────────────────────────────────────────────────────────┐
│ HERO  · Problem + proposed AI use case (2 sentences)        │
├────────────────────────────────────────────────────────────┤
│ WHY IT WORKS                                                │
│   ① The hook       (Discover)                               │
│   ② The validation (Research)                               │
│   ③ The numbers    (Invest)                                 │
├────────────────────────────────────────────────────────────┤
│ COMPLIANCE    · One line from Govern                        │
│ ARCHITECTURE  · One line from Build                         │
│ OPERATING     · One line from Context                       │
│ READINESS     · One line from Solution                      │
├────────────────────────────────────────────────────────────┤
│ COALITION     · 12 faces · 4 sponsors · 8 champions         │
│ OPEN QUESTIONS · 3 things we're still working through        │
├────────────────────────────────────────────────────────────┤
│  [ 👍  🤔  👎 ]   [ Comment ]   [ Endorse ]   [ I'd co-own ] │
├────────────────────────────────────────────────────────────┤
│ ACTIVITY  · "Julia commented 10m ago" · "David endorsed"    │
└────────────────────────────────────────────────────────────┘
```

Every section is comment-anchored. The CTAs map directly onto the funnel stages.

The **OPEN QUESTIONS** section is non-negotiable. A pitch that is all upside is suspect — public acknowledgement of weakest assumptions is itself credibility. MBB rule: the strongest decks name the things they have not yet solved.

---

## 6. Pitch-first phase mapping

The Adopt page runs **in parallel** with the workspace phases — not after them. (This is a deliberate change from PRD §7 which framed Adopt as a Design sub-phase. The new model: the pitch builder is always live; each phase, as it completes, slots its sentence in.)

| Phase | Pitch sentence it owns | Slot status |
|---|---|---|
| Discover | The hook (problem statement + scoped automation goal) | Required for Public share |
| Research | The validation (peer benchmark + maturity) | Required for Endorse CTA |
| Invest | The numbers (Yr1, payback, score) | Required for Sponsor CTA |
| Govern | The compliance posture | Required for production-ready label |
| Build | The architectural assurance | Optional on 1-pager |
| Context | The operating-model snapshot | Optional on 1-pager |
| Adopt | The coalition snapshot (auto-derived) | Always live |
| Solution | The readiness snapshot | Required for "Take to CFO" gate |

Each agent's prompt gains one new output field: `pitchLine: string` (≤ 140 chars). The Pitch Builder panel shows empty slots and a "Fill slot" CTA that routes back to the relevant phase.

---

## 7. The three modules on the Adopt page

### 7.1 Module A — Who should I work with (routing engine)

Not a stakeholder grid. A recommended-first-conversations engine.

**Inputs:**
- Use-case domain (Finance → CFO + FinOps + Treasury)
- Onboarding org context (dept, federation entity)
- Prior similar use cases in registry (who shipped them?)
- In real mode: opt-in Slack/email signal scan; in demo: scripted per persona

**Output: 5–8 named cards**, each carrying:
- Name, title, photo, ADKAR tag (Awareness / Desire / Knowledge / Ability / Reinforcement)
- **Why them** — one sentence (role match, prior shipped UC, federation proximity)
- **Typed ask** — "Champion this technically" / "Endorse the financial case" / "Pilot it in your team"
- **First message draft** — calibrated to their role and the current pitch state
- One-click send (Slack DM, email, or workspace mention)

**Minimum Viable Coalition (MVC):** the system identifies the smallest set of people whose YES makes this real — typically 6, not 47. Surfaced as a single panel: "These 6 names get you to deployment-ready."

### 7.2 Module B — Pitch this (artifact factory)

Same case, different framings. The page generates audience-shaded artifacts from the same canonical 1-pager:

| Artifact | Length | Channel | Lead with |
|---|---|---|---|
| Slack card | 60 words + inline buttons | Slack DM / channel | Hook + 👍/comment CTAs |
| Email 1-pager | 1 page | Email body | Hero + numbers |
| Executive briefing | 2 pages PDF | CFO / board prep | Payback + risk posture |
| 5-slide deck | 5 slides PDF | Meeting | Story arc |
| Public link | Full 1-pager | URL | Everything |

CFO version leads with payback. CTO version leads with architecture. CCO leads with compliance posture. Same facts, different framings.

**Critical constraint:** the canonical 1-pager is the single source of truth. The other artifacts are *generated*, never independently edited. One edit, four artifacts updated.

### 7.3 Module C — Acknowledgement (the dashboard)

The page is alive — it moves.

**Surfaces:**
- **Coalition mosaic** — 12 faces, titles, dates, optional pull-quotes. Above the fold.
- **Acknowledgement Score** — composite (see §9). Calibrated against federation baseline: *"Deployed cases averaged 4 contributors at this stage. You have 11."*
- **Activity stream** — chronological: "Julia voted FOR, 10m ago. Michael suggested an edit."
- **Refinement history** — timeline of edits + which feedback drove them. Watching the case sharpen is itself proof.
- **Decay risk panel** — "3 endorsements expiring this week. Send a refresh ping?"
- **Recommended next move** — the page's single most prominent CTA, like a CRM next-best-action: *"You've been working on this case for 3 days. Your next move: send the 1-pager to these 3 people."*
- **Threshold gate** — when score crosses X, "Take to CFO" unlocks. The system tells you when you've earned the next conversation.

---

## 8. Feedback lifecycle (owner-sovereign, agent-assisted)

GitHub PR semantics, applied to ideas. Every feedback item passes through five states:

```
   Open ─→ Acknowledged ─→ Cleared ─→ Agent-proposed ─→ Applied
                              │
                              └→ Dismissed-with-reason
```

| State | Owner action | Public visibility |
|---|---|---|
| **Open** | Colleague posted | Visible on 1-pager |
| **Acknowledged** | Auto-set on owner read | Visible, shows "Owner has read" |
| **Cleared** | Owner decided: apply / dismiss / queue-for-agent | Visible, shows decision |
| **Agent-proposed** | Adoption Agent clustered cleared feedback, drafted refinement | Visible as "Pending refinement" |
| **Applied** | Owner approved refinement; case updated | Visible as section badge: "Refined by feedback" |
| **Dismissed** | Owner declined with reason | Visible, reason shown publicly |

**Two owner modes:**

- **Manual** — owner reads each comment, edits the case section directly, marks cleared.
- **Agent-assisted** — owner queues batch to Adoption Agent. Agent reads, clusters ("11 of 23 comments cluster around FTE redeployment concerns"), drafts a proposed paragraph for the affected section, returns to owner for approve / edit / reject.

**Dismissal discipline:** A dismissed comment must carry a one-line reason. ("Dismissed: this conflicts with the Round Rock dispatch model — see Context section.") Visible on the 1-pager next to the original comment. Transparent disagreement > silent ignoring. This is what keeps the crowd believing the system is honest.

---

## 9. Acknowledgement Score & decay

A composite metric, time-decayed, calibrated against federation baseline.

| Signal | Weight | Half-life | Renewable? |
|---|---|---|---|
| Reaction (👍 / 🤔 / 👎) | 1 | 30 days | No |
| Section comment | 5 | None — resolves to badge | N/A |
| Section vote (FOR / AGAINST / NEEDS WORK) | 3 | 60 days | No |
| Endorsement (whole case) | 15 | 90 days | Yes — one-click "still in" |
| Sponsorship (named) | 50 | None until revoked | N/A |
| Co-owner / pilot commit | 100 | None until revoked | N/A |

**Score formula:**
```
score(t) = Σ ( weight × decay(age, half_life) ) / baseline_for_phase
```
Where `baseline_for_phase` is the federation average for use cases at the same lifecycle stage. The score is therefore relative, not absolute.

**Decay risk surfacing:** Owner sees endorsements within 14 days of half-life as "needs refresh" with a one-click "ping" action.

**Threshold gates:**
- Score ≥ 30 + ≥ 1 champion comment → Design phase unlocks (currently unlocks immediately; this hardens it)
- Score ≥ 60 + Solution PRD complete → "Take to CFO" CTA unlocks
- Score ≥ 80 + Sponsor named → Execute / Deployment gate clears

---

## 10. Data model

```ts
type AdoptionCase = {
  id: string;                    // matches UseCase.id
  ownerId: string;               // Clerk user id
  pitch: PitchSlots;             // §6
  shareLink: string;             // signed, revocable
  shareLinkAccess: "view" | "comment" | "endorse";
  createdAt: Date;
  threshold: ThresholdState;
};

type PitchSlots = {
  hook?:        { text: string; phase: "discover"; updatedAt: Date; lockedByOwner: boolean };
  validation?:  { text: string; phase: "research";  updatedAt: Date; lockedByOwner: boolean };
  numbers?:     { text: string; phase: "invest";    updatedAt: Date; lockedByOwner: boolean };
  compliance?:  { text: string; phase: "govern" };
  architecture?:{ text: string; phase: "build" };
  operating?:   { text: string; phase: "context" };
  readiness?:   { text: string; phase: "solution" };
  openQuestions: string[];       // owner-authored, max 3
};

type Feedback = {
  id: string;
  caseId: string;
  authorId: string;              // resolves to email-light identity if no SSO
  section: PitchSlotKey | "whole-case";
  kind: "reaction" | "comment" | "vote" | "edit-suggestion";
  body: string | ReactionType | VoteType | EditSuggestion;
  state: "open" | "acknowledged" | "cleared" | "agent-proposed" | "applied" | "dismissed";
  dismissalReason?: string;
  refinementId?: string;         // links to Refinement when state = agent-proposed | applied
  createdAt: Date;
  updatedAt: Date;
};

type Endorsement = {
  id: string;
  caseId: string;
  endorserId: string;
  scope: "whole-case" | { section: PitchSlotKey };
  pullQuote?: string;            // max 140 chars
  level: "endorse" | "sponsor" | "co-own" | "pilot";
  createdAt: Date;
  refreshedAt?: Date;
  revokedAt?: Date;
};

type Refinement = {
  id: string;
  caseId: string;
  proposedBy: "agent" | string;  // "agent" or ownerId for manual edits
  section: PitchSlotKey;
  before: string;
  after: string;
  basedOnFeedback: string[];     // Feedback.ids
  state: "proposed" | "applied" | "rejected";
  rejectionReason?: string;
  createdAt: Date;
};

type CoalitionSuggestion = {
  caseId: string;
  personId: string;              // internal directory
  whyThem: string;
  typedAsk: "champion-tech" | "endorse-financial" | "pilot-team" | "compliance-review" | "operating-model";
  adkar: "A" | "D" | "K" | "Ab" | "R";
  draftMessage: string;
  status: "suggested" | "messaged" | "engaged" | "endorsed" | "declined";
};
```

---

## 11. Adoption Agent — prompt skeleton

The Adoption Agent runs on demand (owner clicks "Process feedback" or "Refresh next move").

**Inputs:**
- Current case state (all pitch slots, current 1-pager)
- All feedback in `cleared` state
- Coalition state
- Score history (last 30 days)

**Outputs:**
- **Refinement proposals** — clustered feedback → drafted refinement per affected section, with cited Feedback.ids
- **Next-move recommendation** — one sentence
- **Coalition gaps** — which Minimum Viable Coalition slots are unfilled
- **Decay alerts** — endorsements approaching half-life
- **Dismissal-reason suggestions** — for comments the owner has flagged but not yet given a reason for

**Owner-sovereign constraint:** Every output is a proposal. Nothing applies without owner approval. The agent is a power tool, not an autonomous editor.

---

## 12. UI surfaces (where does this live in the workspace?)

| Surface | Lives | Purpose |
|---|---|---|
| **Adopt / Overview** (`/design/adopt`) | Workspace, behind auth | 1-pager preview + Score + Coalition mosaic + Next Move |
| **Adopt / Pitch** (`/design/adopt/pitch`) | Workspace | Pitch slot builder + artifact factory + Open Questions editor |
| **Adopt / Coalition** (`/design/adopt/coalition`) | Workspace | Candidate cards + MVC panel + Draft-message handoff |
| **Adopt / Inbox** (`/design/adopt/inbox`) | Workspace | Feedback queue + agent refinement proposals |
| **Adopt / Activity** (`/design/adopt/activity`) | Workspace | Chronological stream + Refinement history + Decay panel |
| **Pitch Builder panel** | Sidebar drawer, visible on every Plan/Design/Execute page | Shows pitch slot completion in-context |
| **Public 1-pager** (`/share/[caseId]?token=…`) | Public, signed link | The colleague's landing surface |
| **Slack card** | Slack message unfurl | Light react + comment inline |
| **Email artifact** | Email body | 1-pager equivalent, replyable |
| **Comment gutter** | Right rail of public 1-pager | Section-anchored threads |

---

## 13. Out of scope for v1

- Public-internet sharing (initially internal-only share links)
- Anonymous endorsements (named only — endorsement is on the record)
- Multi-tenant collaboration across federation entities (single-org first)
- Inline rich-text editing of the case from the 1-pager (suggest-edit only)
- Sentiment trend chart over time (v1.1)
- Cross-case coalition reuse ("these 6 endorsed your last UC — pre-invite them?") — v1.1
- Real Slack / email integration in `real` mode (v1 ships demo-mode flows; integration is a follow-on)

---

## 14. Step-by-step implementation plan

Ordered by precedence. Each step lists artifacts touched, agents involved, and the success check that proves the step is done.

### Step 0 — Route scaffolding + sub-nav

**Why first:** The five sub-surfaces need to exist as addressable routes before there's anything to fill them with. Cheap to ship, unlocks every later step.

**Touch:**
- `app/(workspace)/design/adopt/layout.tsx` — new shared layout that renders the sub-nav strip + `{children}`.
- `app/(workspace)/design/adopt/page.tsx` — Overview (keep existing Adoption Agent panel as placeholder for now).
- `app/(workspace)/design/adopt/pitch/page.tsx` — placeholder.
- `app/(workspace)/design/adopt/coalition/page.tsx` — placeholder.
- `app/(workspace)/design/adopt/inbox/page.tsx` — placeholder.
- `app/(workspace)/design/adopt/activity/page.tsx` — placeholder.
- `app/(workspace)/design/adopt/_components/AdoptSubNav.tsx` — horizontal pills, blue-accent on active.
- `app/(workspace)/workspace.css` — sub-nav styles.

**Success check:** `/design/adopt/{,pitch,coalition,inbox,activity}` all return 200. Sub-nav highlights the active route. Overview still renders the existing Adoption Agent against the AAA seed.

---

### Step 1 — Pitch slot scaffolding (data model + persistence)

**Why first:** Nothing on the Adopt page makes sense without somewhere to read pitch slots from. This is the spine.

**Touch:**
- `lib/workspace-state.ts` — add `pitch: PitchSlots` to per-use-case state (cookie payload extended, localStorage shape extended).
- `lib/aaa-catalog.ts` — seed demo `pitch` slots for the 7 AAA cases so demo mode lights up immediately.
- `lib/schemas/` — Zod schema for `PitchSlots`.
- `prisma/schema.prisma` — add `pitch` JSON column to `UseCase` table (real mode persistence).

**Success check:** `getPitchSlots(useCaseId)` returns a typed object in both modes. AAA seed has all 7 slots filled. A fresh user UC has all slots empty.

---

### Step 2 — Pitch Builder panel (sidebar drawer)

**Why:** The protagonist needs to see the pitch evolving as they go through Plan/Design/Execute. Visible incompleteness is the motivator.

**Touch:**
- `app/(workspace)/_components/PitchBuilder.tsx` — new client component, right rail of every workspace page.
- `app/(workspace)/layout.tsx` — slot it in.
- `app/(workspace)/workspace.css` — styles.
- Extend each phase's `agent-prompts.ts` entry to emit `pitchLine` (≤ 140 chars).

**Success check:** Running the Discover agent fills the `hook` slot. Pitch Builder shows it. Empty slots show a "Fill slot" CTA that navigates to the right phase.

---

### Step 3 — The canonical 1-pager component

**Why:** This is the *single source of truth* for what gets shared. Everything else (Slack card, email, deck) is generated from this.

**Touch:**
- `app/(workspace)/_components/CasePager.tsx` — new component, renders the §5 layout from `PitchSlots` + coalition + activity.
- `app/(workspace)/design/adopt/page.tsx` — show the 1-pager preview at the top of the Adopt page.
- Honest "Open Questions" section — owner-authored, max 3 items.

**Success check:** Adopt page renders the 1-pager. Empty slots show as `—` with a soft "needs Plan→Discover" hint. Owner can edit Open Questions inline.

---

### Step 4 — Public share link route

**Why:** The colleague lands here, not in the workspace.

**Touch:**
- `app/share/[caseId]/page.tsx` — public route, signed-token gated.
- `app/api/share/route.ts` — generates / revokes signed tokens for a case.
- `app/(workspace)/_components/ShareDialog.tsx` — copy-link + "send to Slack" + "send to email" UI.

**Auth model:** Signed JWT in URL. `view` scope (anyone with link), `comment` scope (any signed-in colleague), `endorse` scope (SSO required).

**Success check:** Owner clicks Share → gets a link. Opening the link in an incognito window renders the 1-pager (read-only). Adding `&scope=comment` reveals the comment gutter.

---

### Step 5 — Reactions + section comments (Feedback v1: open → cleared)

**Why:** This is the funnel's first three rungs (Interested → Engaged). Until colleagues can react and comment, nothing else moves.

**Touch:**
- `app/api/feedback/route.ts` — POST a Feedback, list Feedback for a case.
- `app/(workspace)/_components/CommentGutter.tsx` — right-rail UI for section-anchored threads.
- `app/(workspace)/_components/ReactionBar.tsx` — 👍 🤔 👎 + count.
- `app/(workspace)/design/adopt/InboxPanel.tsx` — owner view: feedback list with state filter, one-click Acknowledge / Clear / Dismiss-with-reason.

**Success check:** A colleague (via share link) clicks 👍, drops a comment on the "Numbers" section. Owner sees both in the Adopt page Inbox. Owner clicks Dismiss → a reason field appears, must be filled. Dismissal shows on the 1-pager with the reason.

---

### Step 6 — Endorsements (Feedback v1: funnel rung 4)

**Why:** Endorsement is the most-quoted signal on the 1-pager. Coalition mosaic depends on it.

**Touch:**
- `app/api/endorse/route.ts` — POST endorsement (whole-case or section), refresh endorsement, revoke endorsement.
- `app/(workspace)/_components/EndorseDialog.tsx` — opt to add a pull-quote (≤ 140 chars).
- `app/(workspace)/_components/CoalitionMosaic.tsx` — visual block, 12 faces above the fold on the 1-pager.

**Success check:** A signed-in colleague clicks Endorse → optional pull-quote → submitted. Coalition mosaic shows them within 1s. Their endorsement appears on the 1-pager with timestamp.

---

### Step 7 — Acknowledgement Score + decay engine

**Why:** Until there's a single composite number, the page reads like a list of artifacts. The score is the dashboard's headline.

**Touch:**
- `lib/adoption-score.ts` — pure function: `(feedback[], endorsements[], baselines) → number`.
- `lib/adoption-decay.ts` — half-life math for reactions / votes / endorsements.
- `app/(workspace)/_components/ScoreCard.tsx` — headline number + delta-vs-baseline + decay risk panel.

**Success check:** Score updates within 1s of a new endorsement. Endorsements within 14 days of half-life surface as "needs refresh" with a one-click ping.

---

### Step 8 — Adoption Agent: clustering + refinement proposals

**Why:** Owner sovereignty without agent assist = death by inbox. Clustering is the unlock.

**Touch:**
- `lib/agent-prompts.ts` — add `adopt` agent with the §11 skeleton.
- `app/api/agent/route.ts` — wire `adopt` agent.
- `app/(workspace)/design/adopt/RefinementInbox.tsx` — owner view: agent-proposed refinements with Approve / Edit / Reject + the source Feedback shown alongside.

**Success check:** Owner queues 12 cleared comments → "Process with agent" → agent returns 3 clustered refinement proposals, each citing source Feedback.ids. Owner approves one → the case section updates. Affected Feedback marked `applied`. Section gets a "Refined by feedback" badge on the 1-pager.

---

### Step 9 — Module A: "Who should I work with"

**Why:** The protagonist's first day on the page is "who do I email." This module answers that.

**Touch:**
- `lib/coalition-suggest.ts` — heuristic engine: matches use-case domain + persona + prior shipped UCs to candidate people.
- `app/(workspace)/design/adopt/CoalitionPanel.tsx` — 5–8 candidate cards with Why them / Typed ask / Draft message / Send.
- `lib/aaa-catalog.ts` — seed demo persons (Sarah Mitchell, Michael Tanaka, Anika Kapoor, Julia Lindqvist, David Rodriguez per PRD §3).
- Minimum Viable Coalition computation — pure function over the candidate list and the case's required sign-offs.

**Success check:** On a fresh AAA use case, Adopt page surfaces 5 named candidates with role-appropriate asks. MVC panel shows "These 6 names get you to deployment-ready." Clicking "Send" composes the draft and offers Slack / email handoff.

---

### Step 10 — Module B: Pitch artifact factory

**Why:** Same case, four pitches. This is the multiplier for the protagonist's outreach.

**Touch:**
- `lib/pitch-artifacts.ts` — pure functions: `toSlackCard(case)`, `toEmailBody(case)`, `toExecBriefing(case)`, `toFiveSlideDeck(case)`. Each leads with a different framing.
- `app/(workspace)/design/adopt/PitchToolkit.tsx` — preview each artifact, copy / download / send.
- PDF generation for the briefing + deck — Node-side, deferred until v1.1 if slow.

**Success check:** Owner picks "Email 1-pager," sees a preview leading with payback. Clicks "Send to Sarah Mitchell" → opens mail client with the 1-pager pre-filled, link to public 1-pager appended.

---

### Step 11 — Activity stream + Recommended Next Move

**Why:** The page needs to feel like progress. Without these two surfaces, it reads as static.

**Touch:**
- `app/(workspace)/design/adopt/ActivityStream.tsx` — chronological feed of Feedback + Endorsement + Refinement events. Live-polled or server-sent events.
- `app/(workspace)/design/adopt/NextMoveCard.tsx` — top-of-page CTA. Composed by Adoption Agent.

**Recommended Next Move logic:**
- If MVC has gaps → "Send the 1-pager to these 3 people."
- Else if cleared feedback ≥ 5 → "Run the agent on your inbox."
- Else if endorsements approaching decay → "Refresh endorsement from Anika."
- Else if score crossed threshold → "Take this to the CFO. Use the executive briefing."
- Else → "Update Open Questions — your case has been stable for 5 days."

**Success check:** Adopt page header always shows one prioritised next move. Clicking it routes to the right surface.

---

### Step 12 — Threshold gates wired into workspace navigation

**Why:** The architectural shift from the current PRD: Adopt runs in parallel and *gates other phases*. Score-based gating closes the loop.

**Touch:**
- `lib/workspace-state.ts` — extend `isDesignUnlocked` and `isExecuteUnlocked` to read Acknowledgement Score.
- `app/(workspace)/_components/Sidebar.tsx` — show locked gates with the threshold needed.
- Soft-default these gates OFF for v1 (owner can override) — turn ON once the org has had a learning curve.

**Success check:** A use case with score < 30 shows Design phase as "Locked — needs 1 champion comment to unlock." Toggling owner override allows manual progress; the gate is advisory not enforcing in v1.

---

### Step 13 — Visual polish + verification

**Touch:**
- `workspace.css` — design tokens for new components (consistent with existing `--blue`, `--blue-dim`, `--t1..4`).
- Test the public 1-pager in incognito mode (no auth).
- Spot-check each new agent prompt against the demo AAA cases.
- Browser pass: dashboard / plan / adopt / public 1-pager / Slack card preview.

**Success check:** Adoption page renders the demo AAA `Autonomous Roadside Triage` case with: 7 pitch slots filled, 12 endorsements, score ~76, coalition mosaic populated, activity stream replaying 14 days of events, next move = "Take this to the CFO."

---

## 15. Open decisions (mark before code)

1. **Score thresholds.** Numbers above are placeholders. Calibrate against AAA seed once the score engine runs.
2. **Share link auth tier.** SSO-required for endorse is the default; if it kills participation, fall back to verified-email endorsement.
3. **Real-mode coalition source.** Slack / email scan is invasive. Default to opt-in per use case, surfaced clearly during the protagonist's first share action.
4. **Decay half-life.** 30 / 60 / 90 are starting points. Watch federation-wide ageing data once a few cases ship.

---

*Adapteam AI — Product Mindset*
*skill-adoption.md · v0.1 · 2026-05-19*
*Status: ready for implementation, awaiting threshold calibration*
