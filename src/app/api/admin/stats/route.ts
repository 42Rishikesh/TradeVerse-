import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users, products, companies, rfqs, orders } from "@/lib/db/schema";
import { getAuthUser } from "@/lib/auth";
import { sql, eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser || authUser.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const totalUsers = db.select({ count: sql<number>`count(*)` }).from(users).get()?.count || 0;
    const totalProducts = db.select({ count: sql<number>`count(*)` }).from(products).get()?.count || 0;
    const totalCompanies = db.select({ count: sql<number>`count(*)` }).from(companies).get()?.count || 0;
    const activeRFQs = db.select({ count: sql<number>`count(*)` }).from(rfqs).where(eq(rfqs.status, "open")).get()?.count || 0;
    const totalOrders = db.select({ count: sql<number>`count(*)` }).from(orders).get()?.count || 0;
    const totalRevenue = db.select({ sum: sql<number>`coalesce(sum(total_amount), 0)` }).from(orders).get()?.sum || 0;
    const pendingProducts = db.select({ count: sql<number>`count(*)` }).from(products).where(eq(products.status, "pending")).get()?.count || 0;
    const pendingVerifications = db.select({ count: sql<number>`count(*)` }).from(companies).where(eq(companies.isVerified, false)).get()?.count || 0;

    const recentUsers = db.select({
      id: users.id, email: users.email, firstName: users.firstName,
      lastName: users.lastName, role: users.role, company: users.company, createdAt: users.createdAt,
    }).from(users).orderBy(desc(users.createdAt)).limit(10).all();

    const recentOrders = db.select().from(orders).orderBy(desc(orders.createdAt)).limit(10).all();

    return NextResponse.json({
      stats: {
        totalUsers, totalProducts, totalCompanies, activeRFQs,
        totalOrders, totalRevenue, pendingProducts, pendingVerifications,
      },
      recentUsers,
      recentOrders,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
