import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth-helper";

// GET — fetch current user profile + org data
export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { userId, isDemo } = authUser;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { organization: true },
  });

  // If user doesn't exist in our DB yet, create from Clerk data (real mode only)
  if (!user) {
    if (isDemo) {
      // Helper already upserted — unexpected, but return a safe default.
      return NextResponse.json({ user: null, organization: null });
    }
    const clerkUser = await currentUser();
    const newUser = await prisma.user.create({
      data: {
        id: userId,
        email: clerkUser?.emailAddresses[0]?.emailAddress || "",
        firstName: clerkUser?.firstName,
        lastName: clerkUser?.lastName,
        avatarUrl: clerkUser?.imageUrl,
      },
    });
    return NextResponse.json({ user: newUser, organization: null });
  }

  return NextResponse.json({ user, organization: user.organization });
}
