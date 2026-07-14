"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { MOCK_COMPANIES } from "@/lib/mock-data";
import {
  Search, Home, ChevronRight, ShieldCheck, Award, Star, MapPin,
  Clock, Users, MessageSquare, Grid3X3, List, ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SuppliersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const suppliers = MOCK_COMPANIES;

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-white border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1"><Home className="h-3.5 w-3.5" /> Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">Suppliers</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container-wide text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Find Verified Suppliers</h1>
          <p className="text-blue-200 mb-6 max-w-lg mx-auto">Connect with trusted manufacturers and exporters from 190+ countries</p>
          <div className="max-w-xl mx-auto flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search suppliers..." className="w-full pl-11 pr-4 py-3 rounded-xl text-gray-900 text-sm outline-none" />
            </div>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors">Search</button>
          </div>
        </div>
      </div>

      <div className="container-wide py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{suppliers.length}</span> verified suppliers
          </span>
          <select className="appearance-none bg-white border border-border rounded-lg px-3 py-2 pr-8 text-sm outline-none focus:border-primary cursor-pointer">
            <option>Highest Rated</option>
            <option>Most Products</option>
            <option>Fastest Response</option>
            <option>Newest</option>
          </select>
        </div>

        {/* Supplier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {suppliers.map((company, index) => (
            <motion.div key={company.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
              <div className="group bg-white rounded-2xl border border-border p-6 hover:shadow-xl hover:border-primary/20 transition-all duration-300">
                <div className="flex gap-4">
                  <div className="shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center border border-blue-100">
                      <span className="text-xl font-bold text-blue-700">{company.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          <Link href={`/suppliers/${company.slug}`}>{company.name}</Link>
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{company.countryFlag} {company.city}, {company.country}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-semibold">{company.rating}</span>
                        <span className="text-xs text-muted-foreground">({company.reviewCount})</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {company.isVerified && <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full"><ShieldCheck className="h-3 w-3" /> Verified</span>}
                      {company.isPremium && <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-full"><Award className="h-3 w-3" /> Premium</span>}
                      {company.verificationLevel === "gold" && <span className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-700 text-xs font-medium px-2 py-0.5 rounded-full">🏆 Gold</span>}
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Est. {company.yearEstablished}</span>
                      <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {company.employeeCount}</span>
                      <span className="text-green-600 font-medium">{company.responseRate}% Response</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {company.mainProducts.slice(0, 4).map((prod) => (
                        <span key={prod} className="bg-muted text-xs px-2 py-0.5 rounded-md text-muted-foreground">{prod}</span>
                      ))}
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Link href={`/suppliers/${company.slug}`} className="flex-1 text-center py-2 text-xs font-semibold text-primary border border-primary/20 rounded-lg hover:bg-primary hover:text-white transition-colors">View Profile</Link>
                      <button className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-orange-50 text-orange-600 text-xs font-semibold hover:bg-orange-100 transition-colors">
                        <MessageSquare className="h-3.5 w-3.5" /> Contact
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
