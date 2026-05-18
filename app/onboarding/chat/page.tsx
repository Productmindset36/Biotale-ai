"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOnboarding, type OnboardingAnswers } from "@/lib/hooks/useOnboarding";

type ChipOption = { value: string; label: string; description?: string };

type Turn = {
  id: keyof OnboardingAnswers;
  prompt: (a: OnboardingAnswers) => string;
  chips: (a: OnboardingAnswers) => ChipOption[];
  allowFreeText?: boolean;
  freeTextPlaceholder?: string;
};

const TURNS: Turn[] = [
  {
    id: "name",
    prompt: () =>
      "Hi — I'm the Discover Agent. Adapteam.ai sets up your AI adoption workspace based on how your org actually operates. First, who am I speaking with?",
    chips: (a) => [
      { value: a.name || "Navin Peiris", label: a.name || "Navin Peiris", description: "From your Clerk profile" },
    ],
    allowFreeText: true,
    freeTextPlaceholder: "Or type a different name…",
  },
  {
    id: "dept",
    prompt: (a) =>
      `Welcome, ${a.name.split(" ")[0]}. Adapteam.ai already maps to AAA's six core operating areas. Which one is yours?`,
    chips: () => [
      { value: "Automotive Services", label: "Automotive Services", description: "Dispatch · ERS · AAR network" },
      { value: "Insurance & Financial Underwriting", label: "Insurance & Underwriting", description: "CSAA · claims · risk" },
      { value: "Technology & Data Insights", label: "Technology & Data Insights", description: "IT · SOC · platforms" },
      { value: "Travel & Leisure Services", label: "Travel & Leisure", description: "Trip Canvas · Choice Vacations" },
      { value: "Public Affairs & Traffic Safety Advocacy", label: "Public Affairs", description: "Advocacy · safety standards" },
      { value: "Brand & Marketing", label: "Brand & Marketing", description: "Comms · membership growth" },
    ],
  },
  {
    id: "pain",
    prompt: (a) =>
      `Got it — ${a.dept}. The federation tracks six operational pain bands. Which one would you rip out tomorrow if you could?`,
    chips: () => [
      { value: "Cost Bleed", label: "Cost Bleed", description: "Per-call / per-claim runaway costs" },
      { value: "Ops Ceiling", label: "Ops Ceiling", description: "Manual process hitting capacity" },
      { value: "Falling Behind", label: "Falling Behind", description: "Peers already deploying" },
      { value: "Double-Sided Risk", label: "Double-Sided Risk", description: "Cost AND revenue exposure" },
      { value: "Talent Hemorrhage", label: "Talent Hemorrhage", description: "Attrition / hiring crisis" },
      { value: "Moonshot", label: "Moonshot", description: "High-effort, high-reward play" },
    ],
  },
  {
    id: "maturity",
    prompt: () => "Honest read on your AI maturity today?",
    chips: () => [
      { value: "Exploring", label: "Exploring", description: "Looking at vendors, no production AI yet" },
      { value: "Piloting", label: "Piloting", description: "1–2 pilots running, no full deployments" },
      { value: "Deploying", label: "Deploying", description: "First production AI in the wild" },
      { value: "Scaling", label: "Scaling", description: "Multiple production agents, expanding scope" },
      { value: "Optimizing", label: "Optimizing", description: "Mature AI portfolio, tuning + governance" },
    ],
  },
  {
    id: "federationReuse",
    prompt: () =>
      "Last question. Adapteam surfaces use cases other AAA clubs have already built (AAA Washington's Darktrace rollout, CSAA's VCA). How aggressively do you want to reuse the federation's prior work?",
    chips: () => [
      { value: "Show me everything", label: "Show me everything", description: "Federation reuse first, my dept second" },
      { value: "Just my dept", label: "Just my dept", description: "Filter to my operating area only" },
      { value: "Federation-only views", label: "Federation-only views", description: "Comparison and aggregate only" },
    ],
  },
];

const TYPING_DELAY_MS = 700;
const POST_USER_DELAY_MS = 300;

export default function OnboardingChatPage() {
  const router = useRouter();
  const { answers, completed, hydrated, setAnswer, markCompleted } = useOnboarding();

  // Index of the turn the agent is currently asking. Equal to TURNS.length when
  // all questions are answered (Generate-ready state).
  const [turnIndex, setTurnIndex] = useState(0);
  const [agentTyping, setAgentTyping] = useState(true);
  const [draftText, setDraftText] = useState("");
  const streamRef = useRef<HTMLDivElement | null>(null);

  // Show the typing indicator briefly before each new agent message.
  useEffect(() => {
    if (turnIndex >= TURNS.length) return;
    setAgentTyping(true);
    const t = setTimeout(() => setAgentTyping(false), TYPING_DELAY_MS);
    return () => clearTimeout(t);
  }, [turnIndex]);

  // Auto-scroll on new turns.
  useEffect(() => {
    streamRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turnIndex, agentTyping]);

  // If a returning visitor already finished onboarding, fast-forward to the
  // dashboard — they shouldn't re-do the chat.
  useEffect(() => {
    if (!hydrated) return;
    if (completed) router.replace("/dashboard");
  }, [hydrated, completed, router]);

  const submit = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    const turn = TURNS[turnIndex];
    setAnswer(turn.id, trimmed);
    setDraftText("");
    // Brief pause before agent's next typing indicator.
    setTimeout(() => setTurnIndex((i) => i + 1), POST_USER_DELAY_MS);
  };

  const generate = () => {
    markCompleted();
    router.push("/onboarding/analyze");
  };

  const completedTurns = useMemo(() => TURNS.slice(0, turnIndex), [turnIndex]);
  const currentTurn = TURNS[turnIndex] ?? null;
  const isDone = turnIndex >= TURNS.length;

  return (
    <div className="ob-chat">
      <div className="ob-chat-head">
        <div>
          <div className="ob-eyebrow" style={{ marginBottom: 4, color: "var(--blue)", fontFamily: "var(--mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>
            Welcome to adapteam.ai
          </div>
          <h1 className="ob-chat-head-title">Let's sketch your workspace.</h1>
          <p className="ob-chat-head-lede">
            Five quick questions. The Discover Agent uses your answers to pre-load your dashboard with use cases, peer benchmarks, and an investment case — tailored to your dept.
          </p>
        </div>
        <div className="ob-progress" aria-label="Progress">
          {TURNS.map((_, i) => (
            <span
              key={i}
              className={`ob-progress-dot${
                i < turnIndex ? " is-done" : i === turnIndex ? " is-current" : ""
              }`}
            />
          ))}
        </div>
      </div>

      <div className="ob-chat-stream">
        {completedTurns.map((turn, i) => (
          <div key={`done-${turn.id}`}>
            <AgentBubble text={turn.prompt(answers)} />
            <UserBubble text={answers[turn.id]} />
            {i < completedTurns.length - 1 && <div style={{ height: 4 }} />}
          </div>
        ))}

        {currentTurn && (
          <div>
            {agentTyping ? (
              <TypingBubble />
            ) : (
              <>
                <AgentBubble text={currentTurn.prompt(answers)} />
                <div className="ob-chips" role="listbox" aria-label="Quick replies">
                  {currentTurn.chips(answers).map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      className="ob-chip"
                      onClick={() => submit(c.value)}
                    >
                      <span>{c.label}</span>
                      {c.description && <span className="ob-chip-desc">· {c.description}</span>}
                    </button>
                  ))}
                </div>
                {currentTurn.allowFreeText && (
                  <div className="ob-input-row">
                    <input
                      className="ob-input"
                      placeholder={currentTurn.freeTextPlaceholder ?? "Type your answer…"}
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") submit(draftText);
                      }}
                    />
                    <button
                      type="button"
                      className="ob-input-send"
                      disabled={!draftText.trim()}
                      onClick={() => submit(draftText)}
                    >
                      Send ▸
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {isDone && (
          <div>
            <AgentBubble text="Perfect. I have what I need — adapteam.ai is generating your workspace now. This will take ~6 seconds." />
          </div>
        )}

        <div ref={streamRef} />
      </div>

      <div className="ob-footer">
        <Link href="/dashboard" className="ob-skip">
          Skip · go to workspace
        </Link>
        <button
          type="button"
          className="ob-generate"
          disabled={!isDone}
          onClick={generate}
        >
          Generate my workspace →
        </button>
      </div>
    </div>
  );
}

function AgentBubble({ text }: { text: string }) {
  return (
    <div className="ob-turn">
      <div className="ob-avatar ob-avatar-agent">
        <AgentMark />
      </div>
      <div className="ob-bubble">{text}</div>
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="ob-turn is-user" style={{ marginTop: 12 }}>
      <div className="ob-avatar ob-avatar-user">NP</div>
      <div className="ob-bubble ob-bubble-user">{text}</div>
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="ob-turn">
      <div className="ob-avatar ob-avatar-agent">
        <AgentMark />
      </div>
      <div className="ob-bubble">
        <span className="ob-bubble-typing">
          <span />
          <span />
          <span />
        </span>
      </div>
    </div>
  );
}

function AgentMark() {
  // Inline mini version of the logo SVG so the avatar stays crisp at 24×24.
  return (
    <svg width="20" height="20" viewBox="0 0 31.72 40" fill="none" aria-hidden="true">
      <path
        d="M31.72 19.98c-6.46-6.46-16.98-6.46-23.45 0l-5.85 5.85c-3.23 3.23-3.23 8.47 0 11.7 3.23 3.24 8.47 3.24 11.7 0l17.6-17.55z"
        fill="#0143FF"
      />
      <path
        d="M31.72 19.98c-6.46 6.47-16.98 6.47-23.45 0l-5.85-5.85c-3.23-3.23-3.23-8.47 0-11.7 3.23-3.24 8.47-3.24 11.7 0l17.6 17.55z"
        fill="#20CEFE"
      />
    </svg>
  );
}
