import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { rfqs, rfqQuotes, companies } from "@/lib/db/schema";
import { submitQuoteSchema } from "@/lib/validations";
import { getAuthUser, generateId } from "@/lib/auth";
import { eq, sql } from "drizzle-orm";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const authUser = await getAuthUser();
    if (!authUser || authUser.role !== "supplier") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id: rfqId } = await params;
    const rfq = db.select().from(rfqs).where(eq(rfqs.id, rfqId)).get();
    if (!rfq) return NextResponse.json({ error: "RFQ not found" }, { status: 404 });
    if (rfq.status !== "open") return NextResponse.json({ error: "RFQ is not open" }, { status: 400 });

    const body = await req.json();
    const parsed = submitQuoteSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });

    const company = db.select().from(companies).where(eq(companies.userId, authUser.userId)).get();

    const id = generateId();
    db.insert(rfqQuotes).values({
      id,
      rfqId,
      supplierId: authUser.userId,
      companyId: company?.id || null,
      unitPrice: parsed.data.unitPrice,
      totalPrice: parsed.data.totalPrice,
      leadTime: parsed.data.leadTime || null,
      message: parsed.data.message || null,
    }).run();

    // Update RFQ quote count and status
    db.update(rfqs).set({
      quoteCount: sql`${rfqs.quoteCount} + 1`,
      status: "quoted",
    }).where(eq(rfqs.id, rfqId)).run();

    const quote = db.select().from(rfqQuotes).where(eq(rfqQuotes.id, id)).get();
    return NextResponse.json({ quote }, { status: 201 });
  } catch (error) {
    console.error("Submit quote error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
