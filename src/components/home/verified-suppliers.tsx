"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { MOCK_COMPANIES } from "@/lib/mock-data";
import {
  ShieldCheck, Award, Star, MessageSquare,
  ArrowRight, MapPin, Clock, Users,
} from "lucide-react";

export function VerifiedSuppliers() {
  const suppliers = MOCK_COMPANIES.slice(0, 4);

  return (
    <section className="py-20 bg-white">
      <div className="container-wide">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold text-blue-600 uppercase tracking-wider"
            >
              Trusted Partners
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-foreground mt-2"
            >
              Verified Suppliers
            </motion.h2>
          </div>
          <Link
            href="/suppliers"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-primary hover:text-brand-700 transition-colors"
          >
            View All Suppliers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Suppliers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {suppliers.map((company, index) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="group bg-white rounded-2xl border border-border p-6 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300">
                <div className="flex gap-4">
                  {/* Logo */}
                  <div className="shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center border border-blue-100">
                      <span className="text-xl font-bold text-blue-700">
                        {company.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          <Link href={`/suppliers/${company.slug}`}>
                            {company.name}
                          </Link>
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{company.countryFlag} {company.city}, {company.country}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-semibold">{company.rating}</span>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {company.isVerified && (
                        <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">
                          <ShieldCheck className="h-3 w-3" /> Verified
                        </span>
                      )}
                      {company.isPremium && (
                        <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-full">
                          <Award className="h-3 w-3" /> Premium
                        </span>
                      )}
                      {company.verificationLevel === "gold" && (
                        <span className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-700 text-xs font-medium px-2 py-0.5 rounded-full">
                          🏆 Gold
                        </span>
                      )}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        Est. {company.yearEstablished}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {company.employeeCount}
                      </span>
                      <span className="text-green-600 font-medium">
                        {company.responseRate}% Response
                      </span>
                    </div>

                    {/* Main Products */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {company.mainProducts.slice(0, 3).map((prod) => (
                        <span key={prod} className="bg-muted text-xs px-2 py-0.5 rounded-md text-muted-foreground">
                          {prod}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mt-4">
                      <Link
                        href={`/suppliers/${company.slug}`}
                        className="flex-1 text-center py-2 text-xs font-semibold text-primary border border-primary/20 rounded-lg hover:bg-primary hover:text-white transition-colors"
                      >
                        View Profile
                      </Link>
                      <Link
                        href={`/suppliers/${company.slug}#inquiry`}
                        className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-orange-50 text-orange-600 text-xs font-semibold hover:bg-orange-100 transition-colors"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        Chat
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
