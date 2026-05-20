/**
 * Share token — HMAC-signed { caseId, scope, iat } payload used by the
 * public /share/[caseId] route. Demo-grade: secret is read from env, no
 * key rotation, no expiry. Real deployment would mint these server-side
 * with rotation + per-org keys.
 */

import { createHmac, timingSafeEqual } from "node:crypto";

export type ShareScope = "view" | "comment" | "endorse";

export type ShareTokenPayload = {
  caseId: string;
  scope: ShareScope;
  iat: number;
};

function getSecret(): string {
  return process.env.WS_SHARE_SECRET ?? "dev-only-share-secret-do-not-use-in-prod";
}

function b64url(buf: Buffer | string): string {
  return Buffer.from(buf as string).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64url(s: string): Buffer {
  const pad = s.length % 4;
  const padded = pad ? s + "=".repeat(4 - pad) : s;
  return Buffer.from(padded.replace(/-/g, "+").replace(/_/g, "/"), "base64");
}

export function signShareToken(payload: Omit<ShareTokenPayload, "iat">): string {
  const full: ShareTokenPayload = { ...payload, iat: Date.now() };
  const body = b64url(JSON.stringify(full));
  const sig = b64url(createHmac("sha256", getSecret()).update(body).digest());
  return `${body}.${sig}`;
}

export function verifyShareToken(token: string): ShareTokenPayload | null {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = createHmac("sha256", getSecret()).update(body).digest();
  const provided = fromB64url(sig);
  if (expected.length !== provided.length) return null;
  if (!timingSafeEqual(new Uint8Array(expected), new Uint8Array(provided))) return null;
  try {
    return JSON.parse(fromB64url(body).toString("utf8")) as ShareTokenPayload;
  } catch {
    return null;
  }
}
