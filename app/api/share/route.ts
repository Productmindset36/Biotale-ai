import { NextResponse } from "next/server";
import { signShareToken, type ShareScope } from "@/lib/share-token";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null) as {
    caseId?: string;
    scope?: ShareScope;
  } | null;

  if (!body?.caseId) {
    return NextResponse.json({ error: "caseId required" }, { status: 400 });
  }

  const scope: ShareScope = body.scope === "endorse" || body.scope === "comment" ? body.scope : "view";
  const token = signShareToken({ caseId: body.caseId, scope });

  return NextResponse.json({ token, scope, caseId: body.caseId });
}
