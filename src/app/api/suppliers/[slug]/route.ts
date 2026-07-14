import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { companies, products } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const company = db.select().from(companies).where(eq(companies.slug, slug)).get();
    if (!company) {
      return NextResponse.json({ error: "Supplier not found" }, { status: 404 });
    }

    const companyProducts = db.select().from(products)
      .where(eq(products.companyId, company.id))
      .limit(20).all();

    return NextResponse.json({
      supplier: {
        ...company,
        mainProducts: company.mainProducts ? JSON.parse(company.mainProducts) : [],
        mainMarkets: company.mainMarkets ? JSON.parse(company.mainMarkets) : [],
        certifications: company.certifications ? JSON.parse(company.certifications) : [],
      },
      products: companyProducts,
    });
  } catch (error) {
    console.error("Get supplier error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
