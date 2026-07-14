"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle } from "lucide-react";

const offices = [
  { city: "San Francisco", country: "United States", address: "100 Market Street, Suite 800", phone: "+1 (415) 555-0100", email: "us@tradeverse.com", flag: "🇺🇸" },
  { city: "Dubai", country: "UAE", address: "Dubai Internet City, Tower B", phone: "+971 4 555 0200", email: "mena@tradeverse.com", flag: "🇦🇪" },
  { city: "Shanghai", country: "China", address: "Pudong New Area, Century Avenue 1688", phone: "+86 21 5555 0300", email: "asia@tradeverse.com", flag: "🇨🇳" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#0f172a] text-white py-20 text-center">
        <div className="container-wide">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold">Get in Touch</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-gray-300 mt-4 max-w-lg mx-auto">
            Have a question? We&apos;d love to hear from you. Our team responds within 24 hours.
          </motion.p>
        </div>
      </section>

      <section className="container-wide py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-border p-8">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-foreground">Message Sent!</h2>
                  <p className="text-muted-foreground mt-2">We&apos;ll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h2>
                  <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Full Name</label>
                        <input type="text" required placeholder="John Doe" className="w-full mt-1.5 px-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground">Email</label>
                        <input type="email" required placeholder="you@company.com" className="w-full mt-1.5 px-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Company</label>
                      <input type="text" placeholder="Your Company Ltd." className="w-full mt-1.5 px-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Subject</label>
                      <select className="w-full mt-1.5 px-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary bg-white">
                        <option>General Inquiry</option>
                        <option>Partnership</option>
                        <option>Technical Support</option>
                        <option>Billing</option>
                        <option>Press</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Message</label>
                      <textarea rows={5} required placeholder="Tell us how we can help..." className="w-full mt-1.5 px-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none" />
                    </div>
                    <button type="submit" className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl font-semibold transition-colors flex items-center gap-2 shadow-lg shadow-primary/20">
                      <Send className="h-4 w-4" /> Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-muted/50 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Quick Contact</h3>
              <div className="space-y-4">
                <a href="mailto:support@tradeverse.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="h-4 w-4 shrink-0" /> support@tradeverse.com
                </a>
                <a href="tel:+18001234567" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="h-4 w-4 shrink-0" /> +1 (800) 123-4567
                </a>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0" /> Mon-Fri: 9AM-6PM (UTC)
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MessageSquare className="h-4 w-4 shrink-0" /> Live chat available 24/7
                </div>
              </div>
            </div>

            {/* Office Locations */}
            {offices.map((office) => (
              <div key={office.city} className="bg-white rounded-2xl border border-border p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{office.flag}</span>
                  <h3 className="font-semibold text-foreground">{office.city}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{office.address}</p>
                <p className="text-sm text-muted-foreground mt-1">{office.phone}</p>
                <a href={`mailto:${office.email}`} className="text-sm text-primary">{office.email}</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
