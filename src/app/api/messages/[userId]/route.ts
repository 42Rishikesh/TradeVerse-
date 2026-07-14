import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { messages, users } from "@/lib/db/schema";
import { getAuthUser } from "@/lib/auth";
import { eq, or, and, desc, asc } from "drizzle-orm";

// GET /api/messages/[userId] — Get all messages with a specific user
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { userId } = await params;

    // Get the other user's info
    const otherUser = db.select({
      id: users.id, firstName: users.firstName, lastName: users.lastName,
      email: users.email, avatar: users.avatar, company: users.company,
    }).from(users).where(eq(users.id, userId)).get();

    if (!otherUser) return NextResponse.json({ error: "User not found" }, { status: 404 });

    // Get all messages between the two users
    const conversation = db.select().from(messages)
      .where(
        or(
          and(eq(messages.senderId, authUser.userId), eq(messages.receiverId, userId)),
          and(eq(messages.senderId, userId), eq(messages.receiverId, authUser.userId))
        )
      )
      .orderBy(asc(messages.createdAt))
      .all();

    // Mark unread messages as read
    db.update(messages)
      .set({ isRead: true })
      .where(
        and(eq(messages.senderId, userId), eq(messages.receiverId, authUser.userId), eq(messages.isRead, false))
      )
      .run();

    return NextResponse.json({ user: otherUser, messages: conversation });
  } catch (error) {
    console.error("Conversation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
