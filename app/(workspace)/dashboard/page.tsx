import Link from "next/link";
import { ResumeCard } from "./ResumeCard";
import { DashboardGreeting, DashboardUseCases, OnboardingBanner } from "./DashboardClient";
import { AnimatedNumber } from "./AnimatedNumber";

export default function DashboardPage() {
  return (
    <div className="ws-page">
      <header className="ws-page-header">
        <div className="ws-eyebrow">Workspace · Q2 2026</div>
        <DashboardGreeting />
      </header>

      <OnboardingBanner />

      <section className="ws-stack-5" style={{ marginBottom: "var(--space-7)" }}>
        <div className="ws-section-label">
          <span>AAA Texas · Operating snapshot</span>
        </div>

        <div className="ws-grid-2">
          <CompanyCard />
          <KpiStrip />
        </div>
      </section>

      <section className="ws-stack-5" style={{ marginBottom: "var(--space-7)" }}>
        <div className="ws-section-label">
          <span>Pick up where you left off</span>
        </div>
        <ResumeCard />
      </section>

      <DashboardUseCases />

      <section style={{ marginTop: "var(--space-7)" }}>
        <div className="ws-section-label">
          <span>Start something new</span>
        </div>
        <div className="ws-grid-auto">
          <StartCard
            href="/plan/discover"
            eyebrow="Plan · Discover"
            title="Discover a new use case"
            body="Describe an operational pain. The Discover Agent extracts signals (Cost-per-Call, deflection, NPS) and proposes a quadrant placement."
            cta="Start"
          />
          <StartCard
            href="/plan/invest"
            eyebrow="Plan · Invest"
            title="Review the AAA portfolio"
            body="Every use case across the federation — ERS triage, field service, claims VCA, threat defense, Norton 360 — filtered by status, score, and team."
            cta="Open repository"
          />
          <StartCard
            href="/registry"
            eyebrow="Registry"
            title="Browse the AI Registry"
            body="Capacity, DXC, Amazon Lex, Agentforce, Darktrace, NetSuite, Norton 360 — every agent, tool, and model registered across AAA."
            cta="Open registry"
          />
        </div>
      </section>
    </div>
  );
}

function CompanyCard() {
  return (
    <div className="ws-card ws-card-pad-lg">
      <div className="ws-row" style={{ alignItems: "flex-start", gap: "var(--space-4)" }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "var(--r-md)",
            background: "linear-gradient(135deg, var(--blue), var(--cyan))",
            color: "var(--white)",
            display: "grid",
            placeItems: "center",
            fontFamily: "var(--mono)",
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: "0.04em",
            flexShrink: 0,
          }}
        >
          AAA
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="ws-card-caption">Active organization</div>
          <div className="ws-card-title" style={{ fontSize: 22, marginTop: 2 }}>
            AAA Texas (Auto Club Enterprises)
          </div>
          <div
            style={{
              marginTop: 2,
              color: "var(--t2)",
              fontSize: 13,
              lineHeight: 1.55,
            }}
          >
            Federation affiliate · Round Rock branch · TX / OK / NM / CA territory
          </div>
        </div>
        <span className="ws-badge" data-tone="green">
          Onboarded
        </span>
      </div>

      <hr className="ws-divider" style={{ margin: "var(--space-5) 0" }} />

      <div className="ws-stack-3">
        <FactRow label="Membership base" value="60M+ federation · 2.4M AAA Texas" />
        <FactRow label="Branch HQ" value="201 University Oaks #750, Round Rock TX 78665" />
        <FactRow label="Insurance entity" value="CSAA Insurance Group · NetSuite ERP" />
        <FactRow label="AI partners" value="Capacity · DXC · Amazon Lex · Salesforce · Darktrace · Norton" />
        <FactRow label="Federation board" value="AAA Inc · Heathrow, FL" />
        <FactRow label="Reporting cadence" value="IRS Form 990 · Annual" />
      </div>
    </div>
  );
}

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "140px 1fr",
        gap: "var(--space-3)",
        fontSize: 13,
        lineHeight: 1.5,
      }}
    >
      <span className="ws-metric-label">{label}</span>
      <span style={{ color: "var(--t1)" }}>{value}</span>
    </div>
  );
}

function KpiStrip() {
  return (
    <div className="ws-card ws-card-pad-lg">
      <div className="ws-row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
        <div>
          <div className="ws-card-caption">Operating KPIs</div>
          <div className="ws-card-title" style={{ fontSize: 22, marginTop: 2 }}>
            Quarter-to-date
          </div>
        </div>
        <span className="ws-badge" data-tone="blue" style={{ fontFamily: "var(--mono)" }}>
          Live
        </span>
      </div>

      <hr className="ws-divider" style={{ margin: "var(--space-5) 0" }} />

      <div className="ws-grid-2" style={{ rowGap: "var(--space-5)" }}>
        <Kpi label="Paid Personal Holdings" value="2,418,902" sub="+38,140 QoQ · +1.6%" tone="green" />
        <Kpi label="Net Promoter Score" value="74" sub="Post-ERS · target ≥72" tone="green" />
        <Kpi label="Cost-per-Call" value="$41" sub="Manual baseline $83 · 51% reduction" tone="blue" />
        <Kpi label="ERS calls (annualized)" value="2.4M" sub="66% deflected via Capacity" tone="blue" />
        <Kpi label="Adjusted EBITDA" value="$284M" sub="+11% YoY · ACE consolidated" tone="green" />
        <Kpi label="Active AI use cases" value="7" sub="3 deployed · 2 pilot · 2 draft" tone="blue" />
      </div>
    </div>
  );
}

function Kpi({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "green" | "blue" | "amber" | "red";
}) {
  return (
    <div className="ws-metric">
      <span className="ws-metric-label">{label}</span>
      <AnimatedNumber
        value={value}
        className="ws-metric-value"
        style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.025em" }}
      />
      <span className="ws-metric-sub" data-tone={tone}>
        {sub}
      </span>
    </div>
  );
}

function StartCard({
  href,
  eyebrow,
  title,
  body,
  cta,
}: {
  href: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
}) {
  return (
    <Link href={href} className="ws-card ws-card-pad">
      <div className="ws-card-caption">{eyebrow}</div>
      <div className="ws-card-title" style={{ marginBottom: "var(--space-2)" }}>
        {title}
      </div>
      <div style={{ color: "var(--t2)", fontSize: 13, lineHeight: 1.55 }}>{body}</div>
      <div
        style={{
          marginTop: "var(--space-4)",
          color: "var(--blue)",
          fontSize: 12,
          fontWeight: 600,
          fontFamily: "var(--mono)",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}
      >
        {cta} →
      </div>
    </Link>
  );
}
