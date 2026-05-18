/* adapteam.ai demo seed.
   Populates a target user with realistic use cases + next actions so the
   dashboard is never empty when a buyer opens the browser.

   Usage:
     SEED_USER_ID=user_xxxxx SEED_EMAIL=demo@adapteam.ai npm run seed

   Idempotent: re-running refreshes use cases + actions for the same user.
*/
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const USER_ID = process.env.SEED_USER_ID;
const EMAIL = process.env.SEED_EMAIL || "demo@adapteam.ai";

if (!USER_ID) {
  console.error("[seed] Missing SEED_USER_ID. Sign into the app once, copy your Clerk user id, then re-run with SEED_USER_ID=user_xxx npm run seed");
  process.exit(1);
}

const USE_CASES = [
  {
    title: "Autonomous Roadside Triage & Dispatch",
    description: "Capacity + DXC + Amazon Lex stack — investment case under ACE COO review",
    quadrant: "Invest",
    urgency: "bleed",
    urgencyLabel: "Cost Bleed",
    team: "Automotive Services",
    score: 92,
    status: "review",
    yr1Savings: "$4.7M",
    deflectionRate: "66%",
    paybackMonths: "5mo",
    irr: "218%",
    npv: "$12.4M",
  },
  {
    title: "Predictive Field Service Scheduling",
    description: "Salesforce Agentforce — pilot live with Round Rock AAR network",
    quadrant: "Invest",
    urgency: "ceil",
    urgencyLabel: "Ops Ceiling",
    team: "Automotive Services",
    score: 89,
    status: "active",
    yr1Savings: "$2.1M",
    deflectionRate: "—",
    paybackMonths: "7mo",
    irr: "164%",
    npv: "$6.8M",
  },
  {
    title: "CSAA Claims Document Automation (VCA)",
    description: "OCR + NetSuite ERP — adjuster Home-Flex enablement",
    quadrant: "Invest",
    urgency: "lag",
    urgencyLabel: "Falling Behind",
    team: "Insurance & Financial Underwriting",
    score: 86,
    status: "active",
    yr1Savings: "$3.4M",
    deflectionRate: "58%",
    paybackMonths: "8mo",
    irr: "142%",
    npv: "$9.1M",
  },
  {
    title: "Autonomous Threat Defense (Darktrace Antigena)",
    description: "Federation-wide rollout from AAA Washington baseline",
    quadrant: "Invest",
    urgency: "risk",
    urgencyLabel: "Double-Sided Risk",
    team: "Technology & Data Insights",
    score: 88,
    status: "active",
    yr1Savings: "$1.8M",
    deflectionRate: "—",
    paybackMonths: "9mo",
    irr: "118%",
    npv: "$5.4M",
  },
  {
    title: "Member Identity Protection (Norton 360)",
    description: "Premier-tier free year — adoption tracked across federation",
    quadrant: "Harvest",
    urgency: "ceil",
    urgencyLabel: "Ops Ceiling",
    team: "Brand & Marketing",
    score: 76,
    status: "active",
    yr1Savings: "$680K",
    deflectionRate: "—",
    paybackMonths: "6mo",
    irr: "94%",
    npv: "$2.0M",
  },
  {
    title: "ADAS Recalibration Workflow Agent",
    description: "AAA Auto Glass + AAR network — guided static/dynamic calibration",
    quadrant: "Moonshot",
    urgency: "moon",
    urgencyLabel: "Moonshot",
    team: "Automotive Services",
    score: 71,
    status: "draft",
    yr1Savings: "$1.2M",
    deflectionRate: "—",
    paybackMonths: "14mo",
    irr: "78%",
    npv: "$3.6M",
  },
  {
    title: "Trip Canvas 360 Virtual Concierge",
    description: "Travel & Leisure — VR previews + member booking conversion",
    quadrant: "Hold",
    urgency: "talent",
    urgencyLabel: "Talent Hemorrhage",
    team: "Travel & Leisure Services",
    score: 64,
    status: "draft",
    yr1Savings: "$420K",
    deflectionRate: "—",
    paybackMonths: "16mo",
    irr: "52%",
    npv: "$980K",
  },
];

const ACTIONS = [
  { title: "Send ERS triage investment case to ACE COO", priority: "high", link: "/plan/invest" },
  { title: "Complete PCI-DSS scope review for roadside use case", priority: "high", link: "/design/govern" },
  { title: "Review 4 federation stakeholder votes (ACG, AAA WA, CSAA)", priority: "med", link: "/plan/invest" },
  { title: "Add hazard-broadcast guardrails (two-source confirmation)", priority: "med", link: "/design/govern" },
  { title: "Register Field Service Scheduling agent in federation registry", priority: "low", link: "/registry" },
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
      companyName: "AAA Texas (Auto Club Enterprises)",
      companyIndustry: "Automotive Services & Insurance",
      sizeLabel: "1,000–5,000",
      regions: ["TX", "OK", "NM", "CA"],
      functions: ["Automotive Services", "Insurance", "Technology", "Travel", "Brand"],
      onboardingCompleted: true,
    },
    create: {
      userId: USER_ID,
      companyName: "Acme Corporation",
      companyIndustry: "Financial Services",
      size: "2400",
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
