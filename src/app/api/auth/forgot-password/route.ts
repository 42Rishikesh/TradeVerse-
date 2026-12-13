import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { verifyOtpProofToken } from "@/lib/otp";
import { eq } from "drizzle-orm";

// POST /api/auth/forgot-password — Request password reset after OTP confirmation
export async function POST(req: NextRequest) {
  try {
    const { email, verificationToken } = await req.json();
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }
    if (!verificationToken) {
      return NextResponse.json({ error: "Please confirm the OTP sent to your email first" }, { status: 400 });
    }

    const otpValid = await verifyOtpProofToken({
      token: verificationToken,
      target: email,
      channel: "email",
      purpose: "forgot-password",
    });
    if (!otpValid) {
      return NextResponse.json({ error: "OTP confirmation expired or invalid. Please verify again." }, { status: 400 });
    }

    const user = db.select({ id: users.id, email: users.email }).from(users).where(eq(users.email, email)).get();

    // Always return success to prevent email enumeration
    if (!user) {
      return NextResponse.json({ message: "If an account exists with that email, a reset link has been sent." });
    }

    console.log(`[Password Reset] Verified OTP & reset link requested for: ${email}`);

    return NextResponse.json({
      message: "If an account exists with that email, a reset link has been sent.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
