import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { messages, users } from "@/lib/db/schema";
import { sendMessageSchema } from "@/lib/validations";
import { getAuthUser, generateId } from "@/lib/auth";
import { eq, or, and, desc, sql } from "drizzle-orm";

// ---- GET /api/messages — Get conversations ----
export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const userMessages = db.select().from(messages)
      .where(or(eq(messages.senderId, authUser.userId), eq(messages.receiverId, authUser.userId)))
      .orderBy(desc(messages.createdAt))
      .limit(100)
      .all();

    // Group into conversations by the other party
    const conversationMap = new Map<string, { otherUserId: string; messages: typeof userMessages }>();
    for (const msg of userMessages) {
      const otherUserId = msg.senderId === authUser.userId ? msg.receiverId : msg.senderId;
      if (!conversationMap.has(otherUserId)) {
        conversationMap.set(otherUserId, { otherUserId, messages: [] });
      }
      conversationMap.get(otherUserId)!.messages.push(msg);
    }

    // Get user info for each conversation partner
    const conversations = [];
    for (const [otherUserId, conv] of conversationMap) {
      const otherUser = db.select({
        id: users.id, firstName: users.firstName, lastName: users.lastName,
        email: users.email, avatar: users.avatar, company: users.company,
      }).from(users).where(eq(users.id, otherUserId)).get();

      const unread = conv.messages.filter((m) => m.receiverId === authUser.userId && !m.isRead).length;

      conversations.push({
        user: otherUser,
        lastMessage: conv.messages[0],
        unreadCount: unread,
        messageCount: conv.messages.length,
      });
    }

    return NextResponse.json({ conversations });
  } catch (error) {
    console.error("Messages error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ---- POST /api/messages — Send message ----
export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = sendMessageSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });

    const receiver = db.select().from(users).where(eq(users.id, parsed.data.receiverId)).get();
    if (!receiver) return NextResponse.json({ error: "Receiver not found" }, { status: 404 });

    const id = generateId();
    db.insert(messages).values({
      id,
      senderId: authUser.userId,
      receiverId: parsed.data.receiverId,
      content: parsed.data.content,
    }).run();

    const message = db.select().from(messages).where(eq(messages.id, id)).get();
    return NextResponse.json({ message }, { status: 201 });
  } catch (error) {
    console.error("Send message error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
