"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CATEGORIES } from "@/lib/constants";
import {
  Cpu, Cog, Shirt, FlaskConical, Wheat, Car,
  Building2, HeartPulse, Package, Zap, Home, Dumbbell,
  ArrowRight,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Cpu, Cog, Shirt, FlaskConical, Wheat, Car,
  Building2, HeartPulse, Package, Zap, Home, Dumbbell,
};

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 text-center">
        <div className="container-wide">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold">Browse Categories</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-blue-200 mt-3 max-w-lg mx-auto">
            Explore millions of products across {CATEGORIES.length} industry categories
          </motion.p>
        </div>
      </div>

      <div className="container-wide py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat, index) => {
            const Icon = iconMap[cat.icon] || Package;
            return (
              <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                <Link href={`/products?category=${cat.slug}`} className="group flex items-start gap-4 p-5 bg-white rounded-2xl border border-border hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{cat.name}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{cat.productCount.toLocaleString("en-US")} products</p>
                    <span className="inline-flex items-center gap-1 text-xs text-primary mt-2 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Browse <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
