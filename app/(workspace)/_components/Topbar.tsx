"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { getUseCase } from "@/lib/aaa-catalog";

type Crumb = { label: string; href: string };

const SEGMENT_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  plan: "Plan",
  discover: "Discover",
  research: "Research",
  invest: "Invest",
  registry: "AI Registry",
  design: "Design",
  govern: "Govern",
  build: "Build",
  context: "Context",
  adopt: "Adopt",
  execute: "Execute",
  prototype: "Prototype",
  solution: "Solution",
};

// Parent segments aren't real routes. Send them to the first child page so the
// click still goes somewhere sensible.
const PARENT_DEFAULT_CHILD: Record<string, string> = {
  plan: "/plan/discover",
  design: "/design/govern",
  execute: "/execute/prototype",
};

function humanize(seg: string) {
  return SEGMENT_LABELS[seg] ?? seg.charAt(0).toUpperCase() + seg.slice(1);
}

function buildCrumbs(pathname: string): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: Crumb[] = [];

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const isParent = seg in PARENT_DEFAULT_CHILD && i < segments.length - 1;
    const href = isParent
      ? PARENT_DEFAULT_CHILD[seg]
      : "/" + segments.slice(0, i + 1).join("/");
    crumbs.push({ label: humanize(seg), href });
  }

  return crumbs;
}

function shortenTitle(title: string, max = 32): string {
  if (title.length <= max) return title;
  return title.slice(0, max - 1).trimEnd() + "…";
}

export function Topbar() {
  const pathname = usePathname();
  const crumbs = buildCrumbs(pathname);
  const lastIndex = crumbs.length - 1;
  const { activeId } = useWorkspaceState();
  const activeCase = getUseCase(activeId);
  const ucCrumbLabel = activeCase
    ? shortenTitle(activeCase.title)
    : activeId
      ? "Use case"
      : null;

  return (
    <header className="ws-topbar">
      <nav className="ws-breadcrumb" aria-label="Breadcrumb">
        <Link href="/dashboard" className="ws-breadcrumb-link ws-breadcrumb-root">
          workspace
        </Link>
        {ucCrumbLabel && (
          <span className="ws-row-2">
            <span className="ws-breadcrumb-sep">›</span>
            <span className="ws-breadcrumb-uc" title={activeCase?.title ?? "Active use case"}>
              {ucCrumbLabel}
            </span>
          </span>
        )}
        {crumbs.map((c, i) => (
          <span key={`${c.href}-${i}`} className="ws-row-2">
            <span className="ws-breadcrumb-sep">/</span>
            {i === lastIndex ? (
              <span className="ws-breadcrumb-current" aria-current="page">
                {c.label}
              </span>
            ) : (
              <Link href={c.href} className="ws-breadcrumb-link">
                {c.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      <div className="ws-topbar-spacer" />

      <input
        type="search"
        placeholder="Search use cases, agents, tools…"
        className="ws-topbar-search"
        aria-label="Search"
      />

      <button
        type="button"
        className="ws-topbar-btn"
        aria-label="Notifications"
        title="Notifications"
      >
        ◔
      </button>
    </header>
  );
}
