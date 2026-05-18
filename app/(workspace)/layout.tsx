import type { ReactNode } from "react";
import { Sidebar } from "./_components/Sidebar";
import { Topbar } from "./_components/Topbar";
import { WorkspaceBoot } from "./_components/WorkspaceBoot";
import "./workspace.css";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="ws-shell">
      <WorkspaceBoot />
      <Sidebar />
      <Topbar />
      <main className="ws-main">
        <div className="ws-main-inner">{children}</div>
      </main>
    </div>
  );
}
