"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Mail, ArrowLeft, CheckCircle, CheckCircle2, Send, Loader2, ShieldCheck } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [otpToken, setOtpToken] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [demoOtp, setDemoOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [verificationToken, setVerificationToken] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: email.trim(),
          channel: "email",
          purpose: "forgot-password",
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpToken(data.otpToken);
        setDemoOtp(data.demoOtp || "");
        setOtpCode("");
        setOtpSent(true);
        setOtpVerified(false);
        setVerificationToken("");
      } else {
        setError(data.error || "Failed to send OTP");
      }
    } catch {
      setError("Network error");
    }
    setLoading(false);
  };

  const handleConfirmOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: email.trim(),
          channel: "email",
          purpose: "forgot-password",
          code: otpCode.trim(),
          otpToken,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpVerified(true);
        setVerificationToken(data.verificationToken);
      } else {
        setError(data.error || "Invalid OTP code");
      }
    } catch {
      setError("Network error");
    }
    setLoading(false);
  };

  const handleSendResetLink = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), verificationToken }),
      });
      if (res.ok) setSubmitted(true);
      else {
        const data = await res.json();
        setError(data.error || "Something went wrong");
      }
    } catch {
      setError("Network error");
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div className="lg:hidden text-center mb-8">
        <h1 className="text-2xl font-bold text-foreground">Trade<span className="text-primary">Verse</span></h1>
      </div>

      <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
        {submitted ? (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Check Your Email</h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto">
              OTP confirmed! We&apos;ve sent a password reset link to <strong className="text-foreground">{email}</strong>. Check your inbox and follow the instructions.
            </p>
            <Link href="/login" className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-primary hover:text-primary/80">
              <ArrowLeft className="h-4 w-4" /> Back to Sign In
            </Link>
          </motion.div>
        ) : (
          <>
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Mail className="h-7 w-7 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Forgot Password?</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {!otpSent
                  ? "Enter your email to receive a 6-digit verification OTP"
                  : !otpVerified
                  ? "Confirm the 6-digit OTP sent to your email before sending reset link"
                  : "OTP confirmed — you can now send your password reset link"}
              </p>
            </div>

            {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">{error}</div>}

            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Email Address</label>
                  <div className="relative mt-1.5">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-70"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><ShieldCheck className="h-4 w-4" /> Send OTP</>}
                </button>
              </form>
            ) : !otpVerified ? (
              <form onSubmit={handleConfirmOtp} className="space-y-4">
                <div className="p-3 rounded-xl bg-muted/40 border border-border text-xs text-muted-foreground flex items-center justify-between gap-2">
                  <span className="truncate">Email: <strong className="text-foreground">{email}</strong></span>
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setError("");
                    }}
                    className="text-primary font-medium hover:underline shrink-0"
                  >
                    Change
                  </button>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground">6-Digit OTP Confirmation</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter 6-digit OTP"
                    required
                    className="mt-1.5 w-full px-4 py-2.5 border border-border rounded-xl text-sm tracking-widest outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                  {demoOtp && (
                    <p className="text-xs text-blue-700 mt-1.5">
                      Demo OTP: <strong className="font-mono">{demoOtp}</strong>
                    </p>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={loading}
                    className="px-4 py-3 border border-border rounded-xl text-sm font-semibold hover:bg-muted transition-colors"
                  >
                    Resend
                  </button>
                  <button
                    type="submit"
                    disabled={loading || otpCode.length !== 6}
                    className="flex-1 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-70"
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><ShieldCheck className="h-4 w-4" /> Confirm OTP</>}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-sm text-emerald-700">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>
                    OTP verified for <strong>{email}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleSendResetLink}
                  disabled={loading}
                  className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-70"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Send className="h-4 w-4" /> Send Reset Link</>}
                </button>
              </div>
            )}

            <div className="text-center mt-6">
              <Link href="/login" className="text-sm text-muted-foreground hover:text-primary flex items-center justify-center gap-1">
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
              </Link>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
