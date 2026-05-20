"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useWorkspaceState } from "@/lib/hooks/useWorkspaceState";

const DISMISS_KEY = (id: string) => `ws.adopt.welcome.${id}`;

export function AdoptWelcome() {
  const { activeId } = useWorkspaceState();
  const [hydrated, setHydrated] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!activeId) {
      setHydrated(true);
      return;
    }
    setDismissed(window.localStorage.getItem(DISMISS_KEY(activeId)) === "1");
    setHydrated(true);
  }, [activeId]);

  if (!hydrated || !activeId || dismissed) return null;

  const dismiss = () => {
    window.localStorage.setItem(DISMISS_KEY(activeId), "1");
    setDismissed(true);
  };

  return (
    <div className="ws-welcome">
      <div className="ws-welcome-eyebrow">Welcome to Adopt</div>
      <div className="ws-welcome-headline">Turn your case into a coalition.</div>
      <p className="ws-welcome-body">
        Adopt isn't a downstream plan. It's where you build buy-in <em>while</em> you build the case.
        Three things happen here:
      </p>
      <ol className="ws-welcome-list">
        <li>
          <strong>Write the pitch.</strong> One line per phase — eight lines total. The 1-pager fills as you go.
        </li>
        <li>
          <strong>Share it.</strong> Send the 1-pager to a colleague. They react, comment, or endorse — directly on the page.
        </li>
        <li>
          <strong>Refine it.</strong> Their feedback shows up in your Inbox. You decide what to apply. The agent helps you cluster.
        </li>
      </ol>
      <div className="ws-welcome-actions">
        <Link href="/design/adopt/pitch" className="ws-pitch-btn">
          Start with the pitch →
        </Link>
        <button type="button" className="ws-pitch-btn-link" onClick={dismiss}>
          Got it, hide this
        </button>
      </div>
    </div>
  );
}
