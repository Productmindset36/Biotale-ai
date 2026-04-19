/* Biotale demo seed.
   Populates a target user with realistic use cases + next actions so the
   dashboard is never empty when a buyer opens the browser.

   Usage:
     SEED_USER_ID=user_xxxxx SEED_EMAIL=demo@biotale.ai npm run seed

   Idempotent: re-running refreshes use cases + actions for the same user.
*/
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const USER_ID = process.env.SEED_USER_ID;
const EMAIL = process.env.SEED_EMAIL || "demo@biotale.ai";

if (!USER_ID) {
  console.error("[seed] Missing SEED_USER_ID. Sign into the app once, copy your Clerk user id, then re-run with SEED_USER_ID=user_xxx npm run seed");
  process.exit(1);
}

const USE_CASES = [
  {
    title: "Payroll support automation",
    description: "Investment case in review with CFO",
    quadrant: "Invest",
    urgency: "bleed",
    urgencyLabel: "Cost Bleed",
    team: "Finance",
    score: 95,
    status: "review",
    yr1Savings: "$355K",
    deflectionRate: "68%",
    paybackMonths: "7.2mo",
    irr: "127%",
    npv: "$4.8M",
  },
  {
    title: "Customer service chatbot",
    description: "Workbench open · prompts drafted",
    quadrant: "Invest",
    urgency: "lag",
    urgencyLabel: "Falling Behind",
    team: "CX",
    score: 92,
    status: "active",
    yr1Savings: "$280K",
    deflectionRate: "54%",
    paybackMonths: "9mo",
    irr: "98%",
    npv: "$3.2M",
  },
  {
    title: "Fraud detection pipeline",
    description: "Use case registered · awaiting build",
    quadrant: "Invest",
    urgency: "risk",
    urgencyLabel: "Double-Sided Risk",
    team: "Risk",
    score: 88,
    status: "active",
    yr1Savings: "$2.0M",
    deflectionRate: "—",
    paybackMonths: "11mo",
    irr: "142%",
    npv: "$8.4M",
  },
  {
    title: "AI back office platform",
    description: "Discovery complete · scoping next",
    quadrant: "Moonshot",
    urgency: "moon",
    urgencyLabel: "Moonshot",
    team: "Finance",
    score: 78,
    status: "draft",
    yr1Savings: "$4.0M",
    deflectionRate: "—",
    paybackMonths: "18mo",
    irr: "86%",
    npv: "$12.0M",
  },
  {
    title: "Expense report processor",
    description: "Prompt playground tested",
    quadrant: "Harvest",
    urgency: "ceil",
    urgencyLabel: "Ops Ceiling",
    team: "Finance",
    score: 82,
    status: "active",
    yr1Savings: "$120K",
    deflectionRate: "72%",
    paybackMonths: "6mo",
    irr: "104%",
    npv: "$1.1M",
  },
];

const ACTIONS = [
  { title: "Send investment case to CFO Sarah Chen", priority: "high", link: "investment-case.html" },
  { title: "Complete governance checklist for payroll use case", priority: "high", link: "workbench.html" },
  { title: "Review 3 pending stakeholder votes", priority: "med", link: "workbench.html" },
  { title: "Add guardrails to customer service chatbot", priority: "med", link: "workbench.html" },
  { title: "Register fraud detection in AI registry", priority: "low", link: "use-case-cards.html" },
];

async function main() {
  console.log(`[seed] Target user: ${USER_ID}`);

  await prisma.user.upsert({
    where: { id: USER_ID },
    update: { email: EMAIL },
    create: { id: USER_ID, email: EMAIL, firstName: "Navin", lastName: "Peiris" },
  });

  const org = await prisma.organization.upsert({
    where: { userId: USER_ID },
    update: {
      companyName: "Acme Corporation",
      companyIndustry: "Financial Services",
      sizeLabel: "1,000–5,000",
      regions: ["US", "CA", "EU"],
      functions: ["Finance", "CX", "Risk", "HR"],
      onboardingCompleted: true,
    },
    create: {
      userId: USER_ID,
      companyName: "Acme Corporation",
      companyIndustry: "Financial Services",
      size: "1200",
      sizeLabel: "1,000–5,000",
      regions: ["US", "CA", "EU"],
      functions: ["Finance", "CX", "Risk", "HR"],
      onboardingCompleted: true,
    },
  });
  console.log(`[seed] Organization: ${org.id}`);

  // Refresh: wipe this org's prior demo data, then recreate
  await prisma.action.deleteMany({ where: { orgId: org.id } });
  await prisma.useCase.deleteMany({ where: { orgId: org.id } });

  for (const uc of USE_CASES) {
    await prisma.useCase.create({ data: { orgId: org.id, ...uc } });
  }
  console.log(`[seed] Created ${USE_CASES.length} use cases`);

  for (const a of ACTIONS) {
    await prisma.action.create({
      data: { orgId: org.id, userId: USER_ID, ...a },
    });
  }
  console.log(`[seed] Created ${ACTIONS.length} actions`);

  console.log("[seed] Done. Refresh your dashboard.");
}

main()
  .catch((err) => {
    console.error("[seed] Failed:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
