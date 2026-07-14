"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { COUNTRIES } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export function PopularCountries() {
  return (
    <section className="py-20 bg-white">
      <div className="container-wide">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-blue-600 uppercase tracking-wider"
          >
            Global Network
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-foreground mt-2"
          >
            Source from Top Trading Nations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mt-3 max-w-lg mx-auto"
          >
            Connect with suppliers from 190+ countries. Find the right manufacturing partner.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {COUNTRIES.map((country, index) => (
            <motion.div
              key={country.code}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={`/suppliers?country=${country.code}`}
                className="group flex flex-col items-center text-center p-5 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 bg-white"
              >
                <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {country.flag}
                </span>
                <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {country.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {(country.supplierCount / 1000).toFixed(1)}K suppliers
                </p>
                <p className="text-xs text-muted-foreground">
                  {(country.productCount / 1000).toFixed(0)}K products
                </p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/suppliers" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
            Explore All Countries <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
