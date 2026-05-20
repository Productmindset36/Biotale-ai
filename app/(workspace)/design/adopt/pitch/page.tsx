import { PageHeader, SectionCard } from "../../../_components/AgentPanel";
import { PitchBuilder } from "./PitchBuilder";
import { PitchToolkit } from "./PitchToolkit";
import { OnePagerPreview } from "./OnePagerPreview";
import { WhyCard } from "../_components/WhyCard";

export default function AdoptPitchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Adopt · Pitch"
        title="Write one line per phase."
        lede="Eight lines. That's the whole pitch."
      />

      <WhyCard
        what="Fill 8 short slots — one per phase. The 1-pager auto-builds as you go."
        why="A colleague's attention is 60 seconds. If your case doesn't fit on one page, it doesn't get read."
      />

      <SectionCard title="Live 1-pager">
        <OnePagerPreview />
      </SectionCard>

      <SectionCard title="The slots">
        <PitchBuilder />
      </SectionCard>

      <SectionCard title="Send it">
        <PitchToolkit />
      </SectionCard>
    </>
  );
}
