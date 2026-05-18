import Link from "next/link";
import { cookies, headers } from "next/headers";
import { currentUser } from "@clerk/nextjs/server";
import { decodeWorkspaceCookie, isDesignUnlocked, isExecuteUnlocked, WORKSPACE_COOKIE_NAME } from "@/lib/workspace-state";
import { LockGate } from "./LockGate";
import { Logo } from "./Logo";
import { DepartmentSelect } from "./DepartmentSelect";
import { UserMenu } from "./UserMenu";

type NavItem = {
  href: string;
  label: string;
  icon: string;
};

const NAV_PLAN: NavItem[] = [
  { href: "/plan/discover", label: "Discover", icon: "✦" },
  { href: "/plan/research", label: "Research", icon: "◇" },
  { href: "/plan/invest", label: "Invest", icon: "◈" },
];

const NAV_REGISTRY: NavItem[] = [
  { href: "/registry", label: "AI Registry", icon: "◉" },
];

const NAV_DESIGN: NavItem[] = [
  { href: "/design/govern", label: "Govern", icon: "◆" },
  { href: "/design/build", label: "Build", icon: "▣" },
  { href: "/design/context", label: "Context", icon: "▤" },
  { href: "/design/adopt", label: "Adopt", icon: "◐" },
];

const NAV_EXECUTE: NavItem[] = [
  { href: "/execute/prototype", label: "Prototype", icon: "▶" },
  { href: "/execute/solution", label: "Solution", icon: "▲" },
];

async function getCurrentPath(): Promise<string> {
  const h = await headers();
  return h.get("x-pathname") ?? "/dashboard";
}

const FALLBACK_USER = {
  name: "Navin Peiris",
  role: "VP Technology & Data Insights",
  initials: "NP",
};

function initialsFrom(name: string): string {
  return (
    name
      .split(/\s+/)
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?"
  );
}

async function resolveUserInfo() {
  try {
    const user = await currentUser();
    if (!user) return FALLBACK_USER;
    const first = user.firstName?.trim() ?? "";
    const last = user.lastName?.trim() ?? "";
    const composedName = [first, last].filter(Boolean).join(" ");
    const fallbackName =
      user.primaryEmailAddress?.emailAddress?.split("@")[0] ?? FALLBACK_USER.name;
    const name = composedName || fallbackName;
    // Pull a role hint out of Clerk's public/unsafe metadata if the org admin
    // set one; otherwise default to the AAA Texas persona role for the demo.
    const meta = (user.publicMetadata ?? {}) as Record<string, unknown>;
    const role =
      (typeof meta.role === "string" && meta.role) ||
      (typeof meta.title === "string" && meta.title) ||
      FALLBACK_USER.role;
    return {
      name,
      role,
      initials: initialsFrom(name),
    };
  } catch {
    return FALLBACK_USER;
  }
}

function NavItemLink({ item, currentPath, disabled }: { item: NavItem; currentPath: string; disabled?: boolean }) {
  const isActive = currentPath === item.href || currentPath.startsWith(item.href + "/");
  const cls = ["ws-nav-item", isActive && "is-active", disabled && "is-disabled"].filter(Boolean).join(" ");

  if (disabled) {
    return (
      <span className={cls} aria-disabled="true">
        <span className="ws-nav-icon">{item.icon}</span>
        {item.label}
      </span>
    );
  }
  return (
    <Link href={item.href} className={cls}>
      <span className="ws-nav-icon">{item.icon}</span>
      {item.label}
    </Link>
  );
}

export async function Sidebar() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(WORKSPACE_COOKIE_NAME)?.value;
  const { activeId, completions } = decodeWorkspaceCookie(raw);

  const designOpen = isDesignUnlocked(completions, activeId);
  const executeOpen = isExecuteUnlocked(completions, activeId);
  const currentPath = await getCurrentPath();
  const userInfo = await resolveUserInfo();

  return (
    <aside className="ws-sidebar">
      <div className="ws-sidebar-brand">
        <div className="ws-brand-mark">
          <Logo size={26} />
        </div>
        <div className="ws-brand-meta">
          <div className="ws-brand-name">adapteam.ai</div>
          <DepartmentSelect />
        </div>
      </div>

      <nav className="ws-sidebar-nav">
        <Link href="/dashboard" className={`ws-nav-item${currentPath === "/dashboard" ? " is-active" : ""}`}>
          <span className="ws-nav-icon">⌂</span>
          Dashboard
        </Link>

        <div className="ws-nav-group">
          <div className="ws-nav-group-header">
            <span className="ws-nav-group-label">Plan</span>
          </div>
          {NAV_PLAN.map((item) => (
            <NavItemLink key={item.href} item={item} currentPath={currentPath} />
          ))}
        </div>

        <div className="ws-nav-group">
          <div className="ws-nav-group-header">
            <span className="ws-nav-group-label">Registry</span>
          </div>
          {NAV_REGISTRY.map((item) => (
            <NavItemLink key={item.href} item={item} currentPath={currentPath} />
          ))}
        </div>

        <LockGate phase="design" initialUnlocked={designOpen}>
          <div className="ws-nav-group" data-locked={designOpen ? "false" : "true"}>
            <div className="ws-nav-group-header">
              <span className="ws-nav-group-label">Design</span>
              {!designOpen && <span className="ws-nav-group-lock">Locked</span>}
            </div>
            {NAV_DESIGN.map((item) => (
              <NavItemLink key={item.href} item={item} currentPath={currentPath} disabled={!designOpen} />
            ))}
          </div>
        </LockGate>

        <LockGate phase="execute" initialUnlocked={executeOpen}>
          <div className="ws-nav-group" data-locked={executeOpen ? "false" : "true"}>
            <div className="ws-nav-group-header">
              <span className="ws-nav-group-label">Execute</span>
              {!executeOpen && <span className="ws-nav-group-lock">Locked</span>}
            </div>
            {NAV_EXECUTE.map((item) => (
              <NavItemLink key={item.href} item={item} currentPath={currentPath} disabled={!executeOpen} />
            ))}
          </div>
        </LockGate>
      </nav>

      <div className="ws-sidebar-foot">
        <UserMenu
          name={userInfo.name}
          role={userInfo.role}
          initials={userInfo.initials}
        />
      </div>
    </aside>
  );
}
