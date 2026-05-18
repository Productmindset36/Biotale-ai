import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";

const DEMO_USER_ID = process.env.DEMO_USER_ID || "user_demo_local";
const DEMO_USER_EMAIL = process.env.DEMO_USER_EMAIL || "demo@adapteam.local";

export type AuthUser = {
  userId: string;
  isDemo: boolean;
};

/**
 * Resolves the caller's user id.
 * - If a Clerk session exists, returns that userId.
 * - Otherwise, if DEV_BYPASS_AUTH=true, returns a stable demo user id
 *   and lazy-creates the matching User row so foreign keys resolve.
 * - Else returns null (API routes should 401).
 */
export async function getAuthUser(): Promise<AuthUser | null> {
  try {
    const { userId } = await auth();
    if (userId) {
      return { userId, isDemo: false };
    }
  } catch {
    // Clerk failed — fall through to demo bypass check.
  }

  if (process.env.DEV_BYPASS_AUTH === "true") {
    await prisma.user.upsert({
      where: { id: DEMO_USER_ID },
      update: {},
      create: {
        id: DEMO_USER_ID,
        email: DEMO_USER_EMAIL,
        firstName: "Navin",
        lastName: "Peiris",
      },
    });
    return { userId: DEMO_USER_ID, isDemo: true };
  }

  return null;
}
