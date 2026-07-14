import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { orders, users } from "@/lib/db/schema";
import { getAuthUser } from "@/lib/auth";
import { eq } from "drizzle-orm";

// GET /api/orders/[id]/invoice — Generate invoice data
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const order = db.select().from(orders).where(eq(orders.id, id)).get();

    if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    // Verify user has access
    if (order.buyerId !== authUser.userId && order.supplierId !== authUser.userId && authUser.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const buyer = db.select({
      firstName: users.firstName, lastName: users.lastName,
      email: users.email, company: users.company,
    }).from(users).where(eq(users.id, order.buyerId)).get();

    const supplier = db.select({
      firstName: users.firstName, lastName: users.lastName,
      email: users.email, company: users.company,
    }).from(users).where(eq(users.id, order.supplierId)).get();

    const subtotal = order.totalAmount;
    const taxAmount = Math.round(subtotal * 0.08 * 100) / 100;
    const shippingCost = subtotal > 500 ? 0 : 29.99;

    const invoice = {
      invoiceNumber: `INV-${order.orderNumber}`,
      issueDate: order.createdAt,
      dueDate: new Date(new Date(order.createdAt).getTime() + 30 * 86400000).toISOString(),
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        productTitle: order.productTitle,
        quantity: order.quantity,
        unitPrice: order.unitPrice,
        totalAmount: order.totalAmount,
        status: order.status,
      },
      buyer: buyer ? { name: `${buyer.firstName} ${buyer.lastName}`, email: buyer.email, company: buyer.company } : null,
      supplier: supplier ? { name: `${supplier.firstName} ${supplier.lastName}`, email: supplier.email, company: supplier.company } : null,
      subtotal,
      tax: taxAmount,
      shipping: shippingCost,
      total: subtotal + taxAmount + shippingCost,
    };

    return NextResponse.json({ invoice });
  } catch (error) {
    console.error("Invoice error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
