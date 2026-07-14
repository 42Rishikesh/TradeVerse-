"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { MEMBERSHIP_PLANS } from "@/lib/constants";
import { Check, X, ArrowRight, Star, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#0f172a] text-white py-20 text-center relative overflow-hidden">
        <div className="absolute top-10 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="container-wide relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold">
            Simple, Transparent Pricing
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-gray-300 mt-4 max-w-lg mx-auto">
            Choose the plan that fits your business. Upgrade or downgrade anytime.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex items-center justify-center gap-3 mt-8">
            <span className={cn("text-sm font-medium", !annual ? "text-white" : "text-gray-400")}>Monthly</span>
            <button onClick={() => setAnnual(!annual)} className={cn("w-14 h-7 rounded-full transition-colors relative", annual ? "bg-orange-500" : "bg-gray-600")}>
              <span className={cn("absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform shadow-sm", annual && "translate-x-7")} />
            </button>
            <span className={cn("text-sm font-medium", annual ? "text-white" : "text-gray-400")}>Annual</span>
            {annual && <span className="text-xs bg-orange-500/20 text-orange-300 font-semibold px-2.5 py-1 rounded-full">Save 20%</span>}
          </motion.div>
        </div>
      </section>

      {/* Plans */}
      <section className="container-wide py-16 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEMBERSHIP_PLANS.map((plan, index) => {
            const price = annual ? plan.yearlyPrice : plan.monthlyPrice;
            const isPopular = plan.slug === "gold";

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "relative rounded-2xl border-2 p-6 transition-shadow bg-white",
                  isPopular ? "border-orange-500 shadow-xl shadow-orange-500/10 scale-105" : "border-border hover:shadow-lg"
                )}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
                    <Star className="h-3 w-3 fill-white" /> Most Popular
                  </div>
                )}

                <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>

                <div className="mt-5">
                  <span className="text-4xl font-black text-foreground">${price}</span>
                  <span className="text-sm text-muted-foreground">/{annual ? "year" : "month"}</span>
                </div>

                <button className={cn(
                  "w-full py-3 rounded-xl font-semibold text-sm mt-6 transition-colors flex items-center justify-center gap-2",
                  isPopular
                    ? "bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/20"
                    : plan.slug === "free"
                    ? "border border-border hover:bg-muted text-foreground"
                    : "bg-primary hover:bg-primary/90 text-white"
                )}>
                  {plan.slug === "free" ? "Get Started Free" : "Upgrade Now"} <ArrowRight className="h-4 w-4" />
                </button>

                <hr className="my-6 border-border" />

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature.name} className="flex items-start gap-2.5 text-sm">
                      {feature.included ? (
                        <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                      ) : (
                        <X className="h-4 w-4 text-gray-300 shrink-0 mt-0.5" />
                      )}
                      <span className={feature.included ? "text-muted-foreground" : "text-muted-foreground/50 line-through"}>{feature.name}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted/30 py-16">
        <div className="container-wide max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Can I switch plans anytime?", a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and we'll prorate any differences." },
              { q: "Is there a free trial?", a: "Our Free plan is available forever with basic features. For paid plans, we offer a 14-day free trial with full access." },
              { q: "What payment methods do you accept?", a: "We accept all major credit cards, PayPal, wire transfers, and local payment methods depending on your region." },
              { q: "Can I cancel anytime?", a: "Absolutely. There are no long-term contracts. Cancel anytime and your access continues until the end of your billing period." },
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-border p-5">
                <h3 className="font-semibold text-foreground">{faq.q}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center">
        <div className="container-wide">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Grow Your Global Trade?</h2>
          <p className="text-blue-200 mt-3 max-w-lg mx-auto">Join 150,000+ businesses already using TradeVerse</p>
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors flex items-center gap-2 shadow-lg shadow-orange-500/25">
              <Zap className="h-4 w-4" /> Start Free Trial
            </button>
            <button className="bg-white/10 hover:bg-white/15 text-white px-8 py-3.5 rounded-xl font-semibold border border-white/20 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
