// @vitest-environment node
import { describe, it, expect } from "vitest";
import {
  createOtpChallenge,
  verifyOtpChallenge,
  verifyOtpProofToken,
} from "@/lib/otp";

describe("OTP Challenge & Verification", () => {
  it("creates and verifies a 6-digit email OTP challenge", async () => {
    const challenge = await createOtpChallenge({
      target: "Buyer@Example.com",
      channel: "email",
      purpose: "register",
    });

    expect(challenge.code).toMatch(/^\d{6}$/);
    expect(challenge.otpToken.length).toBeGreaterThan(20);

    const verified = await verifyOtpChallenge({
      target: "buyer@example.com",
      channel: "email",
      purpose: "register",
      code: challenge.code,
      otpToken: challenge.otpToken,
    });

    expect(verified).not.toBeNull();
    expect(verified?.verified).toBe(true);

    const proofOk = await verifyOtpProofToken({
      token: verified!.verificationToken,
      target: "buyer@example.com",
      channel: "email",
      purpose: "register",
    });
    expect(proofOk).toBe(true);
  });

  it("rejects wrong OTP code and mismatched purpose/channel", async () => {
    const challenge = await createOtpChallenge({
      target: "+91 90004 00701",
      channel: "phone",
      purpose: "register",
    });

    const wrongCode = await verifyOtpChallenge({
      target: "+919000400701",
      channel: "phone",
      purpose: "register",
      code: "000000",
      otpToken: challenge.otpToken,
    });
    expect(wrongCode).toBeNull();

    const validMobile = await verifyOtpChallenge({
      target: "+919000400701",
      channel: "phone",
      purpose: "register",
      code: challenge.code,
      otpToken: challenge.otpToken,
    });
    expect(validMobile?.verified).toBe(true);

    const wrongPurpose = await verifyOtpProofToken({
      token: validMobile!.verificationToken,
      target: "+919000400701",
      channel: "phone",
      purpose: "forgot-password",
    });
    expect(wrongPurpose).toBe(false);
  });
});
