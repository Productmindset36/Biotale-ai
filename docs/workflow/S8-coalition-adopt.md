# S8 — Build the Coalition (Adopt)

**Arc:** Sell (runs in parallel with S2–S10)
**Owner (RACI):** Transformation partner (R + A) · Engagement Manager (R) · Client COO (informed)
**Time:** Starts Day 2 of the engagement. Runs to S10 close. Active throughout.
**Workspace route:** `/design/adopt/{,pitch,coalition,inbox,activity}`
**Agent:** `adoption` (see `lib/agent-prompts.ts`)
**Status:** ✅ Shipped end-to-end. Most-built section of the workspace. **Deep dive: see `skill-adoption.md` §3b for the full 12 sub-steps.**

---

## 1. The consultant's intent

S8 is the parallel strand. While S1–S7 are happening in sequence, S8 builds the coalition that turns the case from "consultant recommendation" into "client commitment."

The case is shared with named client people from the moment S1 produces a problem statement. They react. They comment. They endorse. The 1-pager grows slot by slot as each Step lands. By S10 the artifact has *fingerprints all over it* — and the client's CFO is signing off on something their own peers have already shaped.

**The moment-of-truth question this Step answers:** *"By the time the deck is presented, how many client peers are already on the record backing it?"*

A deck with 0 client endorsements is a consulting recommendation. A deck with 6 named client endorsers and one named sponsor is a client decision the firm helped structure.

---

## 2. Inputs

**From the consultant (manual):**

- Engagement scope letter — who's the client's named sponsor, who's the COO, who's on the steering committee
- Stakeholder map from the kickoff (S1 byproduct) — who attended, what role, what they said
- Partner's prior-engagement memory — *"this client's CIO is supportive of AI but watches budget; route through finance first"*

**From the system (auto-pulled):**

- Pitch slots populated as Steps complete (`lib/pitch-slots.ts`)
- Candidate cards from `lib/coalition-suggest.ts` — 5–8 named people with typed asks
- Acknowledgement Score from `lib/adoption-score.ts` — composite of reactions, comments, endorsements, sponsorships, weighted with decay
- Refinement proposals from the Adoption Agent — clusters of cleared feedback

---

## 3. AI behaviour

**Adopt Agent system prompt:** see `lib/agent-prompts.ts` `adoption` entry.

**Output schema:** see `skill-adoption.md` §10 for the full TypeScript types — `AdoptionCase`, `PitchSlots`, `Feedback`, `Endorsement`, `Refinement`, `CoalitionSuggestion`.

**Where AI stops (owner-sovereign rule):**

- The agent never auto-applies refinements. Owner approves each proposal.
- Coalition routing surfaces candidates; the consultant decides whom to message.
- Dismissals require a public one-line reason — the human owns the words.

**For the full behavioural spec:** read `skill-adoption.md` §11 (Adoption Agent prompt skeleton) and §3b (the 12-step Adopt workflow with sub-step statuses).

---

## 4. Irreducibly human decisions

This Step has more irreducibly-human decisions than any other in the workflow. The full list is in `skill-adoption.md` §7. Key ones the partner cares about:

| # | Decision | Consequence of getting it wrong |
|---|---|---|
| 1 | The order of outreach — who hears first, who hears next | Sponsor hearing it from a peer first = lost trust. Sponsor hearing it from you = aligned commitment. |
| 2 | When to share what scope (view / comment / endorse) | View-only too long = no momentum. Endorse-permission too early = premature commitments. |
| 3 | Which dismissals are public and which require partner override | A dismissed comment with a weak reason is worse than no dismissal at all. |
| 4 | When to escalate from coalition building to sponsor confirmation | Too early: sponsor hasn't seen enough. Too late: sponsor learns of the case from the steering committee. |
| 5 | Whether to run a federation share (multi-entity coalition) | Federation share adds power but also adds political complexity. Some clients want it; some don't. |

---

## 5. Output artifact

**Internal data structure:** `PitchPager` + `Feedback[]` + `Endorsement[]` + `Refinement[]` — see `skill-adoption.md` §10.

**Client-facing presentation form:**

S8's output is *the 1-pager itself*, plus the coalition mosaic. The 1-pager is the deck's executive summary by S10 — the partner does not write a new exec summary; the 1-pager IS the exec summary.

```
HERO     Round Rock dispatch handles 2.4M roadside calls/yr at $83 CPC.
         Autonomous triage on Capacity + DXC + Lex deflects 66% without
         an agent.

WHY IT WORKS
  1. Hook         (Discover)   2.4M calls/yr · $83 CPC · 9.4-min AHT
  2. Validation   (Research)   AAA Washington and ACG run this · Capacity 30M+
  3. Numbers      (Invest)     $4.7M Yr-1 · 5-month payback · IRR 218%

COMPLIANCE     PCI-DSS tokenized · Texas §545.157 aligned
ARCHITECTURE   60% reuse · 2 build agents · Capacity-embedded eng Yr-1
OPERATING      Net 0 new hires · 14 dispatcher redeployments · $1.61M steady
READINESS      Eval passing · PRD final · ready for 90-day Round Rock pilot

COALITION      12 endorsers · 4 sponsor/co-own/pilot · 8 endorse
OPEN QUESTIONS · 2019-incident risk: federation share gated on pilot
               · Sponsor continuity: backup named
               · Cross-club log residency: AAA Inc legal pending

[ 👍  🤔  👎 ]    [ Comment ]    [ Endorse ]    [ I'd co-own ]
```

**Coalition mosaic** (12 named faces, titles, dates, optional quotes) renders above the fold on the public 1-pager.

---

## 6. Quality bar — partner-grade checks

The full quality bar (~25 items across the 12 sub-steps) is in `skill-adoption.md` §7. Partner-grade summary:

- [ ] Minimum Viable Coalition (6 named slots) is ≥ 4 filled by Week 4
- [ ] At least one slot is `sponsor` or `co-own` level (not just `endorse`)
- [ ] Acknowledgement Score is positive and within target federation baseline
- [ ] No dismissed feedback lacks a public reason
- [ ] Pitch has all 8 slots filled by S10 readout
- [ ] Open Questions section is non-empty (honesty signal)
- [ ] At least one refinement has been applied — proof the case has evolved through coalition input
- [ ] Decay-risk endorsements have been refreshed (no zombie endorsements in the mosaic)

---

## 7. Frameworks woven in

| Framework | Why it fits this moment |
|---|---|
| **ADKAR (Awareness/Desire/Knowledge/Ability/Reinforcement)** | Every candidate card carries an ADKAR tag — the consultant routes outreach by where the person is on the adoption curve. |
| **Kotter's coalition step** | "Form a powerful guiding coalition" — Kotter's step 2 is operationalised as the Minimum Viable Coalition (6 named slots). |
| **McKinsey Influence Model** | Role modeling + Understanding + Reinforcement + Skill building — the four levers map onto outreach typed-asks. |
| **Stakeholder grid (influence × support)** | Underpins the coalition routing engine — the cards favour high-influence + low-support (the convince work) and high-influence + high-support (the sponsor protect). |
| **Owner-sovereign principle** | Practice-internal, surfaced in `skill-adoption.md` §3 — every refinement requires owner approval. Crowd shapes, owner decides. |

---

## 8. Anti-patterns

The full anti-pattern catalogue is in `skill-adoption.md` (across the Step files and §8). Top five for partner attention:

**1. Treating Adopt as the last week.** *Engagement runs S1–S7 in linear order, opens the share link in Week 5, hopes for endorsements before the readout.* What to do instead: share link mints on Day 2 — even with one slot filled. The coalition grows as the case grows.

**2. Coalition by inflation.** *26 endorsements, all "I support this" no quotes, no edits. Looks impressive; means nothing.* What to do instead: weight matters. One sponsor + 3 substantive comments + 1 applied refinement > 26 reactions.

**3. Silent dismissals.** *Owner dismisses 4 comments without reasons. Contributors notice. Crowd believes the case is being ignored. Engagement loses energy.* What to do instead: every dismissal has a one-line public reason. Transparent disagreement > silent ignoring.

**4. Sponsor by surprise.** *Partner adds CFO as sponsor in the 1-pager without telling them first. CFO sees it in the steering committee, recoils.* What to do instead: every sponsor designation is preceded by a personal conversation. The 1-pager surfaces the commitment; it does not create it.

**5. Federation share at the wrong moment.** *Engagement is mid-Round-Rock-pilot. Partner shares across all 6 federation entities. AAA Washington starts asking questions about scope that wasn't theirs to ask.* What to do instead: federation share is a deliberate S10-era decision, not an S1-era reflex. Round Rock first; federation when the case has earned it.

---

## Transition out

S8 doesn't "transition out" in the way Sense and Shape Steps do. It runs through S10. The handoff to S10 is when:

1. The 1-pager has all 8 slots filled
2. Minimum Viable Coalition has its 4–6 named slots filled
3. At least one applied refinement is on record
4. Acknowledgement Score crosses the practice's threshold (default 60)
5. Sponsor + co-own slots are committed

At that point, S10 takes the 1-pager and shapes it into the PRD's executive summary. The coalition mosaic becomes the deck's *"Who has shaped this"* slide.

---

## Example walkthrough — AAA Texas Roadside Triage

***

***Day 2 of engagement. S1 is done (Roadside Triage hook). Senior associate mints a share link with scope `comment`. Sends Slack DM to four people:***

- ***Sarah Mitchell (CFO) — *"5-month payback case for Round Rock. Numbers section is the lede. Two-min read."****
- ***Michael Tanaka (CTO) — *"Reuses Capacity + DXC + AWS Connect. Architecture page is short. 🙏 thumbs up if aligned."****
- ***Anika Kapoor (CCO) — *"§545.157 + PCI-DSS posture. Walk me through what's missing for your sign-off."****
- ***Julia Lindqvist (VP Operations) — *"FTE redeployment proposed. Premier-tier carve-outs not yet specified. Sketch?"****

***Day 3. Three reactions, two comments arrive. Sarah votes FOR on the Numbers section. Michael asks about confidence threshold. Julia comments on Premier carve-outs (substantive, queued).***

***Days 4–14. S2 and S3 run. Pitch slots populate. Coalition grows.***

***Day 14. By the time S4 closes, the 1-pager has 9 comments, 3 endorsements, 1 sponsor (Sarah). Tom Reyes (Round Rock Branch Manager) volunteers as pilot lead: *"I'll pilot this in Round Rock."****

***Day 21. End of S5. Adoption Agent clusters the 12 cleared comments: 7 cluster around the operating-model FTE plan, 3 around the dispatch-orchestrator handoff, 2 around compliance. The agent drafts a refinement for the operating-model slot incorporating the FTE clarification. Senior associate edits and approves. The pitch slot updates. The 1-pager shows "Refined by feedback" badge on the Operating row.***

***Day 28. End of S7. Coalition mosaic: 12 endorsers, 2 sponsors (Sarah + Brian Walsh, ACE COO), 1 pilot commit (Tom). Acknowledgement Score 76. Next Move card on Overview reads: *"Take this to the CFO. Use the executive briefing."****

***Day 35. S10 readout. Partner presents the 1-pager as the executive summary. CFO Sarah Mitchell says: *"I've already seen this — Tom's running the pilot, Brian's sponsoring at federation level, my finance team has signed on the payback. We're approving the pilot today."****

***The case is approved before the deck finishes presenting. That's S8 done right.***

***

---

## Critical files

**S8 is the most-built section of the workspace. The full file list is:**

- Surface: `app/(workspace)/design/adopt/*`
- Pitch slots: `lib/pitch-slots.ts`
- Feedback store: `lib/feedback-store.ts`
- Endorsements store: `lib/endorsements-store.ts`
- Score engine: `lib/adoption-score.ts`
- Coalition routing: `lib/coalition-suggest.ts`
- Next Move engine: `lib/next-move.ts`
- Pitch artifact factory: `lib/pitch-artifacts.ts`
- Public share route: `app/share/[caseId]/page.tsx`
- Share token signing: `lib/share-token.ts`

**For the per-component design rationale, the 12 sub-step workflow, status tags, and the future complexity parking lot — read `skill-adoption.md` end to end.** It is the master document for the Sell arc.

---

## A note on parallel execution

The four arcs of the workflow are typically taught in sequence: Sense → Shape → Sell → Ship. The temptation is to treat Sell as the third *phase* — *"first we Sense, then we Shape, then we Sell, then we Ship."*

That's wrong. Sell starts at Day 2 of Sense. Sell runs through Ship. Sell is the parallel strand that converts every other arc's output into client commitment.

Practices that run Adopt as a final-week activity produce decks that ship and don't get implemented. Practices that run Adopt continuously from Day 2 produce engagements where the client is making the decision *before* the deck is presented. The deck becomes the confirmation, not the conversion.

That's the partner-level move S8 enables.
