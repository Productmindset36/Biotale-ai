import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth-helper";

const RESOURCE_TYPES = ["investment-case", "use-case"] as const;

function buildShareUrl(req: NextRequest, token: string) {
  const origin =
    req.nextUrl.origin || req.headers.get("origin") || "http://localhost:3000";
  return `${origin}/share.html?token=${token}`;
}

// POST /api/share-links — create a share link for a resource
export async function POST(req: NextRequest) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { userId } = authUser;

  const body = await req.json();
  const { resourceType, resourceId, recipients, note, expiresAt } = body as {
    resourceType?: string;
    resourceId?: string;
    recipients?: string[];
    note?: string;
    expiresAt?: string;
  };

  if (!resourceType || !resourceId) {
    return NextResponse.json(
      { error: "resourceType and resourceId are required" },
      { status: 400 },
    );
  }
  if (!(RESOURCE_TYPES as readonly string[]).includes(resourceType)) {
    return NextResponse.json(
      { error: `resourceType must be one of ${RESOURCE_TYPES.join(", ")}` },
      { status: 400 },
    );
  }
  if (!Array.isArray(recipients) || recipients.length === 0) {
    return NextResponse.json(
      { error: "At least one recipient is required" },
      { status: 400 },
    );
  }

  // If this is a use-case-scoped resource, ensure it belongs to the caller's org.
  if (resourceType === "investment-case" || resourceType === "use-case") {
    const useCase = await prisma.useCase.findUnique({
      where: { id: resourceId },
      include: { organization: true },
    });
    if (!useCase || useCase.organization.userId !== userId) {
      return NextResponse.json({ error: "Resource not found" }, { status: 404 });
    }
  }

  await prisma.user.upsert({
    where: { id: userId },
    update: {},
    create: { id: userId, email: `${userId}@biotale.local` },
  });

  const link = await prisma.shareLink.create({
    data: {
      createdById: userId,
      resourceType,
      resourceId,
      recipients,
      note: note ?? null,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
    },
  });

  return NextResponse.json({
    id: link.id,
    token: link.token,
    url: buildShareUrl(req, link.token),
    resourceType: link.resourceType,
    resourceId: link.resourceId,
    recipients: link.recipients,
    createdAt: link.createdAt,
  });
}

// GET /api/share-links?token=xxx — public lookup for recipient view (no auth)
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const link = await prisma.shareLink.findUnique({
    where: { token },
    include: { createdBy: true },
  });
  if (!link) {
    return NextResponse.json({ error: "Link not found" }, { status: 404 });
  }
  if (link.expiresAt && link.expiresAt < new Date()) {
    return NextResponse.json({ error: "Link has expired" }, { status: 410 });
  }

  // Hydrate the referenced use case so the recipient view has something to render.
  let useCase = null;
  if (
    (link.resourceType === "investment-case" || link.resourceType === "use-case") &&
    link.resourceId
  ) {
    useCase = await prisma.useCase.findUnique({
      where: { id: link.resourceId },
    });
  }

  return NextResponse.json({
    id: link.id,
    token: link.token,
    resourceType: link.resourceType,
    resourceId: link.resourceId,
    recipients: link.recipients,
    note: link.note,
    createdAt: link.createdAt,
    sender: {
      name:
        [link.createdBy.firstName, link.createdBy.lastName]
          .filter(Boolean)
          .join(" ") || link.createdBy.email,
      email: link.createdBy.email,
    },
    useCase,
  });
}
