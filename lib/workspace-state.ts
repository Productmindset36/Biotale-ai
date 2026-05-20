/**
 * Workspace state: prototype-grade persistence via localStorage + a small cookie
 * mirror for first-paint server reads (so the sidebar can decide whether
 * Design/Execute groups are locked without a flicker).
 *
 * The cookie stores ONLY the active use case id and a compact map of phase
 * completions. The full per-phase draft payloads stay in localStorage —
 * cookies are size-bounded.
 */

export const WORKSPACE_PHASES = [
  "discover",
  "research",
  "invest",
  "govern",
  "build",
  "context",
  "adopt",
  "prototype",
  "solution",
] as const;

export type WorkspacePhase = (typeof WORKSPACE_PHASES)[number];

export type PhaseCompletion = Partial<Record<WorkspacePhase, boolean>>;

export type WorkspaceMode = "demo" | "real";

export type WorkspaceCookiePayload = {
  activeId: string | null;
  completions: PhaseCompletion;
  mode: WorkspaceMode;
};

const ACTIVE_KEY = "ws.active";
const MODE_KEY = "ws.mode";
const DRAFT_PREFIX = "ws.draft.";
const COMPLETION_KEY = "ws.completions";
const COOKIE_NAME = "__ws_active";
const COOKIE_MAX_AGE_DAYS = 90;

export const DEFAULT_MODE: WorkspaceMode = "demo";

function isBrowser() {
  return typeof window !== "undefined";
}

function readJSON<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* quota / private mode — swallow */
  }
}

function writeCookie(payload: WorkspaceCookiePayload) {
  if (!isBrowser()) return;
  const encoded = encodeURIComponent(JSON.stringify(payload));
  const maxAge = COOKIE_MAX_AGE_DAYS * 24 * 60 * 60;
  document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=${maxAge}; samesite=lax`;
}

export function decodeWorkspaceCookie(value: string | undefined | null): WorkspaceCookiePayload {
  if (!value) return { activeId: null, completions: {}, mode: DEFAULT_MODE };
  try {
    const parsed = JSON.parse(decodeURIComponent(value)) as Partial<WorkspaceCookiePayload>;
    return {
      activeId: parsed.activeId ?? null,
      completions: parsed.completions ?? {},
      mode: parsed.mode === "real" ? "real" : DEFAULT_MODE,
    };
  } catch {
    return { activeId: null, completions: {}, mode: DEFAULT_MODE };
  }
}

/* ─── active use case ────────────────────────────────────────────── */

export function getActiveUseCaseId(): string | null {
  if (!isBrowser()) return null;
  return window.localStorage.getItem(ACTIVE_KEY);
}

export function setActiveUseCaseId(id: string | null): void {
  if (!isBrowser()) return;
  if (id === null) {
    window.localStorage.removeItem(ACTIVE_KEY);
  } else {
    window.localStorage.setItem(ACTIVE_KEY, id);
  }
  syncCookie();
}

/* ─── phase drafts ───────────────────────────────────────────────── */

export function getPhaseDraft<T = unknown>(
  useCaseId: string,
  phase: WorkspacePhase
): T | null {
  return readJSON<T | null>(`${DRAFT_PREFIX}${useCaseId}.${phase}`, null);
}

export function setPhaseDraft<T = unknown>(
  useCaseId: string,
  phase: WorkspacePhase,
  data: T
): void {
  writeJSON(`${DRAFT_PREFIX}${useCaseId}.${phase}`, data);
}

export function clearPhaseDraft(useCaseId: string, phase: WorkspacePhase): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(`${DRAFT_PREFIX}${useCaseId}.${phase}`);
}

/* ─── completion tracking ────────────────────────────────────────── */

type CompletionMap = Record<string, PhaseCompletion>;

function readCompletionMap(): CompletionMap {
  return readJSON<CompletionMap>(COMPLETION_KEY, {});
}

export function getPhaseCompletion(useCaseId: string): PhaseCompletion {
  return readCompletionMap()[useCaseId] ?? {};
}

export function markPhaseComplete(useCaseId: string, phase: WorkspacePhase): void {
  const map = readCompletionMap();
  map[useCaseId] = { ...(map[useCaseId] ?? {}), [phase]: true };
  writeJSON(COMPLETION_KEY, map);
  syncCookie();
}

export function unmarkPhaseComplete(useCaseId: string, phase: WorkspacePhase): void {
  const map = readCompletionMap();
  if (map[useCaseId]) {
    delete map[useCaseId][phase];
    writeJSON(COMPLETION_KEY, map);
  }
  syncCookie();
}

/* ─── derived lock state ─────────────────────────────────────────── */

const DESIGN_PHASES: WorkspacePhase[] = ["govern", "build", "context", "adopt"];

export function isDesignUnlocked(_completion: PhaseCompletion, activeId: string | null): boolean {
  // Per PRD §5.2: Design unlocks once a use case is selected from Plan.
  return Boolean(activeId);
}

export function isExecuteUnlocked(completion: PhaseCompletion, activeId: string | null): boolean {
  if (!activeId) return false;
  return DESIGN_PHASES.every((p) => completion[p]);
}

export function lastActivePhase(completion: PhaseCompletion): WorkspacePhase | null {
  const ordered = [...WORKSPACE_PHASES].reverse();
  return ordered.find((p) => completion[p]) ?? null;
}

/* ─── mode (demo ↔ real) ─────────────────────────────────────────── */

export function getMode(): WorkspaceMode {
  if (!isBrowser()) return DEFAULT_MODE;
  return window.localStorage.getItem(MODE_KEY) === "real" ? "real" : "demo";
}

export function setMode(mode: WorkspaceMode): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(MODE_KEY, mode);
  syncCookie();
}

/* ─── cookie sync ────────────────────────────────────────────────── */

function syncCookie() {
  const activeId = getActiveUseCaseId();
  const completions = activeId ? getPhaseCompletion(activeId) : {};
  const mode = getMode();
  writeCookie({ activeId, completions, mode });
}

/* ─── cross-tab sync helper ──────────────────────────────────────── */

export function subscribeToWorkspaceChanges(handler: () => void): () => void {
  if (!isBrowser()) return () => {};
  const listener = (e: StorageEvent) => {
    if (!e.key) return;
    if (
      e.key === ACTIVE_KEY ||
      e.key === COMPLETION_KEY ||
      e.key === MODE_KEY ||
      e.key.startsWith(DRAFT_PREFIX)
    ) {
      handler();
    }
  };
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}

export const WORKSPACE_COOKIE_NAME = COOKIE_NAME;
