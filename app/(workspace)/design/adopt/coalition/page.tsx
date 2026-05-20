import { PageHeader } from "../../../_components/AgentPanel";
import { CoalitionPanel } from "./CoalitionPanel";
import { WhyCard } from "../_components/WhyCard";

export default function AdoptCoalitionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Adopt · Coalition"
        title="The six people you need."
        lede="Pick from suggested names, send the drafted message, watch your coalition fill in."
      />

      <WhyCard
        what="See who to talk to next. Each card has a one-click drafted message you can copy and send."
        why="A case is real when six named people back it. Not forty-seven."
      />

      <CoalitionPanel />
    </>
  );
}
