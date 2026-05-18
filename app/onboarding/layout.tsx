import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "../(workspace)/_components/Logo";
import "../(workspace)/workspace.css";
import "./onboarding.css";

export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="ob-shell">
      <header className="ob-topbar">
        <Link href="/" className="ob-brand">
          <Logo size={26} />
          <span className="ob-brand-name">adapteam.ai</span>
        </Link>
        <span className="ob-topbar-meta">Setup · 60 seconds</span>
      </header>
      <main className="ob-main">{children}</main>
    </div>
  );
}
