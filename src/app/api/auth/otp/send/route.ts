import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createOtpChallenge } from "@/lib/otp";

const sendOtpSchema = z.object({
  target: z.string().min(1, "Target is required"),
  channel: z.enum(["email", "phone"]),
  purpose: z.enum(["register", "forgot-password"]),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = sendOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { target, channel, purpose } = parsed.data;
    if (channel === "email" && !z.string().email().safeParse(target.trim()).success) {
      return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 });
    }
    if (channel === "phone" && !/^\+?[0-9\s\-()]{7,20}$/.test(target.trim())) {
      return NextResponse.json({ error: "Please enter a valid mobile number" }, { status: 400 });
    }

    const { code, otpToken, expiresInSeconds } = await createOtpChallenge({
      target,
      channel,
      purpose,
    });

    console.log(`[TradeVerse OTP] (${purpose} / ${channel}) for ${target}: ${code}`);

    return NextResponse.json({
      sent: true,
      otpToken,
      expiresInSeconds,
      demoOtp: code,
    });
  } catch {
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
