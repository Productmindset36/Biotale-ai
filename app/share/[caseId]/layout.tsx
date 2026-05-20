import type { ReactNode } from "react";
import "../../(workspace)/workspace.css";

export default function ShareLayout({ children }: { children: ReactNode }) {
  return <div className="ws-share-shell">{children}</div>;
}
