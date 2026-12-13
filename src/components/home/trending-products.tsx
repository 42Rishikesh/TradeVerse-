"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { TrendingUp, Eye, Star, ArrowRight } from "lucide-react";
import { formatConvertedPrice } from "@/lib/utils";
import { usePreferencesStore } from "@/lib/store/preferences-store";
import { TRANSLATIONS } from "@/lib/i18n";

export function TrendingProducts() {
  const trending = MOCK_PRODUCTS.filter((p) => p.isTrending);
  const { language, currency } = usePreferencesStore();
  const s = (TRANSLATIONS[language] ?? TRANSLATIONS.en).sections;

  return (
    <section className="py-20 bg-muted/30">
      <div className="container-wide">
        <div className="flex items-end justify-between mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold text-orange-500 uppercase tracking-wider flex items-center gap-1.5"
            >
              <TrendingUp className="h-4 w-4" /> {s.hotRightNow}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-foreground mt-2"
            >
              {s.trendingProducts}
            </motion.h2>
          </div>
          <Link href="/products?sort=popular" className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-primary">
            {s.viewAll} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {trending.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Link
                href={`/products/${product.slug}`}
                className="group block bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg hover:border-primary/20 transition-all duration-300"
              >
                <div className="relative aspect-square bg-gradient-to-br from-blue-50 to-orange-50 overflow-hidden">
                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-3xl opacity-20">
                      📦
                    </div>
                  )}
                  <div className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    🔥 #{index + 1}
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {(product.viewCount / 1000).toFixed(1)}K
                  </div>
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                    {product.title}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-bold text-foreground">
                      {formatConvertedPrice(product.priceMin, currency)} - {formatConvertedPrice(product.priceMax, currency)}
                    </span>
                    <span className="flex items-center gap-0.5 text-xs">
                      <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                      {product.rating}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1.5">
                    {product.countryFlag} {product.company.name.split(" ").slice(0, 2).join(" ")}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
