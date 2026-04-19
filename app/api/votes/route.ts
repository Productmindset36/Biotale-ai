import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth-helper";

const DECISIONS = ["approve", "conditional", "decline"] as const;
type Decision = (typeof DECISIONS)[number];

function tallyFromVotes(votes: { decision: string }[]) {
  const tally: Record<Decision, number> = {
    approve: 0,
    conditional: 0,
    decline: 0,
  };
  for (const v of votes) {
    if ((DECISIONS as readonly string[]).includes(v.decision)) {
      tally[v.decision as Decision] += 1;
    }
  }
  return { ...tally, total: votes.length };
}

// GET /api/votes?useCaseId=xxx — list votes and tally for a use case
export async function GET(req: NextRequest) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { userId } = authUser;

  const useCaseId = req.nextUrl.searchParams.get("useCaseId");
  if (!useCaseId) {
    return NextResponse.json({ error: "Missing useCaseId" }, { status: 400 });
  }

  const useCase = await prisma.useCase.findUnique({
    where: { id: useCaseId },
    include: { organization: true },
  });
  if (!useCase || useCase.organization.userId !== userId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const votes = await prisma.vote.findMany({
    where: { useCaseId },
    orderBy: { createdAt: "desc" },
    include: { voter: true },
  });

  const shaped = votes.map((v) => ({
    id: v.id,
    decision: v.decision,
    comment: v.comment,
    createdAt: v.createdAt,
    voter: {
      id: v.voterId,
      name:
        [v.voter.firstName, v.voter.lastName].filter(Boolean).join(" ") ||
        v.voter.email,
      email: v.voter.email,
      avatarUrl: v.voter.avatarUrl,
    },
  }));

  return NextResponse.json({
    votes: shaped,
    tally: tallyFromVotes(votes),
    myVote: shaped.find((v) => v.voter.id === userId) || null,
  });
}

// POST /api/votes — upsert a vote for the current user on a use case
export async function POST(req: NextRequest) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { userId } = authUser;

  const body = await req.json();
  const { useCaseId, decision, comment } = body as {
    useCaseId?: string;
    decision?: string;
    comment?: string;
  };

  if (!useCaseId || !decision) {
    return NextResponse.json(
      { error: "useCaseId and decision are required" },
      { status: 400 },
    );
  }
  if (!(DECISIONS as readonly string[]).includes(decision)) {
    return NextResponse.json(
      { error: `decision must be one of ${DECISIONS.join(", ")}` },
      { status: 400 },
    );
  }

  const useCase = await prisma.useCase.findUnique({
    where: { id: useCaseId },
    include: { organization: true },
  });
  if (!useCase || useCase.organization.userId !== userId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Ensure the voter exists as a User row (lazy-create from Clerk happens in /api/user).
  // Fallback: create a shell user so the vote foreign key resolves in demo flows.
  await prisma.user.upsert({
    where: { id: userId },
    update: {},
    create: { id: userId, email: `${userId}@biotale.local` },
  });

  const vote = await prisma.vote.upsert({
    where: { useCaseId_voterId: { useCaseId, voterId: userId } },
    update: { decision, comment: comment ?? null },
    create: { useCaseId, voterId: userId, decision, comment: comment ?? null },
  });

  const votes = await prisma.vote.findMany({ where: { useCaseId } });
  return NextResponse.json({ vote, tally: tallyFromVotes(votes) });
}
