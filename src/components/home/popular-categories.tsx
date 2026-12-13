"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CATEGORIES } from "@/lib/constants";
import { usePreferencesStore } from "@/lib/store/preferences-store";
import { TRANSLATIONS } from "@/lib/i18n";
import {
  Cpu, Cog, Shirt, FlaskConical, Wheat, Car,
  Building2, HeartPulse, Package, Zap, Home, Dumbbell,
  ArrowRight,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Cpu, Cog, Shirt, FlaskConical, Wheat, Car,
  Building2, HeartPulse, Package, Zap, Home, Dumbbell,
};

export function PopularCategories() {
  const language = usePreferencesStore((s) => s.language);
  const s = (TRANSLATIONS[language] ?? TRANSLATIONS.en).sections;

  return (
    <section className="py-20 bg-white">
      <div className="container-wide">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold text-orange-500 uppercase tracking-wider"
            >
              {s.browseByIndustry}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-foreground mt-2"
            >
              {s.popularCategories}
            </motion.h2>
          </div>
          <Link
            href="/categories"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-primary hover:text-brand-700 transition-colors"
          >
            {s.viewAllCategories}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((category, index) => {
            const Icon = iconMap[category.icon] || Package;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  href={`/products?category=${category.slug}`}
                  className="group flex flex-col items-center text-center p-6 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 bg-white"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center mb-4 group-hover:from-blue-100 group-hover:to-blue-200 group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground leading-tight mb-1.5 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {category.productCount.toLocaleString("en-US")} products
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile View All */}
        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary"
          >
            View All Categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
