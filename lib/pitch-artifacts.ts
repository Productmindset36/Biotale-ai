/**
 * Pitch artifact factory.
 *
 * Single canonical PitchPager → four audience-shaded outputs. Same facts,
 * different framings. CFO leads with payback; CTO leads with architecture;
 * CCO leads with compliance posture; Slack leads with the hook.
 *
 * Step 10 of skill-adoption.md. PDF generation deferred — outputs are plain
 * text for clipboard / email body / Slack paste.
 */

import type { PitchPager } from "@/lib/pitch-slots";

export type ArtifactKind = "slack" | "email" | "exec" | "deck";

function slotOr(pager: PitchPager, key: keyof PitchPager["slots"], fallback = "—"): string {
  return pager.slots[key]?.text ?? fallback;
}

export function toSlackCard(pager: PitchPager): string {
  return [
    `*${pager.title}*`,
    pager.hero || "_hero couplet not set_",
    "",
    `• ${slotOr(pager, "hook")}`,
    `• ${slotOr(pager, "numbers")}`,
    `• ${slotOr(pager, "validation")}`,
    "",
    "👍   🤔   👎   ·   Comment   ·   Endorse",
  ].join("\n");
}

export function toEmailBody(pager: PitchPager): string {
  const parts: string[] = [];
  parts.push(`Subject: ${pager.title}`);
  parts.push("");
  parts.push("Hi —");
  parts.push("");
  parts.push(pager.hero || "[Hero couplet not yet set]");
  parts.push("");
  parts.push("Why it works:");
  parts.push(`  1. ${slotOr(pager, "hook")}`);
  parts.push(`  2. ${slotOr(pager, "validation")}`);
  parts.push(`  3. ${slotOr(pager, "numbers")}`);
  parts.push("");
  parts.push(`Compliance · ${slotOr(pager, "compliance")}`);
  parts.push(`Architecture · ${slotOr(pager, "architecture")}`);
  parts.push(`Operating model · ${slotOr(pager, "operating")}`);
  parts.push(`Readiness · ${slotOr(pager, "readiness")}`);
  parts.push("");
  if (pager.openQuestions.length > 0) {
    parts.push("Still working through:");
    for (const q of pager.openQuestions) parts.push(`  · ${q}`);
    parts.push("");
  }
  parts.push("React or comment on the 1-pager (link).");
  return parts.join("\n");
}

export function toExecBriefing(pager: PitchPager): string {
  // CFO version: leads with the numbers.
  return [
    `EXECUTIVE BRIEFING — ${pager.title}`,
    "",
    "THE CASE",
    `  ${slotOr(pager, "numbers")}`,
    "",
    "THE PROBLEM",
    `  ${pager.hero || "[Hero couplet not yet set]"}`,
    "",
    "WHY THIS WORKS (validation)",
    `  ${slotOr(pager, "validation")}`,
    "",
    "WHY THIS WORKS (hook)",
    `  ${slotOr(pager, "hook")}`,
    "",
    "POSTURE",
    `  Compliance     ${slotOr(pager, "compliance")}`,
    `  Architecture   ${slotOr(pager, "architecture")}`,
    `  Operating      ${slotOr(pager, "operating")}`,
    `  Readiness      ${slotOr(pager, "readiness")}`,
    "",
    "COALITION",
    `  ${slotOr(pager, "coalition", "No endorsers yet — coalition is forming.")}`,
    "",
    pager.openQuestions.length > 0 ? "WHAT WE'RE STILL WORKING THROUGH" : "",
    ...pager.openQuestions.map((q) => `  · ${q}`),
  ]
    .filter(Boolean)
    .join("\n");
}

export function toFiveSlideDeck(pager: PitchPager): string {
  return [
    "SLIDE 1 — THE PROBLEM",
    pager.hero || "[Hero couplet not yet set]",
    "",
    "SLIDE 2 — WHY THIS WORKS",
    `· ${slotOr(pager, "hook")}`,
    `· ${slotOr(pager, "validation")}`,
    "",
    "SLIDE 3 — THE NUMBERS",
    slotOr(pager, "numbers"),
    "",
    "SLIDE 4 — POSTURE",
    `Compliance · ${slotOr(pager, "compliance")}`,
    `Architecture · ${slotOr(pager, "architecture")}`,
    `Operating · ${slotOr(pager, "operating")}`,
    "",
    "SLIDE 5 — READINESS + ASK",
    slotOr(pager, "readiness"),
    "",
    slotOr(pager, "coalition", "Coalition forming."),
    "",
    pager.openQuestions.length > 0 ? "Open questions:" : "",
    ...pager.openQuestions.map((q) => `  · ${q}`),
  ]
    .filter(Boolean)
    .join("\n");
}
