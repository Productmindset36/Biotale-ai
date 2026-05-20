"use client";

import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";
import { CasePager } from "../../../_components/CasePager";

export function OnePagerPreview() {
  const { activeId } = useWorkspaceState();
  return <CasePager useCaseId={activeId} mode="preview" />;
}
