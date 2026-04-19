import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth-helper";

export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { userId } = authUser;

  const org = await prisma.organization.findUnique({ where: { userId } });
  if (!org) {
    return NextResponse.json({ actions: [] });
  }

  const actions = await prisma.action.findMany({
    where: { orgId: org.id },
    orderBy: [{ done: "asc" }, { createdAt: "desc" }],
  });

  return NextResponse.json({ actions });
}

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
  const action = await prisma.action.create({
    data: {
      orgId: org.id,
      userId,
      title: body.title,
      priority: body.priority || "med",
      dueDate: body.dueDate ? new Date(body.dueDate) : null,
      link: body.link,
    },
  });

  return NextResponse.json({ action });
}

export async function PATCH(req: NextRequest) {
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
  if (!body.id) {
    return NextResponse.json({ error: "Missing action id" }, { status: 400 });
  }

  const existing = await prisma.action.findUnique({ where: { id: body.id } });
  if (!existing || existing.orgId !== org.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const action = await prisma.action.update({
    where: { id: body.id },
    data: {
      done: typeof body.done === "boolean" ? body.done : existing.done,
      title: body.title ?? existing.title,
      priority: body.priority ?? existing.priority,
    },
  });

  return NextResponse.json({ action });
}
