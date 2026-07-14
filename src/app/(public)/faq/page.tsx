"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ChevronDown, MessageSquare, HelpCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const faqData = [
  {
    category: "General",
    questions: [
      { q: "What is TradeVerse?", a: "TradeVerse is the world's leading B2B import-export marketplace. We connect buyers with verified suppliers across 190+ countries, making global trade accessible, transparent, and efficient." },
      { q: "Is TradeVerse free to use?", a: "Yes! Buyers can browse products, contact suppliers, and submit RFQs for free. Suppliers can start with our Free plan and upgrade for premium features." },
      { q: "How do I get started?", a: "Simply create a free account, choose whether you're a buyer or supplier, and start exploring. Buyers can search products and contact suppliers immediately." },
      { q: "Is my data secure?", a: "Absolutely. We use industry-standard encryption, comply with GDPR and international data protection regulations, and never sell your personal information." },
    ],
  },
  {
    category: "Buyers",
    questions: [
      { q: "How do I find suppliers?", a: "Use our search bar to find products or suppliers. You can filter by country, verification status, product category, and more. We also recommend suppliers based on your browsing history." },
      { q: "What is an RFQ?", a: "RFQ stands for Request for Quotation. It's a way to describe what you need and receive quotes from multiple suppliers. Post an RFQ and suppliers will send you competitive offers." },
      { q: "How do I verify a supplier?", a: "Look for verification badges on supplier profiles. Verified suppliers have undergone our verification process including business license verification, factory inspection, and quality assessment." },
      { q: "What payment methods are supported?", a: "We support T/T (bank transfer), L/C (letter of credit), PayPal, and Trade Assurance. Payment terms are negotiated directly with suppliers." },
    ],
  },
  {
    category: "Suppliers",
    questions: [
      { q: "How do I list my products?", a: "Sign up as a supplier, complete your company profile, and start adding products. Include detailed descriptions, specifications, pricing, and high-quality images for best results." },
      { q: "What are the membership plans?", a: "We offer Free, Silver, Gold, and Premium plans. Each tier provides more features, product listings, and visibility. Check our Pricing page for detailed comparisons." },
      { q: "How do I get verified?", a: "Apply for verification through your dashboard. Our team will review your business documents, conduct a virtual or physical factory audit, and award verification badges accordingly." },
      { q: "How do I respond to inquiries?", a: "All inquiries appear in your dashboard under 'Leads'. You can respond directly, send quotes, and negotiate with buyers through our messaging system." },
    ],
  },
  {
    category: "Payments & Shipping",
    questions: [
      { q: "Does TradeVerse handle payments?", a: "TradeVerse provides Trade Assurance for secure transactions. For standard orders, payments are handled directly between buyers and suppliers with our payment protection options." },
      { q: "What shipping options are available?", a: "Shipping is arranged between buyers and suppliers. We offer logistics services including sea freight, air freight, express delivery, and door-to-door solutions through our partner network." },
      { q: "What if there's a dispute?", a: "Our Trade Assurance program protects both parties. If a dispute arises, our resolution team mediates and ensures fair outcomes based on the agreed terms." },
    ],
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("General");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const currentFAQ = faqData.find((f) => f.category === activeCategory);
  const filteredQuestions = search
    ? faqData.flatMap((cat) => cat.questions.filter((q) => q.q.toLowerCase().includes(search.toLowerCase()) || q.a.toLowerCase().includes(search.toLowerCase())))
    : currentFAQ?.questions || [];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#0f172a] text-white py-20 text-center">
        <div className="container-wide">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold">Frequently Asked Questions</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-gray-300 mt-4 max-w-lg mx-auto">
            Find answers to common questions about TradeVerse
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="max-w-md mx-auto mt-8 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search questions..." className="w-full pl-11 pr-4 py-3 rounded-xl text-gray-900 text-sm outline-none" />
          </motion.div>
        </div>
      </section>

      <div className="container-wide py-12">
        {/* Category Tabs */}
        {!search && (
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {faqData.map((cat) => (
              <button key={cat.category} onClick={() => { setActiveCategory(cat.category); setOpenQuestion(null); }} className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                activeCategory === cat.category ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}>
                {cat.category}
              </button>
            ))}
          </div>
        )}

        {/* Questions */}
        <div className="max-w-3xl mx-auto space-y-3">
          {filteredQuestions.map((faq) => (
            <div key={faq.q} className="border border-border rounded-xl overflow-hidden">
              <button onClick={() => setOpenQuestion(openQuestion === faq.q ? null : faq.q)} className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/30 transition-colors">
                <span className="text-sm font-semibold text-foreground pr-4">{faq.q}</span>
                <ChevronDown className={cn("h-4 w-4 text-muted-foreground shrink-0 transition-transform", openQuestion === faq.q && "rotate-180")} />
              </button>
              <AnimatePresence>
                {openQuestion === faq.q && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-3">{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12 p-8 bg-muted/30 rounded-2xl max-w-2xl mx-auto">
          <HelpCircle className="h-10 w-10 text-primary mx-auto mb-3" />
          <h3 className="text-lg font-bold text-foreground">Still have questions?</h3>
          <p className="text-sm text-muted-foreground mt-1">Our support team is here to help</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors mt-4">
            <MessageSquare className="h-4 w-4" /> Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
