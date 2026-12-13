import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { products, companies } from "@/lib/db/schema";
import { createProductSchema } from "@/lib/validations";
import { getAuthUser, generateId } from "@/lib/auth";
import { eq, like, desc, asc, sql, and } from "drizzle-orm";

// ---- GET /api/products — List products ----
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const sort = searchParams.get("sort") || "newest";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const offset = (page - 1) * limit;

    const conditions = [eq(products.status, "active")];
    if (search) conditions.push(like(products.title, `%${search}%`));
    if (category) conditions.push(eq(products.categoryId, category));

    const orderBy = sort === "price_asc" ? asc(products.priceMin)
      : sort === "price_desc" ? desc(products.priceMax)
      : sort === "popular" ? desc(products.viewCount)
      : desc(products.createdAt);

    const items = db.select().from(products)
      .where(and(...conditions))
      .orderBy(orderBy)
      .limit(limit)
      .offset(offset)
      .all();

    const countResult = db.select({ count: sql<number>`count(*)` })
      .from(products)
      .where(and(...conditions))
      .get();

    const total = countResult?.count || 0;

    return NextResponse.json({
      products: items,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("List products error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ---- POST /api/products — Create product (supplier) ----
export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser || (authUser.role !== "supplier" && authUser.role !== "both" && authUser.role !== "admin")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    // Find supplier's company
    const company = db.select().from(companies).where(eq(companies.userId, authUser.userId)).get();
    if (!company) {
      return NextResponse.json({ error: "Complete your company profile first" }, { status: 400 });
    }

    const id = generateId();
    const slug = parsed.data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    db.insert(products).values({
      id,
      companyId: company.id,
      title: parsed.data.title,
      slug: `${slug}-${id.slice(0, 8)}`,
      description: parsed.data.description || null,
      categoryId: parsed.data.categoryId || null,
      priceMin: parsed.data.priceMin,
      priceMax: parsed.data.priceMax,
      moq: parsed.data.moq,
      moqUnit: parsed.data.moqUnit,
      leadTime: parsed.data.leadTime || null,
      countryOfOrigin: parsed.data.countryOfOrigin || null,
      specifications: parsed.data.specifications ? JSON.stringify(parsed.data.specifications) : null,
      tags: parsed.data.tags ? JSON.stringify(parsed.data.tags) : null,
      status: "pending",
    }).run();

    const product = db.select().from(products).where(eq(products.id, id)).get();
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("Create product error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
