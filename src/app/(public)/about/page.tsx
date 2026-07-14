"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Globe, Shield, Users, Zap, ArrowRight, Heart, Target, Award, Building2 } from "lucide-react";

const coreValues = [
  { icon: Shield, title: "Trust & Transparency", desc: "Verified suppliers and secure transactions build the foundation of every trade." },
  { icon: Globe, title: "Global Reach", desc: "Connecting businesses across 190+ countries with zero boundaries." },
  { icon: Zap, title: "Innovation", desc: "AI-powered matching and smart tools to accelerate your trade journey." },
  { icon: Heart, title: "Customer First", desc: "Your success is our mission. Dedicated support at every step." },
];

const timeline = [
  { year: "2018", title: "Founded", desc: "Started with a vision to democratize global trade for SMBs." },
  { year: "2019", title: "1K Suppliers", desc: "Reached our first 1,000 verified suppliers across 50 countries." },
  { year: "2020", title: "Trade Assurance", desc: "Launched our buyer protection and trade assurance program." },
  { year: "2021", title: "1M Products", desc: "Crossed 1 million products listed on the platform." },
  { year: "2023", title: "AI Matching", desc: "Introduced AI-powered buyer-supplier matching engine." },
  { year: "2025", title: "Global Leader", desc: "Serving 150K+ suppliers across 190+ countries." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#0f172a] text-white py-24 text-center relative overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="container-wide relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold">
            Empowering Global Trade
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            TradeVerse connects buyers and suppliers worldwide, making international trade accessible, transparent, and efficient for businesses of all sizes.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="container-wide py-16 -mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "2.5M+", label: "Products Listed" },
            { value: "150K+", label: "Verified Suppliers" },
            { value: "190+", label: "Countries" },
            { value: "$2B+", label: "Trade Volume" },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl border border-border p-6 text-center shadow-sm">
              <div className="text-3xl font-black text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="container-wide py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground">Our Core Values</h2>
          <p className="text-muted-foreground mt-2">The principles that guide everything we do</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((value, i) => (
            <motion.div key={value.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center p-6 rounded-2xl border border-border hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="font-semibold text-foreground">{value.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-muted/30 py-16">
        <div className="container-wide">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Journey</h2>
          <div className="max-w-2xl mx-auto relative">
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border" />
            {timeline.map((item, i) => (
              <motion.div key={item.year} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-6 mb-8 last:mb-0">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold z-10 relative">{item.year}</div>
                </div>
                <div className="bg-white rounded-xl border border-border p-4 flex-1">
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center">
        <div className="container-wide">
          <h2 className="text-3xl md:text-4xl font-bold">Join the Future of Global Trade</h2>
          <p className="text-blue-200 mt-3 max-w-lg mx-auto">Start sourcing smarter, faster, and more securely with TradeVerse</p>
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <Link href="/register" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors flex items-center gap-2">
              Get Started Free <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="bg-white/10 hover:bg-white/15 text-white px-8 py-3.5 rounded-xl font-semibold border border-white/20 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
