"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import {
  Heart, MessageSquare, Star, ShieldCheck, Award,
  ArrowRight, ChevronLeft, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function FeaturedProducts() {
  const featured = MOCK_PRODUCTS.filter((p) => p.isFeatured);
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4;

  const next = () => {
    setStartIndex((prev) => Math.min(prev + 1, featured.length - visibleCount));
  };
  const prev = () => {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container-wide">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold text-orange-500 uppercase tracking-wider"
            >
              Curated for You
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-foreground mt-2"
            >
              Featured Products
            </motion.h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              disabled={startIndex === 0}
              className="p-2 rounded-lg border border-border hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              disabled={startIndex >= featured.length - visibleCount}
              className="p-2 rounded-lg border border-border hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-primary hover:text-brand-700 transition-colors ml-2"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.slice(startIndex, startIndex + visibleCount).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300">
                {/* Image */}
                <div className="relative aspect-[4/3] bg-gradient-to-br from-blue-50 to-orange-50 overflow-hidden">
                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-20">
                      📦
                    </div>
                  )}

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {product.isTrending && (
                      <span className="bg-orange-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        🔥 Trending
                      </span>
                    )}
                    {product.company.isVerified && (
                      <span className="bg-blue-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <ShieldCheck className="h-3 w-3" /> Verified
                      </span>
                    )}
                  </div>

                  {/* Favorite */}
                  <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-sm">
                    <Heart className="h-4 w-4 text-gray-400 hover:text-red-500 transition-colors" />
                  </button>

                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Category */}
                  <span className="text-xs text-muted-foreground">
                    {product.category.name}
                  </span>

                  {/* Title */}
                  <h3 className="text-sm font-semibold text-foreground mt-1 line-clamp-2 leading-snug group-hover:text-primary transition-colors min-h-[2.5rem]">
                    <Link href={`/products/${product.slug}`}>
                      {product.title}
                    </Link>
                  </h3>

                  {/* Price */}
                  <div className="mt-2.5">
                    <span className="text-lg font-bold text-foreground">
                      ${product.priceMin.toLocaleString("en-US")}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {" "}- ${product.priceMax.toLocaleString("en-US")}
                    </span>
                    <span className="text-xs text-muted-foreground ml-1">
                      / {product.moqUnit}
                    </span>
                  </div>

                  {/* MOQ & Lead Time */}
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="bg-muted px-2 py-0.5 rounded-md">
                      MOQ: {product.moq} {product.moqUnit}
                    </span>
                    <span>{product.leadTime}</span>
                  </div>

                  {/* Divider */}
                  <hr className="my-3 border-border" />

                  {/* Supplier Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center shrink-0">
                        <span className="text-xs font-bold text-blue-700">
                          {product.company.name[0]}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-foreground truncate">
                          {product.company.name.split(" ").slice(0, 2).join(" ")}
                        </p>
                        <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                          {product.countryFlag} {product.countryOfOrigin}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                      <span className="text-xs font-semibold">{product.rating}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 mt-3">
                    <Link
                      href={`/products/${product.slug}`}
                      className="flex-1 text-center py-2 text-xs font-semibold text-primary border border-primary/20 rounded-lg hover:bg-primary hover:text-white transition-colors"
                    >
                      View Details
                    </Link>
                    <button className="flex items-center justify-center w-9 h-9 rounded-lg border border-border hover:bg-muted hover:border-primary/20 transition-colors">
                      <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </button>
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
