import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { products, companies } from "@/lib/db/schema";
import { updateProductSchema } from "@/lib/validations";
import { getAuthUser } from "@/lib/auth";
import { eq, sql } from "drizzle-orm";

// ---- GET /api/products/[slug] — Get product ----
export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const product = db.select().from(products).where(eq(products.slug, slug)).get();

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Increment view count
    db.update(products).set({ viewCount: sql`${products.viewCount} + 1` }).where(eq(products.id, product.id)).run();

    // Get supplier info
    const company = db.select().from(companies).where(eq(companies.id, product.companyId)).get();

    return NextResponse.json({ product: { ...product, company } });
  } catch (error) {
    console.error("Get product error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ---- PATCH /api/products/[slug] — Update product ----
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { slug } = await params;
    const product = db.select().from(products).where(eq(products.slug, slug)).get();
    if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });

    // Verify ownership
    const company = db.select().from(companies).where(eq(companies.id, product.companyId)).get();
    if (!company || company.userId !== authUser.userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const parsed = updateProductSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });

    const updates: Record<string, unknown> = { updatedAt: new Date().toISOString() };
    if (parsed.data.title !== undefined) updates.title = parsed.data.title;
    if (parsed.data.description !== undefined) updates.description = parsed.data.description;
    if (parsed.data.priceMin !== undefined) updates.priceMin = parsed.data.priceMin;
    if (parsed.data.priceMax !== undefined) updates.priceMax = parsed.data.priceMax;
    if (parsed.data.moq !== undefined) updates.moq = parsed.data.moq;
    if (parsed.data.leadTime !== undefined) updates.leadTime = parsed.data.leadTime;

    db.update(products).set(updates).where(eq(products.id, product.id)).run();

    const updated = db.select().from(products).where(eq(products.id, product.id)).get();
    return NextResponse.json({ product: updated });
  } catch (error) {
    console.error("Update product error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ---- DELETE /api/products/[slug] ----
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { slug } = await params;
    const product = db.select().from(products).where(eq(products.slug, slug)).get();
    if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });

    const company = db.select().from(companies).where(eq(companies.id, product.companyId)).get();
    if (!company || (company.userId !== authUser.userId && authUser.role !== "admin")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    db.delete(products).where(eq(products.id, product.id)).run();
    return NextResponse.json({ message: "Product deleted" });
  } catch (error) {
    console.error("Delete product error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
