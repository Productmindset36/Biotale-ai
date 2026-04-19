import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth-helper";

// GET — fetch onboarding data for current user
export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const org = await prisma.organization.findUnique({
    where: { userId: authUser.userId },
  });

  return NextResponse.json({ organization: org });
}

// POST — save onboarding data
export async function POST(req: NextRequest) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { userId, isDemo } = authUser;

  const body = await req.json();
  const { size, sizeLabel, companyName, companyDomain, companyIndustry, regions, functions } = body;

  // Upsert user from Clerk (skip in demo mode — helper already upserted a shell user)
  if (!isDemo) {
    const clerkUser = await currentUser();
    await prisma.user.upsert({
      where: { id: userId },
      update: {
        email: clerkUser?.emailAddresses[0]?.emailAddress || "",
        firstName: clerkUser?.firstName,
        lastName: clerkUser?.lastName,
        avatarUrl: clerkUser?.imageUrl,
      },
      create: {
        id: userId,
        email: clerkUser?.emailAddresses[0]?.emailAddress || "",
        firstName: clerkUser?.firstName,
        lastName: clerkUser?.lastName,
        avatarUrl: clerkUser?.imageUrl,
      },
    });
  }

  // Upsert organization
  const org = await prisma.organization.upsert({
    where: { userId },
    update: {
      size,
      sizeLabel,
      companyName,
      companyDomain,
      companyIndustry,
      regions: regions || [],
      functions: functions || [],
      onboardingCompleted: true,
    },
    create: {
      userId,
      size,
      sizeLabel,
      companyName,
      companyDomain,
      companyIndustry,
      regions: regions || [],
      functions: functions || [],
      onboardingCompleted: true,
    },
  });

  return NextResponse.json({ organization: org });
}
