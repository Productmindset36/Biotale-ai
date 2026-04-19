/* Banking Process Mining use cases — sourced from
   "Transformative Operations in Global Banking: A Risk Assessment
   and Process Analytics Profile of Citibank" (April 2025).

   Seed these for banking/financial-services demo orgs.
   Usage:  node prisma/seed-banking.mjs
   Requires DEV_BYPASS_AUTH=true in .env.local (uses demo user).
*/
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const USER_ID = process.env.SEED_USER_ID || "user_demo_local";
const EMAIL = process.env.SEED_EMAIL || "demo@biotale.local";

const USE_CASES = [
  {
    title: "KYC onboarding automation (OneKYC model)",
    description:
      "Current average onboarding TAT is 103 days across multi-jurisdictional clients. Process mining reveals 40% of KYC requests are aged/backlogged due to Maker/Checker rework loops and document re-collection. Citibank's OneKYC reduced onboarding time by 55% and cut backlog by 40% via unified policy, single repository, and automated compliance checks.",
    quadrant: "Invest",
    urgency: "bleed",
    urgencyLabel: "Cost Bleed",
    team: "Finance",
    score: 97,
    status: "review",
    yr1Savings: "$2.8M",
    deflectionRate: "55%",
    paybackMonths: "6mo",
    irr: "142%",
    npv: "$8.4M",
    workflowSteps: {
      steps: [
        "📋 Application Intake",
        "🔍 Initial Screening",
        "📄 Document Collection",
        "🧑‍⚖️ Compliance Review (Maker)",
        "✅ QA Check (Checker)",
        "🏦 Account Activation",
      ],
      peers: "44 banks deployed KYC automation in Q1 2026",
      velocity: "▲55%",
      sources:
        "Citibank OneKYC case study · ARIS Process Mining · Fenergo KYC benchmarks",
    },
  },
  {
    title: "AML transaction monitoring & false positive reduction",
    description:
      "30,000+ cross-border transactions monthly generate 70%+ false positive rates in manual AML screening, with 3-day average review backlog per flagged case. AI-driven anomaly detection with process-mined risk scoring reduces false positives by 60% while maintaining 99.7% detection rate. Non-compliance risks significant fines in US/EU jurisdictions.",
    quadrant: "Invest",
    urgency: "risk",
    urgencyLabel: "Double-Sided Risk",
    team: "Finance",
    score: 95,
    status: "active",
    yr1Savings: "$3.2M",
    deflectionRate: "—",
    paybackMonths: "9mo",
    irr: "118%",
    npv: "$9.6M",
    workflowSteps: {
      steps: [
        "💸 Transaction Ingest",
        "🔍 Anomaly Detection",
        "🚨 Risk Scoring",
        "📊 Case Prioritization",
        "🧑‍⚖️ Analyst Review",
        "📝 SAR Filing",
      ],
      peers: "29 multinational banks deployed AI-AML in 2025",
      velocity: "▲38%",
      sources:
        "Deloitte Risk Advisory 2026 · Citibank $400M OCC fine case study · FATF guidelines",
    },
  },
  {
    title: "Shadow IT eradication via enterprise workflow centralization",
    description:
      "1,800+ enterprise applications with undocumented EUC scripts creating critical security blindspots. Citibank achieved 80% reduction in system vulnerabilities (180→38) by centralizing 1,000+ workflows into governed automation platform. Peak throughput: 750 executions/hr at 99.3% uptime.",
    quadrant: "Invest",
    urgency: "lag",
    urgencyLabel: "Falling Behind",
    team: "CX",
    score: 91,
    status: "active",
    yr1Savings: "$1.8M",
    deflectionRate: "80%",
    paybackMonths: "11mo",
    irr: "94%",
    npv: "$5.2M",
    workflowSteps: {
      steps: [
        "🔎 Process Discovery (APD)",
        "📋 EUC Inventory Audit",
        "⚙️ Workflow Migration",
        "🛡️ Security Validation",
        "🚀 Governed Deployment",
      ],
      peers: "68 enterprises migrated Shadow IT to governed platforms in 2025",
      velocity: "▲42%",
      sources: "KNIME/Citibank case study · Gartner Shadow IT 2025",
    },
  },
  {
    title: "Process mining-driven compliance monitoring",
    description:
      "Continuous process mining of Maker/Checker workflows reveals 19% improvement in process visibility and 7% increase in compliance adherence. Real-time conformance checking against the Process Core catches rework loops, SLA breaches, and deviation paths before regulatory audit exposure.",
    quadrant: "Invest",
    urgency: "ceil",
    urgencyLabel: "Ops Ceiling",
    team: "Finance",
    score: 89,
    status: "active",
    yr1Savings: "$950K",
    deflectionRate: "19%",
    paybackMonths: "7mo",
    irr: "108%",
    npv: "$2.8M",
    workflowSteps: {
      steps: [
        "📊 Event Log Extraction",
        "🔍 Process Reconstruction",
        "⚠️ Deviation Detection",
        "📈 KPI Dashboard",
        "🔔 Real-time Alerts",
      ],
      peers: "82 financial institutions adopted process mining for compliance in 2025",
      velocity: "▲65%",
      sources: "ARIS Process Intelligence · Software AG · Celonis benchmarks",
    },
  },
  {
    title: "Payment reconciliation error prevention (Revlon-class risk)",
    description:
      "$900M erroneous wire transfer (Citibank/Revlon 2020) caused by confusing auto-populated UI fields without anomaly detection. AI-powered reconciliation with Process Core guardrails adds multi-layer verification for large-value transactions, catching 99.9% of errors before execution.",
    quadrant: "Invest",
    urgency: "risk",
    urgencyLabel: "Double-Sided Risk",
    team: "Finance",
    score: 96,
    status: "review",
    yr1Savings: "$4.5M",
    deflectionRate: "—",
    paybackMonths: "5mo",
    irr: "156%",
    npv: "$13.5M",
    workflowSteps: {
      steps: [
        "💳 Payment Initiation",
        "🤖 Field Validation",
        "🔍 Amount Anomaly Check",
        "👁️ Human-in-Loop (>$1M)",
        "✅ Execution",
      ],
      peers: "12 G-SIBs implemented AI reconciliation post-Revlon incident",
      velocity: "▲emerging",
      sources:
        "OCC Enforcement Action 2020 · Citibank $400M fine analysis · SWIFT gpi data",
    },
  },
  {
    title: "Digital twin process simulation for stress testing",
    description:
      "Build discrete-event digital twins of critical banking processes using process mining event logs. Run what-if scenarios: 3× application volume, stricter identity checks, 40% staff reduction. Predict bottlenecks, cost impact, and SLA breaches before they occur in production.",
    quadrant: "Moonshot",
    urgency: "moon",
    urgencyLabel: "Moonshot",
    team: "Finance",
    score: 84,
    status: "draft",
    yr1Savings: "$1.2M",
    deflectionRate: "—",
    paybackMonths: "18mo",
    irr: "72%",
    npv: "$3.6M",
    workflowSteps: {
      steps: [
        "📊 Event Log Mining",
        "🏗️ Digital Twin Build",
        "🔧 Variable Configuration",
        "⚡ Simulation Run",
        "📈 Impact Analysis",
        "📋 Board Report",
      ],
      peers: "8 G-SIBs piloting process simulation for BCP in 2025",
      velocity: "▲emerging",
      sources:
        "ARIS Process Simulation · McKinsey Digital Twins in Banking 2025",
    },
  },
  {
    title: "Third-party risk management (TPRM) automation",
    description:
      "Manual vendor assessments take 45+ days and cover only 60% of third-party portfolio. AI-powered TPRM continuously monitors SLA adherence, cybersecurity posture, and sub-processor risk across 500+ vendors. Auto-evaluates against internal control frameworks with real-time alerting.",
    quadrant: "Harvest",
    urgency: "ceil",
    urgencyLabel: "Ops Ceiling",
    team: "CX",
    score: 86,
    status: "active",
    yr1Savings: "$680K",
    deflectionRate: "70%",
    paybackMonths: "8mo",
    irr: "112%",
    npv: "$2.0M",
    workflowSteps: {
      steps: [
        "📋 Vendor Intake",
        "🔍 Risk Assessment",
        "📊 SLA Monitoring",
        "🛡️ Cybersecurity Scan",
        "🔔 Exception Alerts",
      ],
      peers: "51 banks automated TPRM workflows in 2025",
      velocity: "▲33%",
      sources:
        "OCC TPRM guidance · ARIS GRC platform · Gartner TPRM MQ 2025",
    },
  },
  {
    title: "ESG & climate risk portfolio analysis",
    description:
      "Regulatory pressure from GFANZ (40% of private financial assets) and NGFS climate scenarios require banks to assess physical and transition climate risk on credit portfolios. AI-driven scenario modeling maps lending footprint against socioeconomic impact across high/middle/low-income populations.",
    quadrant: "Moonshot",
    urgency: "lag",
    urgencyLabel: "Falling Behind",
    team: "Finance",
    score: 79,
    status: "draft",
    yr1Savings: "$500K",
    deflectionRate: "—",
    paybackMonths: "24mo",
    irr: "58%",
    npv: "$1.5M",
    workflowSteps: {
      steps: [
        "📈 Portfolio Data Ingest",
        "🌍 NGFS Scenario Selection",
        "🧠 Climate Risk Modeling",
        "📊 Impact Analysis",
        "📋 Regulatory Disclosure",
      ],
      peers: "35 GFANZ-member banks building climate risk models",
      velocity: "▲28%",
      sources:
        "NGFS Climate Scenarios 2025 · GFANZ Progress Report · Paris Agreement Art. 2.1c",
    },
  },
];

async function main() {
  console.log(`[seed-banking] Target user: ${USER_ID}`);

  await prisma.user.upsert({
    where: { id: USER_ID },
    update: { email: EMAIL },
    create: {
      id: USER_ID,
      email: EMAIL,
      firstName: "Navin",
      lastName: "Peiris",
    },
  });

  const org = await prisma.organization.upsert({
    where: { userId: USER_ID },
    update: {
      companyName: "Acme Corporation",
      companyIndustry: "Financial Services — Global Banking",
      sizeLabel: "2,000+",
      regions: ["US", "EU", "APAC"],
      functions: ["Finance", "CX", "Risk", "Compliance"],
      onboardingCompleted: true,
    },
    create: {
      userId: USER_ID,
      companyName: "Acme Corporation",
      companyIndustry: "Financial Services — Global Banking",
      size: "5000",
      sizeLabel: "2,000+",
      regions: ["US", "EU", "APAC"],
      functions: ["Finance", "CX", "Risk", "Compliance"],
      onboardingCompleted: true,
    },
  });
  console.log(`[seed-banking] Organization: ${org.id}`);

  for (const uc of USE_CASES) {
    const existing = await prisma.useCase.findFirst({
      where: { orgId: org.id, title: uc.title },
    });
    if (existing) {
      console.log(`[seed-banking] Skipping (exists): ${uc.title}`);
      continue;
    }
    await prisma.useCase.create({ data: { orgId: org.id, ...uc } });
    console.log(`[seed-banking] Created: ${uc.title}`);
  }

  console.log(
    `[seed-banking] Done. ${USE_CASES.length} banking/process-mining use cases seeded.`,
  );
}

main()
  .catch((err) => {
    console.error("[seed-banking] Failed:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
