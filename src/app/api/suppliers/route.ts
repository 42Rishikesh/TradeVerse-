import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { companies, products } from "@/lib/db/schema";
import { like, desc, and, eq, sql } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const country = searchParams.get("country") || "";
    const verified = searchParams.get("verified");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const offset = (page - 1) * limit;

    const conditions = [];
    if (search) conditions.push(like(companies.name, `%${search}%`));
    if (country) conditions.push(eq(companies.country, country));
    if (verified === "true") conditions.push(eq(companies.isVerified, true));

    const where = conditions.length > 0 ? and(...conditions) : undefined;

    const items = db.select().from(companies)
      .where(where)
      .orderBy(desc(companies.rating))
      .limit(limit).offset(offset).all();

    const countResult = db.select({ count: sql<number>`count(*)` }).from(companies).where(where).get();

    return NextResponse.json({
      suppliers: items,
      pagination: { page, limit, total: countResult?.count || 0, totalPages: Math.ceil((countResult?.count || 0) / limit) },
    });
  } catch (error) {
    console.error("List suppliers error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
