import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { rfqs } from "@/lib/db/schema";
import { createRFQSchema } from "@/lib/validations";
import { getAuthUser, generateId } from "@/lib/auth";
import { desc, eq, sql } from "drizzle-orm";

// ---- GET /api/rfqs ----
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const status = searchParams.get("status") || "";
    const offset = (page - 1) * limit;

    const conditions = [];
    if (status) conditions.push(eq(rfqs.status, status as "open" | "quoted" | "closed" | "expired"));

    const where = conditions.length > 0 ? conditions[0] : undefined;

    const items = db.select().from(rfqs).where(where).orderBy(desc(rfqs.createdAt)).limit(limit).offset(offset).all();
    const countResult = db.select({ count: sql<number>`count(*)` }).from(rfqs).where(where).get();

    return NextResponse.json({
      rfqs: items,
      pagination: { page, limit, total: countResult?.count || 0, totalPages: Math.ceil((countResult?.count || 0) / limit) },
    });
  } catch (error) {
    console.error("List RFQs error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ---- POST /api/rfqs ----
export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = createRFQSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });

    const id = generateId();
    db.insert(rfqs).values({
      id,
      buyerId: authUser.userId,
      title: parsed.data.title,
      description: parsed.data.description || null,
      categoryId: parsed.data.categoryId || null,
      quantity: parsed.data.quantity,
      quantityUnit: parsed.data.quantityUnit,
      targetPrice: parsed.data.targetPrice || null,
      currency: parsed.data.currency,
      destination: parsed.data.destination || null,
      deadline: parsed.data.deadline || null,
    }).run();

    const rfq = db.select().from(rfqs).where(eq(rfqs.id, id)).get();
    return NextResponse.json({ rfq }, { status: 201 });
  } catch (error) {
    console.error("Create RFQ error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
