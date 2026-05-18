"use client";

import { useCallback, useEffect, useState } from "react";

export type OnboardingAnswers = {
  name: string;
  company: string;
  dept: string;
  pain: string;
  maturity: string;
  federationReuse: string;
};

const STORAGE_KEY = "ws.onboarding";
const COMPLETED_KEY = "ws.onboarding-completed";

const DEFAULT_ANSWERS: OnboardingAnswers = {
  name: "Navin Peiris",
  company: "AAA Texas",
  dept: "",
  pain: "",
  maturity: "",
  federationReuse: "",
};

function readAnswers(): OnboardingAnswers {
  if (typeof window === "undefined") return DEFAULT_ANSWERS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ANSWERS;
    return { ...DEFAULT_ANSWERS, ...(JSON.parse(raw) as Partial<OnboardingAnswers>) };
  } catch {
    return DEFAULT_ANSWERS;
  }
}

function readCompleted(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(COMPLETED_KEY) === "1";
}

export function useOnboarding() {
  const [answers, setAnswers] = useState<OnboardingAnswers>(DEFAULT_ANSWERS);
  const [completed, setCompleted] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setAnswers(readAnswers());
    setCompleted(readCompleted());
    setHydrated(true);
  }, []);

  const setAnswer = useCallback(<K extends keyof OnboardingAnswers>(key: K, value: OnboardingAnswers[K]) => {
    setAnswers((prev) => {
      const next = { ...prev, [key]: value };
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      }
      return next;
    });
  }, []);

  const markCompleted = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(COMPLETED_KEY, "1");
    }
    setCompleted(true);
  }, []);

  const reset = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(COMPLETED_KEY);
    }
    setAnswers(DEFAULT_ANSWERS);
    setCompleted(false);
  }, []);

  return { answers, completed, hydrated, setAnswer, markCompleted, reset };
}
