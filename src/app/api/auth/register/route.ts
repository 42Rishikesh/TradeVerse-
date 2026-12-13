import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { registerSchema } from "@/lib/validations";
import { hashPassword, signToken, generateId } from "@/lib/auth";
import { verifyOtpProofToken } from "@/lib/otp";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const {
      email,
      phone,
      password,
      firstName,
      lastName,
      role,
      company,
      country,
      emailVerificationToken,
      phoneVerificationToken,
    } = parsed.data;
    const normalizedPhone = phone?.trim() ? phone.replace(/[^\d+]/g, "") : null;

    if (emailVerificationToken) {
      const ok = await verifyOtpProofToken({
        token: emailVerificationToken,
        target: email,
        channel: "email",
        purpose: "register",
      });
      if (!ok) {
        return NextResponse.json({ error: "Email OTP verification is invalid or expired" }, { status: 400 });
      }
    }

    if (phoneVerificationToken && normalizedPhone) {
      const ok = await verifyOtpProofToken({
        token: phoneVerificationToken,
        target: normalizedPhone,
        channel: "phone",
        purpose: "register",
      });
      if (!ok) {
        return NextResponse.json({ error: "Mobile OTP verification is invalid or expired" }, { status: 400 });
      }
    }

    // Check if user exists
    const existing = db.select().from(users).where(eq(users.email, email)).get();
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const id = generateId();
    const passwordHash = hashPassword(password);

    db.insert(users).values({
      id, email, phone: normalizedPhone, passwordHash, firstName, lastName, role,
      company: company || null, country: country || null,
    }).run();

    const token = await signToken({ userId: id, email, role });

    const response = NextResponse.json({
      user: { id, email, phone: normalizedPhone, firstName, lastName, role, company, country },
      token,
    }, { status: 201 });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
