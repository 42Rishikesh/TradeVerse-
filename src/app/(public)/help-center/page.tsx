"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Search, BookOpen, ShoppingBag, Store, CreditCard, Truck, User, ArrowRight, MessageSquare, Phone, Mail } from "lucide-react";

const quickLinks = [
  { icon: BookOpen, title: "Getting Started", desc: "New to TradeVerse? Start here", href: "/faq", color: "bg-blue-50 text-blue-600" },
  { icon: ShoppingBag, title: "Buyer Guide", desc: "How to source and purchase", href: "/faq", color: "bg-green-50 text-green-600" },
  { icon: Store, title: "Supplier Guide", desc: "List products and grow sales", href: "/faq", color: "bg-orange-50 text-orange-600" },
  { icon: CreditCard, title: "Payments", desc: "Payment methods and security", href: "/faq", color: "bg-purple-50 text-purple-600" },
  { icon: Truck, title: "Shipping & Logistics", desc: "Delivery and tracking info", href: "/logistics", color: "bg-teal-50 text-teal-600" },
  { icon: User, title: "Account & Settings", desc: "Profile, security, preferences", href: "/faq", color: "bg-pink-50 text-pink-600" },
];

const popularArticles = [
  "How to verify a supplier on TradeVerse",
  "Understanding Trade Assurance protection",
  "How to post your first RFQ",
  "Setting up your supplier store profile",
  "Payment methods and transaction security",
  "Shipping options and freight calculator",
  "Understanding membership plans and benefits",
  "How to resolve a trade dispute",
];

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#0f172a] text-white py-24 text-center relative overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="container-wide relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold">How can we help?</motion.h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="max-w-xl mx-auto mt-8 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input type="text" placeholder="Search for help articles..." className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 text-base outline-none shadow-lg" />
          </motion.div>
        </div>
      </section>

      <div className="container-wide py-12">
        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {quickLinks.map((link, i) => (
            <motion.div key={link.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <Link href={link.href} className="group flex items-start gap-4 p-5 bg-white rounded-2xl border border-border hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl ${link.color} flex items-center justify-center shrink-0`}>
                  <link.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{link.title}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{link.desc}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Popular Articles */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-6">Popular Articles</h2>
          <div className="space-y-2">
            {popularArticles.map((article) => (
              <Link key={article} href="/faq" className="flex items-center gap-3 p-4 rounded-xl hover:bg-muted/50 transition-colors group">
                <BookOpen className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">{article}</span>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 max-w-3xl mx-auto">
          {[
            { icon: MessageSquare, title: "Live Chat", desc: "Chat with our support team 24/7", action: "Start Chat", color: "bg-blue-600" },
            { icon: Mail, title: "Email Us", desc: "Get a response within 24 hours", action: "Send Email", color: "bg-green-600" },
            { icon: Phone, title: "Call Us", desc: "+1 (800) 123-4567", action: "Call Now", color: "bg-orange-600" },
          ].map((method) => (
            <div key={method.title} className="text-center p-6 rounded-2xl border border-border">
              <div className={`w-12 h-12 rounded-xl ${method.color} text-white flex items-center justify-center mx-auto mb-3`}>
                <method.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground">{method.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{method.desc}</p>
              <button className="mt-3 text-sm font-medium text-primary hover:text-primary/80">{method.action}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
