"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SubNavItem = {
  href: string;
  label: string;
  description: string;
};

const ITEMS: SubNavItem[] = [
  {
    href: "/design/adopt",
    label: "Overview",
    description: "Where you are",
  },
  {
    href: "/design/adopt/pitch",
    label: "Pitch",
    description: "Write the 1-pager",
  },
  {
    href: "/design/adopt/coalition",
    label: "Coalition",
    description: "Pick who to ask",
  },
  {
    href: "/design/adopt/inbox",
    label: "Inbox",
    description: "Decide on feedback",
  },
  {
    href: "/design/adopt/activity",
    label: "Activity",
    description: "What's happened",
  },
];

function isActive(currentPath: string, href: string): boolean {
  if (href === "/design/adopt") {
    return currentPath === "/design/adopt";
  }
  return currentPath === href || currentPath.startsWith(href + "/");
}

export function AdoptSubNav() {
  const pathname = usePathname() ?? "/design/adopt";

  return (
    <nav className="ws-adopt-subnav" aria-label="Adopt sub-navigation">
      {ITEMS.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`ws-adopt-subnav-pill${active ? " is-active" : ""}`}
            aria-current={active ? "page" : undefined}
          >
            <span className="ws-adopt-subnav-label">{item.label}</span>
            <span className="ws-adopt-subnav-desc">{item.description}</span>
          </Link>
        );
      })}
    </nav>
  );
}
