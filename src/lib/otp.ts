import { SignJWT, jwtVerify } from "jose";

const OTP_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "tradeverse-dev-secret-key-change-in-production"
);

export type OtpChannel = "email" | "phone";
export type OtpPurpose = "register" | "forgot-password";

export function normalizeOtpTarget(target: string, channel: OtpChannel): string {
  if (channel === "email") {
    return target.trim().toLowerCase();
  }
  return target.replace(/[^\d+]/g, "");
}

async function hashOtpCode(code: string, normalizedTarget: string, purpose: OtpPurpose): Promise<string> {
  const data = new TextEncoder().encode(`${code}:${normalizedTarget}:${purpose}`);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function generateSixDigitOtp(): string {
  const array = new Uint32Array(1);
  globalThis.crypto.getRandomValues(array);
  return String(100000 + (array[0] % 900000));
}

export async function createOtpChallenge(params: {
  target: string;
  channel: OtpChannel;
  purpose: OtpPurpose;
}): Promise<{ code: string; otpToken: string; expiresInSeconds: number }> {
  const normalizedTarget = normalizeOtpTarget(params.target, params.channel);
  const code = generateSixDigitOtp();
  const codeHash = await hashOtpCode(code, normalizedTarget, params.purpose);
  const expiresInSeconds = 300;

  const otpToken = await new SignJWT({
    kind: "otp-challenge",
    target: normalizedTarget,
    channel: params.channel,
    purpose: params.purpose,
    codeHash,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${expiresInSeconds}s`)
    .sign(OTP_SECRET);

  return { code, otpToken, expiresInSeconds };
}

export async function verifyOtpChallenge(params: {
  target: string;
  channel: OtpChannel;
  purpose: OtpPurpose;
  code: string;
  otpToken: string;
}): Promise<{ verified: true; verificationToken: string } | null> {
  try {
    const { payload } = await jwtVerify(params.otpToken, OTP_SECRET);
    const normalizedTarget = normalizeOtpTarget(params.target, params.channel);
    if (
      payload.kind !== "otp-challenge" ||
      payload.target !== normalizedTarget ||
      payload.channel !== params.channel ||
      payload.purpose !== params.purpose
    ) {
      return null;
    }

    const expectedHash = await hashOtpCode(params.code.trim(), normalizedTarget, params.purpose);
    if (expectedHash !== payload.codeHash) {
      return null;
    }

    const verificationToken = await new SignJWT({
      kind: "otp-verified",
      target: normalizedTarget,
      channel: params.channel,
      purpose: params.purpose,
      verified: true,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("15m")
      .sign(OTP_SECRET);

    return { verified: true, verificationToken };
  } catch {
    return null;
  }
}

export async function verifyOtpProofToken(params: {
  token: string;
  target: string;
  channel: OtpChannel;
  purpose: OtpPurpose;
}): Promise<boolean> {
  try {
    const { payload } = await jwtVerify(params.token, OTP_SECRET);
    const normalizedTarget = normalizeOtpTarget(params.target, params.channel);
    return (
      payload.kind === "otp-verified" &&
      payload.verified === true &&
      payload.target === normalizedTarget &&
      payload.channel === params.channel &&
      payload.purpose === params.purpose
    );
  } catch {
    return false;
  }
}
