"use client";

import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "../_components/AgentPanel";
import { Icon, type IconName } from "../_components/Icon";
import { BrandLogo } from "../_components/BrandLogo";
import { CitationsPill } from "../_components/Citations";
import { RegistryDrawer, type DrawerSelection } from "../_components/RegistryDrawer";
import { REGISTRY_AGENTS, REGISTRY_TOOLS, REGISTRY_MODELS } from "@/lib/registry-data";
import { AAA_CATALOG, getUseCase } from "@/lib/aaa-catalog";
import { useMode } from "@/lib/hooks/useMode";

type Tab = "use-cases" | "agents" | "tools" | "models";

type UseCaseRow = {
  id: string;
  title: string;
  team: string;
  quadrant: string;
  score: number;
  status: string;
};

const TAB_META: Record<Tab, { label: string; icon: IconName }> = {
  "use-cases": { label: "Use cases", icon: "grid" },
  agents: { label: "Agents", icon: "spark" },
  tools: { label: "Tools", icon: "wrench" },
  models: { label: "Models", icon: "cube" },
};

const STATUS_TONE: Record<string, string> = {
  Active: "green",
  active: "green",
  Beta: "amber",
  Draft: "muted",
  draft: "muted",
  Validated: "green",
  "Pending review": "amber",
  review: "amber",
  pilot: "blue",
  deployed: "green",
  hold: "muted",
};

const QUADRANT_META: Record<string, { tone: string; icon: IconName }> = {
  Invest: { tone: "blue", icon: "diamond" },
  Moonshot: { tone: "gold", icon: "rocket" },
  Harvest: { tone: "green", icon: "check" },
  Hold: { tone: "amber", icon: "pause" },
};

const AGENT_TYPE_META: Record<string, { tone: string; icon: IconName }> = {
  NLU: { tone: "blue", icon: "chat" },
  RAG: { tone: "purple", icon: "search" },
  ML: { tone: "amber", icon: "chart" },
  "ML ensemble": { tone: "amber", icon: "chart" },
  Vision: { tone: "blue", icon: "eye" },
  Generative: { tone: "purple", icon: "spark" },
  Orchestration: { tone: "blue", icon: "flow" },
  Safety: { tone: "red", icon: "shield" },
};

const TOOL_TYPE_META: Record<string, { tone: string; icon: IconName }> = {
  Connector: { tone: "blue", icon: "plug" },
  Data: { tone: "purple", icon: "database" },
  Security: { tone: "red", icon: "lock" },
  Comms: { tone: "green", icon: "send" },
  Workflow: { tone: "amber", icon: "flow" },
};

const MODEL_TYPE_META: Record<string, { tone: string; icon: IconName }> = {
  LLM: { tone: "blue", icon: "letter" },
  NLU: { tone: "blue", icon: "chat" },
  Vision: { tone: "purple", icon: "eye" },
  Embedding: { tone: "green", icon: "dots" },
  ML: { tone: "amber", icon: "chart" },
  "ML ensemble": { tone: "amber", icon: "chart" },
};

export default function RegistryPage() {
  const [tab, setTab] = useState<Tab>("use-cases");
  const [apiUseCases, setApiUseCases] = useState<UseCaseRow[]>([]);
  const [selection, setSelection] = useState<DrawerSelection>(null);
  const mode = useMode();

  useEffect(() => {
    fetch("/api/use-cases")
      .then((r) => (r.ok ? r.json() : { useCases: [] }))
      .then((d: { useCases?: UseCaseRow[] }) => setApiUseCases(d.useCases ?? []))
      .catch(() => setApiUseCases([]));
  }, []);

  const useCases = useMemo(() => {
    if (mode === "real") return apiUseCases;
    const seen = new Set(apiUseCases.map((u) => u.id));
    const catalogRows: UseCaseRow[] = AAA_CATALOG.filter((u) => !seen.has(u.id)).map((u) => ({
      id: u.id,
      title: u.title,
      team: u.team,
      quadrant: u.quadrant,
      score: u.score,
      status: u.status,
    }));
    return [...apiUseCases, ...catalogRows];
  }, [apiUseCases, mode]);

  return (
    <div className="ws-page">
      <PageHeader
        eyebrow="Registry"
        title="AI Registry — the enterprise source of truth"
        lede="Every use case, agent, tool, and model the organisation has built, is building, or is planning. Click any row to inspect the system prompt, capabilities, guardrails, and cross-references."
      />

      <nav className="ws-tabs" role="tablist">
        {(Object.keys(TAB_META) as Tab[]).map((t) => {
          const meta = TAB_META[t];
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`ws-tab${tab === t ? " is-active" : ""}`}
            >
              <Icon name={meta.icon} size={14} style={{ marginRight: 8, verticalAlign: "-2px" }} />
              {meta.label}
            </button>
          );
        })}
      </nav>

      {tab === "use-cases" && (
        <Table
          headers={["", "Title", "Team", "Quadrant", "Score", "Status", "Sources"]}
          rows={useCases.map((u) => {
            const q = QUADRANT_META[u.quadrant] ?? QUADRANT_META.Invest;
            const sources = getUseCase(u.id)?.sources ?? [];
            return {
              onClick: () => setSelection({ kind: "use-case", id: u.id }),
              cells: [
                <IconTile key="i" name={q.icon} tone={q.tone} />,
                u.title,
                u.team,
                <Badge key="q" tone={q.tone}>{u.quadrant}</Badge>,
                <span key="s" className="ws-num" style={{ fontFamily: "var(--mono)", fontWeight: 600 }}>{u.score}</span>,
                <Badge key="st" tone={STATUS_TONE[u.status] ?? "muted"}>{u.status}</Badge>,
                <CitationsPill key="c" sources={sources} />,
              ],
            };
          })}
          emptyText="No use cases registered yet."
        />
      )}
      {tab === "agents" && (
        <Table
          headers={["", "Name", "Type", "Status", "Governance", "Used in"]}
          rows={REGISTRY_AGENTS.map((a) => {
            const m = AGENT_TYPE_META[a.type] ?? { tone: "muted", icon: "spark" as IconName };
            return {
              onClick: () => setSelection({ kind: "agent", id: a.id }),
              cells: [
                <IconTile key="i" name={m.icon} tone={m.tone} />,
                a.name,
                <Badge key="t" tone={m.tone}>{a.type}</Badge>,
                <Badge key="s" tone={STATUS_TONE[a.status] ?? "muted"}>{a.status}</Badge>,
                <Badge key="g" tone={STATUS_TONE[a.governance] ?? "muted"}>{a.governance}</Badge>,
                <span key="u" className="ws-num" style={{ fontFamily: "var(--mono)" }}>
                  {a.usedInUseCaseIds.length}{" "}
                  {a.usedInUseCaseIds.length === 1 ? "case" : "cases"}
                </span>,
              ],
            };
          })}
        />
      )}
      {tab === "tools" && (
        <Table
          headers={["", "Name", "Type", "Status", "Used by"]}
          rows={REGISTRY_TOOLS.map((t) => {
            const m = TOOL_TYPE_META[t.type] ?? { tone: "muted", icon: "plug" as IconName };
            return {
              onClick: () => setSelection({ kind: "tool", id: t.id }),
              cells: [
                <IconTile key="i" name={m.icon} tone={m.tone} />,
                t.name,
                <Badge key="ty" tone={m.tone}>{t.type}</Badge>,
                <Badge key="s" tone={STATUS_TONE[t.status] ?? "muted"}>{t.status}</Badge>,
                <span key="u" className="ws-num" style={{ fontFamily: "var(--mono)" }}>
                  {t.usedByAgentIds.length}{" "}
                  {t.usedByAgentIds.length === 1 ? "agent" : "agents"}
                </span>,
              ],
            };
          })}
        />
      )}
      {tab === "models" && (
        <Table
          headers={["", "Name", "Provider", "Type", "Speed", "Cost", "Residency"]}
          rows={REGISTRY_MODELS.map((m) => {
            const meta = MODEL_TYPE_META[m.type] ?? { tone: "muted", icon: "cube" as IconName };
            return {
              onClick: () => setSelection({ kind: "model", id: m.id }),
              cells: [
                <IconTile key="i" name={meta.icon} tone={meta.tone} />,
                m.name,
                <span key="p" className="ws-brand-tile-row">
                  <BrandLogo provider={m.provider} size={22} />
                  <span className="ws-brand-tile-row-text">{m.provider}</span>
                </span>,
                <Badge key="t" tone={meta.tone}>{m.type}</Badge>,
                m.speed,
                <span key="c" style={{ fontFamily: "var(--mono)", color: "var(--t1)" }}>{m.cost}</span>,
                <span key="r" style={{ fontFamily: "var(--mono)", color: "var(--t2)" }}>{m.residency}</span>,
              ],
            };
          })}
        />
      )}

      <RegistryDrawer selection={selection} onClose={() => setSelection(null)} />
    </div>
  );
}

function IconTile({ name, tone }: { name: IconName; tone: string }) {
  return (
    <span className="ws-icon-tile" data-tone={tone}>
      <Icon name={name} size={16} />
    </span>
  );
}

function Badge({ tone, children }: { tone: string; children: React.ReactNode }) {
  return (
    <span className="ws-badge" data-tone={tone}>
      {children}
    </span>
  );
}

type Row = {
  onClick?: () => void;
  cells: React.ReactNode[];
};

function Table({
  headers,
  rows,
  emptyText,
}: {
  headers: string[];
  rows: Row[];
  emptyText?: string;
}) {
  if (rows.length === 0) {
    return <div className="ws-card ws-empty">{emptyText ?? "No entries."}</div>;
  }
  return (
    <div className="ws-card" style={{ overflow: "hidden" }}>
      <table className="ws-table">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={`${h}-${i}`} style={i === 0 ? { width: 48 } : undefined}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={i}
              className={r.onClick ? "is-clickable" : undefined}
              onClick={r.onClick}
              tabIndex={r.onClick ? 0 : undefined}
              onKeyDown={(e) => {
                if (r.onClick && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  r.onClick();
                }
              }}
            >
              {r.cells.map((cell, j) => (
                <td key={j} style={j === 0 ? { paddingRight: 0 } : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
