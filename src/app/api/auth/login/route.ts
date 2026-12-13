import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { loginSchema } from "@/lib/validations";
import { verifyPassword, signToken } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { email, phone, password } = parsed.data;

    let user;
    if (email) {
      user = db.select().from(users).where(eq(users.email, email)).get();
    } else if (phone) {
      const normalizedInput = phone.replace(/[^\d+]/g, "");
      const digitsOnly = phone.replace(/\D/g, "");
      const allUsers = db.select().from(users).all();
      user = allUsers.find((u) => {
        if (!u.phone) return false;
        const storedNorm = u.phone.replace(/[^\d+]/g, "");
        const storedDigits = u.phone.replace(/\D/g, "");
        return (
          storedNorm === normalizedInput ||
          (digitsOnly.length >= 10 && storedDigits.endsWith(digitsOnly.slice(-10)))
        );
      });
    }

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials or password" }, { status: 401 });
    }

    if (!user.isActive) {
      return NextResponse.json({ error: "Account has been deactivated" }, { status: 403 });
    }

    if (!verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "Invalid credentials or password" }, { status: 401 });
    }

    const token = await signToken({ userId: user.id, email: user.email, role: user.role });

    const response = NextResponse.json({
      user: {
        id: user.id, email: user.email, phone: user.phone, firstName: user.firstName,
        lastName: user.lastName, role: user.role, company: user.company,
        country: user.country, avatar: user.avatar,
      },
      token,
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
