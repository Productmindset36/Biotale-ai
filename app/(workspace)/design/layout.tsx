import type { ReactNode } from "react";
import { UseCaseStrip } from "../_components/UseCaseStrip";

export default function DesignLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <UseCaseStrip />
      <div className="ws-page">{children}</div>
    </>
  );
}
