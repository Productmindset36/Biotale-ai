import { PageHeader, SectionCard } from "../../../_components/AgentPanel";
import { InboxPanel } from "./InboxPanel";
import { RefinementInbox } from "./RefinementInbox";
import { WhyCard } from "../_components/WhyCard";

export default function AdoptInboxPage() {
  return (
    <>
      <PageHeader
        eyebrow="Adopt · Inbox"
        title="What needs your decision."
        lede="Feedback comes in. You decide what to do with each piece."
      />

      <WhyCard
        what="Read the new feedback. For each comment: apply it, send it to the agent to cluster, or dismiss with a reason."
        why="You own the case. The crowd shapes it. Dismissals are public so disagreement stays honest."
      />

      <SectionCard title="Feedback">
        <InboxPanel />
      </SectionCard>

      <SectionCard title="Agent suggestions">
        <RefinementInbox />
      </SectionCard>
    </>
  );
}
