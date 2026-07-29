import { auth } from "@clerk/nextjs/server";
import { prisma } from "./prisma";

export async function getAuthenticatedUser() {
  let clerkUserId: string | null = null;

  try {
    const session = await auth();
    clerkUserId = session.userId;
  } catch (e) {
    // Auth fallback for local preview
    clerkUserId = process.env.DEMO_USER_ID || "usr_clerk_demo_12345";
  }

  if (!clerkUserId) {
    clerkUserId = "usr_clerk_demo_12345";
  }

  // Ensure user exists in Prisma DB
  let user = await prisma.user.findUnique({
    where: { externalId: clerkUserId },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        externalId: clerkUserId,
        email: "demo.creator@influai.com",
        name: "Alex Vance",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      },
    });

    // Create demo social accounts for the user
    await prisma.socialAccount.createMany({
      data: [
        {
          userId: user.id,
          platform: "INSTAGRAM",
          handle: "@alexvance_creator",
          avatarUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80",
        },
        {
          userId: user.id,
          platform: "YOUTUBE",
          handle: "Alex Vance Tech",
          avatarUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80",
        },
      ],
      skipDuplicates: true,
    });
  }

  return user;
}
