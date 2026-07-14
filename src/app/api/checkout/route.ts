import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { orders } from "@/lib/db/schema";
import { getAuthUser, generateId } from "@/lib/auth";
import { eq } from "drizzle-orm";

// POST /api/checkout — Create order with payment
export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { productId, productTitle, quantity, unitPrice, shippingAddress, paymentMethod } = body;

    if (!productTitle || !quantity || !unitPrice) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const totalAmount = quantity * unitPrice;
    const orderId = generateId();
    const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;

    // Create the order
    db.insert(orders).values({
      id: orderId,
      orderNumber,
      buyerId: authUser.userId,
      supplierId: "supplier-1", // In production, this comes from the product's supplier
      productId: productId || null,
      productTitle,
      quantity,
      unitPrice,
      totalAmount,
      status: paymentMethod === "card" ? "confirmed" : "pending",
      shippingAddress: shippingAddress || "",
      notes: `Payment method: ${paymentMethod || "card"}`,
    }).run();

    // Simulate payment processing for card payments
    if (paymentMethod === "card") {
      // In production: Create Stripe PaymentIntent here
      // const paymentIntent = await stripe.paymentIntents.create({
      //   amount: Math.round(totalAmount * 100),
      //   currency: 'usd',
      //   metadata: { orderId },
      // });
    }

    const order = db.select().from(orders).where(eq(orders.id, orderId)).get();

    return NextResponse.json({
      order,
      message: "Order created successfully",
    }, { status: 201 });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
