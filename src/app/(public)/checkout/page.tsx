"use client";

import { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  CreditCard, Truck, Shield, Check, ChevronRight, ArrowLeft,
  Loader2, MapPin, Building2, Globe, Lock, Package, Receipt,
  Banknote, Wallet, CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/auth-store";

const STEPS = [
  { id: 1, label: "Shipping", icon: Truck },
  { id: 2, label: "Payment", icon: CreditCard },
  { id: 3, label: "Review", icon: Receipt },
];

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <div className="text-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" /><p className="text-sm text-muted-foreground">Loading checkout...</p></div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}

function CheckoutContent() {
  const router = useRouter();
  const params = useSearchParams();
  const { user } = useAuthStore();
  const [step, setStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState("");

  // Order details from URL params or defaults
  const product = {
    title: params.get("product") || "Sample Product",
    quantity: parseInt(params.get("qty") || "100"),
    unitPrice: parseFloat(params.get("price") || "25.00"),
  };

  const subtotal = product.quantity * product.unitPrice;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const shipping = subtotal > 500 ? 0 : 29.99;
  const total = subtotal + tax + shipping;

  // Shipping form
  const [shipping_info, setShippingInfo] = useState({
    fullName: user ? `${user.firstName} ${user.lastName}` : "",
    company: user?.company || "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone: "",
  });

  // Payment form
  const [payment, setPayment] = useState({
    method: "card" as "card" | "wire" | "paypal",
    cardNumber: "",
    expiry: "",
    cvv: "",
    nameOnCard: "",
  });

  const handleCheckout = async () => {
    setProcessing(true);
    setError("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productTitle: product.title,
          quantity: product.quantity,
          unitPrice: product.unitPrice,
          paymentMethod: payment.method,
          shippingAddress: `${shipping_info.address}, ${shipping_info.city}, ${shipping_info.state} ${shipping_info.zip}, ${shipping_info.country}`,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");

      setOrderId(data.order?.id || "");
      setOrderComplete(true);
    } catch (err: any) {
      setError(err.message);
    }
    setProcessing(false);
  };

  // Order success view
  if (orderComplete) {
    return (
      <main className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl border border-border shadow-lg p-8 max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="h-10 w-10 text-green-600" />
          </motion.div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-4">
            Your order has been placed successfully. We'll send you a confirmation email shortly.
          </p>
          <div className="bg-muted/50 rounded-xl p-4 mb-6 text-left">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Order ID</span>
              <span className="font-mono font-medium text-foreground">{orderId.slice(0, 12)}...</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Product</span>
              <span className="font-medium text-foreground">{product.title}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Quantity</span>
              <span className="font-medium text-foreground">{product.quantity}</span>
            </div>
            <div className="flex justify-between text-sm pt-2 border-t border-border">
              <span className="font-semibold text-foreground">Total Paid</span>
              <span className="font-bold text-primary">${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/buyer" className="flex-1 py-3 border border-border rounded-xl font-medium text-sm hover:bg-muted transition-colors text-center">
              My Orders
            </Link>
            <Link href="/products" className="flex-1 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors text-center">
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-muted/30 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => router.back()} className="p-2 hover:bg-white rounded-lg border border-border">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Checkout</h1>
          <div className="ml-auto flex items-center gap-1.5 text-sm text-green-600">
            <Shield className="h-4 w-4" />
            <span className="font-medium">Secure Checkout</span>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-8 gap-1">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <button
                onClick={() => step > s.id && setStep(s.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                  step === s.id ? "bg-primary text-white shadow-lg shadow-primary/20" :
                  step > s.id ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"
                )}
              >
                {step > s.id ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < STEPS.length - 1 && (
                <ChevronRight className="h-4 w-4 text-muted-foreground mx-1" />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl border border-border p-6"
                >
                  <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <Truck className="h-5 w-5 text-primary" /> Shipping Details
                  </h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Full Name *</label>
                        <input
                          type="text" value={shipping_info.fullName}
                          onChange={(e) => setShippingInfo({ ...shipping_info, fullName: e.target.value })}
                          className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground">Company</label>
                        <input
                          type="text" value={shipping_info.company}
                          onChange={(e) => setShippingInfo({ ...shipping_info, company: e.target.value })}
                          className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Street Address *</label>
                      <input
                        type="text" value={shipping_info.address}
                        onChange={(e) => setShippingInfo({ ...shipping_info, address: e.target.value })}
                        placeholder="123 Business Ave, Suite 100"
                        className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                      />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className="col-span-2 sm:col-span-1">
                        <label className="text-sm font-medium text-foreground">City *</label>
                        <input type="text" value={shipping_info.city} onChange={(e) => setShippingInfo({ ...shipping_info, city: e.target.value })} className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground">State</label>
                        <input type="text" value={shipping_info.state} onChange={(e) => setShippingInfo({ ...shipping_info, state: e.target.value })} className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground">ZIP</label>
                        <input type="text" value={shipping_info.zip} onChange={(e) => setShippingInfo({ ...shipping_info, zip: e.target.value })} className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" />
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <label className="text-sm font-medium text-foreground">Country *</label>
                        <input type="text" value={shipping_info.country} onChange={(e) => setShippingInfo({ ...shipping_info, country: e.target.value })} className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Phone</label>
                      <input type="tel" value={shipping_info.phone} onChange={(e) => setShippingInfo({ ...shipping_info, phone: e.target.value })} placeholder="+1 (555) 123-4567" className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" />
                    </div>
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    className="mt-6 w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    Continue to Payment <ChevronRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl border border-border p-6"
                >
                  <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" /> Payment Method
                  </h2>

                  {/* Payment method tabs */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {[
                      { id: "card" as const, label: "Credit Card", icon: CreditCard },
                      { id: "wire" as const, label: "Wire Transfer", icon: Banknote },
                      { id: "paypal" as const, label: "PayPal", icon: Wallet },
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setPayment({ ...payment, method: m.id })}
                        className={cn(
                          "p-3 rounded-xl border-2 text-sm font-medium transition-all flex flex-col items-center gap-2",
                          payment.method === m.id
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border text-muted-foreground hover:border-primary/30"
                        )}
                      >
                        <m.icon className="h-5 w-5" />
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {payment.method === "card" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Card Number</label>
                        <div className="relative mt-1.5">
                          <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <input
                            type="text" maxLength={19}
                            value={payment.cardNumber}
                            onChange={(e) => {
                              const v = e.target.value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
                              setPayment({ ...payment, cardNumber: v });
                            }}
                            placeholder="4242 4242 4242 4242"
                            className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary font-mono"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-1">
                          <label className="text-sm font-medium text-foreground">Expiry</label>
                          <input type="text" maxLength={5} placeholder="MM/YY" value={payment.expiry}
                            onChange={(e) => {
                              let v = e.target.value.replace(/\D/g, "");
                              if (v.length >= 2) v = v.slice(0, 2) + "/" + v.slice(2);
                              setPayment({ ...payment, expiry: v });
                            }}
                            className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary font-mono"
                          />
                        </div>
                        <div className="col-span-1">
                          <label className="text-sm font-medium text-foreground">CVV</label>
                          <div className="relative mt-1.5">
                            <input type="password" maxLength={4} placeholder="•••" value={payment.cvv}
                              onChange={(e) => setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, "") })}
                              className="w-full px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary font-mono"
                            />
                            <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                          </div>
                        </div>
                        <div className="col-span-1">
                          <label className="text-sm font-medium text-foreground">Name</label>
                          <input type="text" placeholder="J. Smith" value={payment.nameOnCard}
                            onChange={(e) => setPayment({ ...payment, nameOnCard: e.target.value })}
                            className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {payment.method === "wire" && (
                    <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-800">
                      <p className="font-semibold mb-2">Wire Transfer Details</p>
                      <p>Bank: TradeVerse International Bank</p>
                      <p>Account: 1234-5678-9012</p>
                      <p>SWIFT: TRVS1234</p>
                      <p className="mt-2 text-xs">Please include your order ID as the payment reference. Orders will be confirmed within 2-3 business days.</p>
                    </div>
                  )}

                  {payment.method === "paypal" && (
                    <div className="bg-yellow-50 rounded-xl p-4 text-sm text-yellow-800 text-center">
                      <p className="font-semibold mb-1">PayPal Checkout</p>
                      <p className="text-xs">You'll be redirected to PayPal to complete your payment securely.</p>
                    </div>
                  )}

                  <div className="flex gap-3 mt-6">
                    <button onClick={() => setStep(1)} className="px-6 py-3 border border-border rounded-xl font-medium text-sm hover:bg-muted transition-colors">
                      Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="flex-1 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      Review Order <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl border border-border p-6"
                >
                  <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <Receipt className="h-5 w-5 text-primary" /> Order Review
                  </h2>

                  {/* Shipping Summary */}
                  <div className="border border-border rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" /> Shipping To
                      </h3>
                      <button onClick={() => setStep(1)} className="text-xs text-primary font-medium">Edit</button>
                    </div>
                    <p className="text-sm text-muted-foreground">{shipping_info.fullName}</p>
                    <p className="text-sm text-muted-foreground">{shipping_info.address}, {shipping_info.city}</p>
                    <p className="text-sm text-muted-foreground">{shipping_info.state} {shipping_info.zip}, {shipping_info.country}</p>
                  </div>

                  {/* Payment Summary */}
                  <div className="border border-border rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-primary" /> Payment
                      </h3>
                      <button onClick={() => setStep(2)} className="text-xs text-primary font-medium">Edit</button>
                    </div>
                    <p className="text-sm text-muted-foreground capitalize">
                      {payment.method === "card" ? `Card ending in ${payment.cardNumber.slice(-4) || "****"}` : payment.method === "wire" ? "Wire Transfer" : "PayPal"}
                    </p>
                  </div>

                  {/* Product Summary */}
                  <div className="border border-border rounded-xl p-4 mb-6">
                    <h3 className="font-semibold text-foreground text-sm flex items-center gap-2 mb-2">
                      <Package className="h-4 w-4 text-primary" /> Items
                    </h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">{product.title}</p>
                        <p className="text-xs text-muted-foreground">Qty: {product.quantity} × ${product.unitPrice.toFixed(2)}</p>
                      </div>
                      <p className="font-semibold text-foreground">${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
                    </div>
                  </div>

                  {error && <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 mb-4">{error}</div>}

                  <div className="flex gap-3">
                    <button onClick={() => setStep(2)} className="px-6 py-3 border border-border rounded-xl font-medium text-sm hover:bg-muted transition-colors">
                      Back
                    </button>
                    <button
                      onClick={handleCheckout}
                      disabled={processing}
                      className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-green-600/20"
                    >
                      {processing ? (
                        <><Loader2 className="h-4 w-4 animate-spin" /> Processing...</>
                      ) : (
                        <><Lock className="h-4 w-4" /> Pay ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}</>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-border p-5 sticky top-24">
              <h3 className="font-bold text-foreground mb-4">Order Summary</h3>
              <div className="flex items-start gap-3 pb-4 border-b border-border">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center shrink-0">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{product.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Qty: {product.quantity}</p>
                </div>
              </div>
              <div className="py-4 space-y-2.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (8%)</span>
                  <span className="text-foreground">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-foreground">{shipping === 0 ? <span className="text-green-600 font-medium">Free</span> : `$${shipping.toFixed(2)}`}</span>
                </div>
              </div>
              <div className="flex justify-between pt-3 border-t border-border">
                <span className="font-bold text-foreground">Total</span>
                <span className="font-bold text-lg text-primary">${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-green-600 bg-green-50 rounded-lg px-3 py-2">
                <Shield className="h-3.5 w-3.5" />
                <span>Protected by TradeVerse Buyer Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
