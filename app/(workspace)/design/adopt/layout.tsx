import type { ReactNode } from "react";
import { AdoptSubNav } from "./_components/AdoptSubNav";

export default function AdoptLayout({ children }: { children: ReactNode }) {
  return (
    <div className="ws-adopt-section">
      <AdoptSubNav />
      {children}
    </div>
  );
}
