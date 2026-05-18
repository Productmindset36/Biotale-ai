"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  REGISTRY_AGENTS,
  REGISTRY_TOOLS,
  REGISTRY_MODELS,
  getAgent,
  getTool,
  getModel,
  type RegistryAgent,
  type RegistryTool,
  type RegistryModel,
} from "@/lib/registry-data";
import { AAA_CATALOG, getUseCase, type AAASummary } from "@/lib/aaa-catalog";
import { Citations } from "./Citations";
import { Icon, type IconName } from "./Icon";
import { BrandLogo } from "./BrandLogo";

export type DrawerSelection =
  | { kind: "use-case"; id: string }
  | { kind: "agent"; id: string }
  | { kind: "tool"; id: string }
  | { kind: "model"; id: string }
  | null;

export function RegistryDrawer({
  selection,
  onClose,
}: {
  selection: DrawerSelection;
  onClose: () => void;
}) {
  // Lock body scroll + Esc key while drawer is open.
  useEffect(() => {
    if (!selection) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [selection, onClose]);

  if (!selection) return null;

  return (
    <div className="ws-drawer-root" role="dialog" aria-modal="true">
      <div className="ws-drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside className="ws-drawer">
        <button
          type="button"
          className="ws-drawer-close"
          aria-label="Close panel"
          onClick={onClose}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 3l10 10M13 3L3 13"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
        {selection.kind === "use-case" && <UseCaseDetail id={selection.id} />}
        {selection.kind === "agent" && <AgentDetail id={selection.id} />}
        {selection.kind === "tool" && <ToolDetail id={selection.id} />}
        {selection.kind === "model" && <ModelDetail id={selection.id} />}
      </aside>
    </div>
  );
}

/* ─── Use case detail ────────────────────────────────────────── */

function UseCaseDetail({ id }: { id: string }) {
  const uc = getUseCase(id);
  if (!uc) return <EmptyState label={`Use case ${id} not in catalog`} />;
  const phases: { label: string; href: string }[] = [
    { label: "Discover", href: "/plan/discover" },
    { label: "Research", href: "/plan/research" },
    { label: "Invest", href: "/plan/invest" },
    { label: "Govern", href: "/design/govern" },
    { label: "Build", href: "/design/build" },
    { label: "Context", href: "/design/context" },
    { label: "Adopt", href: "/design/adopt" },
    { label: "Prototype", href: "/execute/prototype" },
    { label: "Solution", href: "/execute/solution" },
  ];

  return (
    <>
      <DrawerHeader
        eyebrow="Use case"
        title={uc.title}
        subtitle={`${uc.team} · ${uc.quadrant}`}
        badges={[
          { label: uc.urgencyLabel, tone: tonefor(uc.quadrant) },
          { label: uc.status, tone: statusTone(uc.status) },
        ]}
      />
      <DrawerBody>
        <Section title="Problem">
          <p className="ws-drawer-prose">{uc.defaultProblem}</p>
        </Section>

        <Section title="Financial summary">
          <div className="ws-drawer-grid">
            <StatTile label="Yr 1 savings" value={uc.yr1Savings} tone="green" />
            <StatTile label="Payback" value={uc.paybackMonths} />
            <StatTile label="IRR" value={uc.irr} />
            <StatTile label="NPV" value={uc.npv} tone="green" />
            <StatTile label="Deflection" value={uc.deflectionRate} />
            <StatTile label="Score" value={String(uc.score)} tone="blue" />
          </div>
        </Section>

        <Section title="Sources">
          <Citations sources={uc.sources} title="" compact />
        </Section>

        <Section title="Open in phase">
          <div className="ws-drawer-chips">
            {phases.map((p) => (
              <Link key={p.href} href={p.href} className="ws-drawer-chip">
                {p.label} →
              </Link>
            ))}
          </div>
        </Section>
      </DrawerBody>
    </>
  );
}

/* ─── Agent detail ───────────────────────────────────────────── */

const AGENT_TYPE_ICON: Record<RegistryAgent["type"], IconName> = {
  NLU: "chat",
  RAG: "search",
  ML: "chart",
  Vision: "eye",
  Generative: "spark",
  Orchestration: "flow",
  Safety: "shield",
};

function AgentDetail({ id }: { id: string }) {
  const a = getAgent(id);
  if (!a) return <EmptyState label={`Agent ${id} not found`} />;
  const model = getModel(a.modelId);
  const useCases = a.usedInUseCaseIds.map(getUseCase).filter((u): u is AAASummary => !!u);

  return (
    <>
      <DrawerHeader
        eyebrow="Agent"
        title={a.name}
        subtitle={a.owner}
        icon={AGENT_TYPE_ICON[a.type]}
        badges={[
          { label: a.type, tone: "blue" },
          { label: a.status, tone: statusTone(a.status) },
          { label: a.governance, tone: statusTone(a.governance) },
        ]}
      />
      <DrawerBody>
        <Section title="Description">
          <p className="ws-drawer-prose">{a.description}</p>
        </Section>

        <Section title="System prompt">
          <pre className="ws-drawer-prompt">{a.systemPrompt}</pre>
        </Section>

        <Section title="Capabilities">
          <div className="ws-drawer-chips">
            {a.capabilities.map((c) => (
              <span key={c} className="ws-chip" data-tone="muted">
                {c}
              </span>
            ))}
          </div>
        </Section>

        <Section title="Guardrails">
          <ul className="ws-drawer-list">
            {a.guardrails.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </Section>

        {model && (
          <Section title="Model">
            <KeyVal label="Name" value={model.name} />
            <KeyVal label="Provider" value={model.provider} />
            <KeyVal label="Speed" value={model.speed} />
            <KeyVal label="Cost tier" value={model.cost} />
          </Section>
        )}

        <Section title="Performance">
          {a.performance.accuracy && <KeyVal label="Accuracy" value={a.performance.accuracy} />}
          {a.performance.latency && <KeyVal label="Latency" value={a.performance.latency} />}
          {a.performance.throughput && <KeyVal label="Throughput" value={a.performance.throughput} />}
        </Section>

        {useCases.length > 0 && (
          <Section title={`Used in · ${useCases.length}`}>
            <div className="ws-drawer-chips">
              {useCases.map((u) => (
                <Link
                  key={u.id}
                  href="/plan/invest"
                  className="ws-drawer-chip"
                  title={`Open ${u.title}`}
                >
                  {u.title}
                </Link>
              ))}
            </div>
          </Section>
        )}
      </DrawerBody>
    </>
  );
}

/* ─── Tool detail ────────────────────────────────────────────── */

const TOOL_TYPE_ICON: Record<RegistryTool["type"], IconName> = {
  Connector: "plug",
  Data: "database",
  Security: "lock",
  Comms: "send",
  Workflow: "flow",
};

function ToolDetail({ id }: { id: string }) {
  const t = getTool(id);
  if (!t) return <EmptyState label={`Tool ${id} not found`} />;
  const agents = t.usedByAgentIds.map(getAgent).filter((a): a is RegistryAgent => !!a);

  return (
    <>
      <DrawerHeader
        eyebrow="Tool"
        title={t.name}
        subtitle={t.owner}
        icon={TOOL_TYPE_ICON[t.type]}
        badges={[
          { label: t.type, tone: "blue" },
          { label: t.status, tone: statusTone(t.status) },
        ]}
      />
      <DrawerBody>
        <Section title="Description">
          <p className="ws-drawer-prose">{t.description}</p>
        </Section>

        <Section title="Capabilities">
          <div className="ws-drawer-chips">
            {t.capabilities.map((c) => (
              <span key={c} className="ws-chip" data-tone="muted">
                {c}
              </span>
            ))}
          </div>
        </Section>

        <Section title="Integration">
          <p className="ws-drawer-prose">{t.integration}</p>
        </Section>

        {agents.length > 0 && (
          <Section title={`Used by · ${agents.length} ${agents.length === 1 ? "agent" : "agents"}`}>
            <div className="ws-drawer-chips">
              {agents.map((a) => (
                <span key={a.id} className="ws-chip" data-tone="blue">
                  {a.name}
                </span>
              ))}
            </div>
          </Section>
        )}
      </DrawerBody>
    </>
  );
}

/* ─── Model detail ───────────────────────────────────────────── */

function ModelDetail({ id }: { id: string }) {
  const m = getModel(id);
  if (!m) return <EmptyState label={`Model ${id} not found`} />;
  const agents = m.usedByAgentIds.map(getAgent).filter((a): a is RegistryAgent => !!a);

  return (
    <>
      <ModelDrawerHeader
        provider={m.provider}
        name={m.name}
        badges={[
          { label: m.type, tone: "blue" },
          { label: m.governance, tone: statusTone(m.governance) },
        ]}
      />
      <DrawerBody>
        <Section title="Description">
          <p className="ws-drawer-prose">{m.description}</p>
        </Section>

        <Section title="Specs">
          <KeyVal label="Speed" value={m.speed} />
          <KeyVal label="Cost tier" value={m.cost} />
          {m.contextWindow && <KeyVal label="Context window" value={m.contextWindow} />}
          <KeyVal label="Data residency" value={m.residency} />
          <KeyVal label="Governance" value={m.governance} />
        </Section>

        <Section title="Recommended for">
          <ul className="ws-drawer-list">
            {m.recommendedFor.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Section>

        <Section title="Benchmarks">
          <div className="ws-drawer-grid">
            {m.benchmarks.map((b) => (
              <StatTile key={b.metric} label={b.metric} value={b.value} />
            ))}
          </div>
        </Section>

        {agents.length > 0 && (
          <Section title={`Used by · ${agents.length} ${agents.length === 1 ? "agent" : "agents"}`}>
            <div className="ws-drawer-chips">
              {agents.map((a) => (
                <span key={a.id} className="ws-chip" data-tone="blue">
                  {a.name}
                </span>
              ))}
            </div>
          </Section>
        )}
      </DrawerBody>
    </>
  );
}

/* ─── Model drawer header (uses BrandLogo instead of icon tile) ── */

function ModelDrawerHeader({
  provider,
  name,
  badges,
}: {
  provider: string;
  name: string;
  badges?: { label: string; tone: string }[];
}) {
  return (
    <header className="ws-drawer-head">
      <div className="ws-eyebrow" style={{ color: "var(--blue)" }}>
        Model
      </div>
      <div className="ws-drawer-title-row">
        <BrandLogo provider={provider} size={44} />
        <div style={{ minWidth: 0 }}>
          <h2 className="ws-drawer-title">{name}</h2>
          <div className="ws-drawer-subtitle" style={{ marginTop: 2 }}>
            {provider}
          </div>
        </div>
      </div>
      {badges && badges.length > 0 && (
        <div className="ws-row-wrap" style={{ marginTop: "var(--space-3)", gap: "var(--space-2)" }}>
          {badges.map((b, i) => (
            <span key={i} className="ws-badge" data-tone={b.tone}>
              {b.label}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}

/* ─── Helpers / primitives ──────────────────────────────────── */

function DrawerHeader({
  eyebrow,
  title,
  subtitle,
  icon,
  badges,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  icon?: IconName;
  badges?: { label: string; tone: string }[];
}) {
  return (
    <header className="ws-drawer-head">
      <div className="ws-eyebrow" style={{ color: "var(--blue)" }}>
        {eyebrow}
      </div>
      <div className="ws-drawer-title-row">
        {icon && (
          <span className="ws-icon-tile" data-tone="blue" style={{ flexShrink: 0 }}>
            <Icon name={icon} size={16} />
          </span>
        )}
        <h2 className="ws-drawer-title">{title}</h2>
      </div>
      {subtitle && <div className="ws-drawer-subtitle">{subtitle}</div>}
      {badges && badges.length > 0 && (
        <div className="ws-row-wrap" style={{ marginTop: "var(--space-3)", gap: "var(--space-2)" }}>
          {badges.map((b, i) => (
            <span key={i} className="ws-badge" data-tone={b.tone}>
              {b.label}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}

function DrawerBody({ children }: { children: React.ReactNode }) {
  return <div className="ws-drawer-body">{children}</div>;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="ws-drawer-section">
      <div className="ws-drawer-section-title">{title}</div>
      <div className="ws-drawer-section-body">{children}</div>
    </section>
  );
}

function KeyVal({ label, value }: { label: string; value: string }) {
  return (
    <div className="ws-drawer-kv">
      <span className="ws-metric-label">{label}</span>
      <span className="ws-drawer-kv-value">{value}</span>
    </div>
  );
}

function StatTile({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "green" | "blue" | "amber" | "red";
}) {
  return (
    <div className="ws-metric">
      <span className="ws-metric-label">{label}</span>
      <div
        className="ws-metric-value"
        data-tone={tone}
        style={{ fontSize: 20, fontWeight: 600 }}
      >
        {value}
      </div>
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return <div className="ws-drawer-body"><div className="ws-empty">{label}</div></div>;
}

function tonefor(quadrant: string): string {
  if (quadrant === "Invest") return "blue";
  if (quadrant === "Moonshot") return "gold";
  if (quadrant === "Harvest") return "green";
  return "amber";
}

function statusTone(status: string): string {
  if (status === "Active" || status === "active" || status === "Validated" || status === "deployed") return "green";
  if (status === "Beta" || status === "review" || status === "Pending review" || status === "pilot") return "amber";
  return "muted";
}

// Re-export the data lists for the page.
export { REGISTRY_AGENTS, REGISTRY_TOOLS, REGISTRY_MODELS };
