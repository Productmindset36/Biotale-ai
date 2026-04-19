import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth-helper";

// GET — fetch use cases for the user's org
export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { userId } = authUser;

  const org = await prisma.organization.findUnique({ where: { userId } });
  if (!org) {
    return NextResponse.json({ useCases: [] });
  }

  const useCases = await prisma.useCase.findMany({
    where: { orgId: org.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ useCases });
}

// POST — create/save a use case
export async function POST(req: NextRequest) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { userId } = authUser;

  const org = await prisma.organization.findUnique({ where: { userId } });
  if (!org) {
    return NextResponse.json({ error: "Complete onboarding first" }, { status: 400 });
  }

  const body = await req.json();
  const useCase = await prisma.useCase.create({
    data: {
      orgId: org.id,
      title: body.title,
      description: body.description,
      quadrant: body.quadrant,
      urgency: body.urgency,
      urgencyLabel: body.urgencyLabel,
      team: body.team,
      score: body.score,
      status: body.status || "draft",
      yr1Savings: body.yr1Savings,
      deflectionRate: body.deflectionRate,
      paybackMonths: body.paybackMonths,
      irr: body.irr,
      npv: body.npv,
      workflowSteps: body.workflowSteps,
    },
  });

  return NextResponse.json({ useCase });
}
