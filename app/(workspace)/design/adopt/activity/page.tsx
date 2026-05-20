import { PageHeader, SectionCard } from "../../../_components/AgentPanel";
import { ActivityStream } from "./ActivityStream";
import { DecayPanel } from "./DecayPanel";
import { WhyCard } from "../_components/WhyCard";

export default function AdoptActivityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Adopt · Activity"
        title="What's happened."
        lede="Every reaction, comment, and endorsement — newest first."
      />

      <WhyCard
        what="Skim the stream. Send a refresh ping to endorsers who are about to time out."
        why="Endorsements decay. If you don't keep the coalition warm, the case quietly loses backing."
      />

      <SectionCard title="Recent activity">
        <ActivityStream />
      </SectionCard>

      <SectionCard title="About to time out">
        <DecayPanel />
      </SectionCard>
    </>
  );
}
