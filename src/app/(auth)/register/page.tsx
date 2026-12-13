"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  User,
  Building2,
  Globe,
  ArrowRight,
  Check,
  CheckCircle2,
  ShoppingBag,
  Store,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/auth-store";

interface OtpChannelState {
  otpToken: string;
  code: string;
  demoOtp: string;
  sent: boolean;
  sending: boolean;
  verifying: boolean;
  verified: boolean;
  verificationToken: string;
  error: string;
}

const initialOtpState: OtpChannelState = {
  otpToken: "",
  code: "",
  demoOtp: "",
  sent: false,
  sending: false,
  verifying: false,
  verified: false,
  verificationToken: "",
  error: "",
};

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuthStore();
  const [step, setStep] = useState(1);
  const [accountType, setAccountType] = useState<"buyer" | "supplier" | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    company: "",
    country: "",
    agreeTerms: false,
  });

  const [emailOtp, setEmailOtp] = useState<OtpChannelState>(initialOtpState);
  const [phoneOtp, setPhoneOtp] = useState<OtpChannelState>(initialOtpState);

  const updateForm = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "email") setEmailOtp(initialOtpState);
    if (field === "phone") setPhoneOtp(initialOtpState);
  };

  const sendOtp = async (channel: "email" | "phone") => {
    const target = channel === "email" ? formData.email.trim() : formData.phone.trim();
    const setState = channel === "email" ? setEmailOtp : setPhoneOtp;

    setState((prev) => ({ ...prev, sending: true, error: "" }));
    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, channel, purpose: "register" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setState((prev) => ({
          ...prev,
          sending: false,
          error: data.error || "Failed to send OTP",
        }));
        return;
      }
      setState((prev) => ({
        ...prev,
        sending: false,
        sent: true,
        verified: false,
        verificationToken: "",
        code: "",
        otpToken: data.otpToken,
        demoOtp: data.demoOtp || "",
        error: "",
      }));
    } catch {
      setState((prev) => ({ ...prev, sending: false, error: "Network error sending OTP" }));
    }
  };

  const verifyOtp = async (channel: "email" | "phone") => {
    const target = channel === "email" ? formData.email.trim() : formData.phone.trim();
    const state = channel === "email" ? emailOtp : phoneOtp;
    const setState = channel === "email" ? setEmailOtp : setPhoneOtp;

    setState((prev) => ({ ...prev, verifying: true, error: "" }));
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target,
          channel,
          purpose: "register",
          code: state.code.trim(),
          otpToken: state.otpToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setState((prev) => ({
          ...prev,
          verifying: false,
          error: data.error || "Invalid OTP code",
        }));
        return;
      }
      setState((prev) => ({
        ...prev,
        verifying: false,
        verified: true,
        verificationToken: data.verificationToken,
        error: "",
      }));
    } catch {
      setState((prev) => ({ ...prev, verifying: false, error: "Network error verifying OTP" }));
    }
  };

  const handleContinueToReview = () => {
    setError("");
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setError("First name and last name are required.");
      return;
    }
    if (!emailOtp.verified || !phoneOtp.verified) {
      setError("Please verify both your Email ID and Mobile No. with OTP before continuing.");
      return;
    }
    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setStep(3);
  };

  const handleRegister = async () => {
    if (!accountType) return;
    setError("");
    setLoading(true);

    const result = await register({
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      password: formData.password,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      role: accountType,
      company: formData.company,
      country: formData.country,
      emailVerificationToken: emailOtp.verificationToken,
      phoneVerificationToken: phoneOtp.verificationToken,
    });

    setLoading(false);
    if (result.success) {
      router.push(accountType === "supplier" ? "/supplier" : "/buyer");
    } else {
      setError(result.error || "Registration failed");
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div className="lg:hidden text-center mb-8">
        <h1 className="text-2xl font-bold text-foreground">Trade<span className="text-primary">Verse</span></h1>
      </div>

      <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors",
                  s < step ? "bg-green-500 text-white" : s === step ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                )}
              >
                {s < step ? <Check className="h-4 w-4" /> : s}
              </div>
              {s < 3 && <div className={cn("w-8 h-0.5 rounded", s < step ? "bg-green-500" : "bg-muted")} />}
            </div>
          ))}
        </div>

        {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">{error}</div>}

        {/* Step 1: Account Type */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">Create Account</h2>
              <p className="text-sm text-muted-foreground mt-1">Choose your account type</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                type="button"
                onClick={() => setAccountType("buyer")}
                className={cn(
                  "p-5 rounded-xl border-2 text-center transition-all hover:shadow-md",
                  accountType === "buyer" ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"
                )}
              >
                <ShoppingBag className={cn("h-8 w-8 mx-auto mb-2", accountType === "buyer" ? "text-primary" : "text-muted-foreground")} />
                <h3 className="font-semibold text-foreground">Buyer</h3>
                <p className="text-xs text-muted-foreground mt-1">Source products &amp; get quotes</p>
              </button>
              <button
                type="button"
                onClick={() => setAccountType("supplier")}
                className={cn(
                  "p-5 rounded-xl border-2 text-center transition-all hover:shadow-md",
                  accountType === "supplier" ? "border-orange-500 bg-orange-50" : "border-border hover:border-orange-300"
                )}
              >
                <Store className={cn("h-8 w-8 mx-auto mb-2", accountType === "supplier" ? "text-orange-500" : "text-muted-foreground")} />
                <h3 className="font-semibold text-foreground">Supplier</h3>
                <p className="text-xs text-muted-foreground mt-1">List products &amp; find buyers</p>
              </button>
            </div>
            <button
              type="button"
              onClick={() => accountType && setStep(2)}
              disabled={!accountType}
              className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}

        {/* Step 2: Details & Email / Mobile OTP Verification */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">Your Details</h2>
              <p className="text-sm text-muted-foreground mt-1">Verify your email ID and mobile no. via OTP</p>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-foreground">First Name</label>
                  <div className="relative mt-1.5">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => updateForm("firstName", e.target.value)}
                      placeholder="John"
                      className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Last Name</label>
                  <div className="relative mt-1.5">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => updateForm("lastName", e.target.value)}
                      placeholder="Doe"
                      className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              </div>

              {/* Email + Email OTP Verification */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground">Email ID</label>
                  {emailOtp.verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Email Verified
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateForm("email", e.target.value)}
                      placeholder="you@company.com"
                      className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  {!emailOtp.verified && (
                    <button
                      type="button"
                      onClick={() => sendOtp("email")}
                      disabled={emailOtp.sending || !formData.email.trim()}
                      className="px-3.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold whitespace-nowrap transition-colors disabled:opacity-50"
                    >
                      {emailOtp.sending ? "Sending..." : emailOtp.sent ? "Resend OTP" : "Send OTP"}
                    </button>
                  )}
                </div>

                {emailOtp.sent && !emailOtp.verified && (
                  <div className="p-3 rounded-xl bg-muted/40 border border-border space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={emailOtp.code}
                        onChange={(e) => setEmailOtp((p) => ({ ...p, code: e.target.value.replace(/\D/g, "") }))}
                        placeholder="Enter 6-digit Email OTP"
                        aria-label="Email OTP code"
                        className="flex-1 px-3 py-2 bg-white border border-border rounded-lg text-sm tracking-widest outline-none focus:border-primary"
                      />
                      <button
                        type="button"
                        onClick={() => verifyOtp("email")}
                        disabled={emailOtp.verifying || emailOtp.code.length !== 6}
                        className="px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90 disabled:opacity-50"
                      >
                        {emailOtp.verifying ? "Verifying..." : "Verify"}
                      </button>
                    </div>
                    {emailOtp.demoOtp && (
                      <p className="text-[11px] text-blue-700">
                        Demo Email OTP: <strong className="font-mono">{emailOtp.demoOtp}</strong>
                      </p>
                    )}
                    {emailOtp.error && <p className="text-[11px] text-red-600">{emailOtp.error}</p>}
                  </div>
                )}
                {!emailOtp.sent && emailOtp.error && (
                  <p className="text-xs text-red-600">{emailOtp.error}</p>
                )}
              </div>

              {/* Mobile No. + Mobile OTP Verification */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground">Mobile No.</label>
                  {phoneOtp.verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Mobile Verified
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateForm("phone", e.target.value)}
                      placeholder="+91 90004 00701"
                      className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  {!phoneOtp.verified && (
                    <button
                      type="button"
                      onClick={() => sendOtp("phone")}
                      disabled={phoneOtp.sending || !formData.phone.trim()}
                      className="px-3.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold whitespace-nowrap transition-colors disabled:opacity-50"
                    >
                      {phoneOtp.sending ? "Sending..." : phoneOtp.sent ? "Resend OTP" : "Send OTP"}
                    </button>
                  )}
                </div>

                {phoneOtp.sent && !phoneOtp.verified && (
                  <div className="p-3 rounded-xl bg-muted/40 border border-border space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={phoneOtp.code}
                        onChange={(e) => setPhoneOtp((p) => ({ ...p, code: e.target.value.replace(/\D/g, "") }))}
                        placeholder="Enter 6-digit Mobile OTP"
                        aria-label="Mobile OTP code"
                        className="flex-1 px-3 py-2 bg-white border border-border rounded-lg text-sm tracking-widest outline-none focus:border-primary"
                      />
                      <button
                        type="button"
                        onClick={() => verifyOtp("phone")}
                        disabled={phoneOtp.verifying || phoneOtp.code.length !== 6}
                        className="px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90 disabled:opacity-50"
                      >
                        {phoneOtp.verifying ? "Verifying..." : "Verify"}
                      </button>
                    </div>
                    {phoneOtp.demoOtp && (
                      <p className="text-[11px] text-blue-700">
                        Demo Mobile OTP: <strong className="font-mono">{phoneOtp.demoOtp}</strong>
                      </p>
                    )}
                    {phoneOtp.error && <p className="text-[11px] text-red-600">{phoneOtp.error}</p>}
                  </div>
                )}
                {!phoneOtp.sent && phoneOtp.error && (
                  <p className="text-xs text-red-600">{phoneOtp.error}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Password</label>
                <div className="relative mt-1.5">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => updateForm("password", e.target.value)}
                    placeholder="Min 8 characters"
                    className="w-full pl-10 pr-10 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Company Name</label>
                <div className="relative mt-1.5">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => updateForm("company", e.target.value)}
                    placeholder="Your Company Ltd."
                    className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Country</label>
                <div className="relative mt-1.5">
                  <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <select
                    value={formData.country}
                    onChange={(e) => updateForm("country", e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary appearance-none bg-white"
                  >
                    <option value="">Select country</option>
                    <option value="US">United States</option>
                    <option value="CN">China</option>
                    <option value="IN">India</option>
                    <option value="DE">Germany</option>
                    <option value="AE">UAE</option>
                    <option value="GB">United Kingdom</option>
                    <option value="TR">Turkey</option>
                    <option value="JP">Japan</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border border-border rounded-xl font-semibold text-sm hover:bg-muted transition-colors"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleContinueToReview}
                  className="flex-1 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  Continue <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">Almost There!</h2>
              <p className="text-sm text-muted-foreground mt-1">Review and confirm</p>
            </div>
            <div className="bg-muted/50 rounded-xl p-4 space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Account Type</span>
                <span className="font-medium capitalize">{accountType}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Name</span>
                <span className="font-medium">{formData.firstName} {formData.lastName}</span>
              </div>
              <div className="flex justify-between text-sm items-center">
                <span className="text-muted-foreground">Email</span>
                <span className="font-medium inline-flex items-center gap-1.5">
                  {formData.email || "—"}
                  {emailOtp.verified && <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />}
                </span>
              </div>
              <div className="flex justify-between text-sm items-center">
                <span className="text-muted-foreground">Mobile No.</span>
                <span className="font-medium inline-flex items-center gap-1.5">
                  {formData.phone || "—"}
                  {phoneOtp.verified && <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Company</span>
                <span className="font-medium">{formData.company || "—"}</span>
              </div>
            </div>
            <label className="flex items-start gap-2.5 mb-6 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.agreeTerms}
                onChange={(e) => updateForm("agreeTerms", e.target.checked)}
                className="w-4 h-4 rounded border-border text-primary mt-0.5"
              />
              <span className="text-sm text-muted-foreground">
                I agree to the <Link href="/terms" className="text-primary underline">Terms of Service</Link> and <Link href="/privacy" className="text-primary underline">Privacy Policy</Link>
              </span>
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 py-3 border border-border rounded-xl font-semibold text-sm hover:bg-muted transition-colors"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleRegister}
                disabled={loading || !formData.agreeTerms}
                className="flex-1 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-70"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><span>Create Account</span> <ArrowRight className="h-4 w-4" /></>}
              </button>
            </div>
          </motion.div>
        )}

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-semibold hover:text-primary/80">Sign In</Link>
        </p>
      </div>
    </motion.div>
  );
}
