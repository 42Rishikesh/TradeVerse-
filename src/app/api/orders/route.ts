import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { orders } from "@/lib/db/schema";
import { createOrderSchema } from "@/lib/validations";
import { getAuthUser, generateId, generateOrderNumber } from "@/lib/auth";
import { eq, desc, or } from "drizzle-orm";

// ---- GET /api/orders ----
export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const userOrders = db.select().from(orders)
      .where(
        authUser.role === "admin"
          ? undefined
          : or(eq(orders.buyerId, authUser.userId), eq(orders.supplierId, authUser.userId))
      )
      .orderBy(desc(orders.createdAt))
      .all();

    return NextResponse.json({ orders: userOrders });
  } catch (error) {
    console.error("List orders error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ---- POST /api/orders ----
export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });

    const id = generateId();
    db.insert(orders).values({
      id,
      orderNumber: generateOrderNumber(),
      buyerId: authUser.userId,
      supplierId: parsed.data.supplierId,
      companyId: parsed.data.companyId || null,
      productId: parsed.data.productId,
      productTitle: parsed.data.productTitle,
      quantity: parsed.data.quantity,
      unitPrice: parsed.data.unitPrice,
      totalAmount: parsed.data.totalAmount,
      shippingAddress: parsed.data.shippingAddress || null,
      notes: parsed.data.notes || null,
    }).run();

    const order = db.select().from(orders).where(eq(orders.id, id)).get();
    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error("Create order error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
