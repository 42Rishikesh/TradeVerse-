import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyOtpChallenge } from "@/lib/otp";

const verifyOtpSchema = z.object({
  target: z.string().min(1),
  channel: z.enum(["email", "phone"]),
  purpose: z.enum(["register", "forgot-password"]),
  code: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit OTP"),
  otpToken: z.string().min(1, "OTP session expired, please resend"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = verifyOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const result = await verifyOtpChallenge(parsed.data);
    if (!result) {
      return NextResponse.json(
        { error: "Invalid or expired OTP code. Please try again." },
        { status: 400 }
      );
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Failed to verify OTP" }, { status: 500 });
  }
}
