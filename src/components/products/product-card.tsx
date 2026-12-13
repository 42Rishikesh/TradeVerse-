"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Heart, MessageSquare, Star, ShieldCheck, MapPin } from "lucide-react";
import { cn, formatConvertedPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";
import { usePreferencesStore } from "@/lib/store/preferences-store";
import { useWishlistStore } from "@/lib/store/wishlist-store";

interface ProductCardProps {
  product: Product;
  index?: number;
  view?: "grid" | "list";
}

export function ProductCard({ product, index = 0, view = "grid" }: ProductCardProps) {
  const currency = usePreferencesStore((s) => s.currency);
  const { items: wishlistItems, toggleItem } = useWishlistStore();
  const isFavorited = wishlistItems.some((item) => item.id === product.id);
  const handleToggleFavorite = () =>
    toggleItem({
      id: product.id,
      slug: product.slug,
      title: product.title,
      priceMin: product.priceMin,
      priceMax: product.priceMax,
      moqUnit: product.moqUnit,
      image: product.images?.[0],
      companyName: product.company.name,
    });

  if (view === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 }}
        className="group bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg hover:border-primary/20 transition-all duration-300"
      >
        <div className="flex flex-col sm:flex-row">
          <div className="relative w-full sm:w-56 aspect-[4/3] sm:aspect-auto bg-gradient-to-br from-blue-50 to-orange-50 shrink-0 overflow-hidden">
            {product.images?.[0] ? (
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-20">📦</div>
            )}
            {product.isTrending && (
              <span className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">🔥 Trending</span>
            )}
            <button
              onClick={handleToggleFavorite}
              aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all shadow-sm"
            >
              <Heart className={cn("h-4 w-4 transition-colors", isFavorited ? "text-red-500 fill-red-500" : "text-gray-400")} />
            </button>
          </div>
          <div className="flex-1 p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <span className="text-xs text-muted-foreground">{product.category.name}</span>
                <h3 className="text-base font-semibold text-foreground mt-1 group-hover:text-primary transition-colors leading-snug">
                  <Link href={`/products/${product.slug}`}>{product.title}</Link>
                </h3>
              </div>
              <div className="text-right shrink-0">
                <div className="text-lg font-bold text-foreground">{formatConvertedPrice(product.priceMin, currency)} - {formatConvertedPrice(product.priceMax, currency)}</div>
                <div className="text-xs text-muted-foreground">/ {product.moqUnit}</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{product.description}</p>
            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-muted-foreground">
              <span className="bg-muted px-2 py-0.5 rounded-md">MOQ: {product.moq} {product.moqUnit}</span>
              <span>{product.leadTime}</span>
              <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{product.countryFlag} {product.countryOfOrigin}</span>
            </div>
            <hr className="my-3 border-border" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-700">{product.company.name[0]}</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground">{product.company.name.split(" ").slice(0, 3).join(" ")}</p>
                  <div className="flex items-center gap-1.5">
                    {product.company.isVerified && <span className="flex items-center gap-0.5 text-[10px] text-blue-600"><ShieldCheck className="h-3 w-3" /> Verified</span>}
                    <span className="flex items-center gap-0.5 text-[10px] text-amber-500"><Star className="h-3 w-3 fill-amber-400" /> {product.rating}</span>
                    <span className="text-[10px] text-green-600">{product.company.responseRate}% response</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/products/${product.slug}`} className="px-4 py-2 text-xs font-semibold text-primary border border-primary/20 rounded-lg hover:bg-primary hover:text-white transition-colors">
                  View Details
                </Link>
                <button className="px-4 py-2 text-xs font-semibold bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5" /> Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group"
    >
      <div className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 h-full flex flex-col">
        <div className="relative aspect-[4/3] bg-gradient-to-br from-blue-50 to-orange-50 overflow-hidden">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-20">📦</div>
          )}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isTrending && <span className="bg-orange-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">🔥 Trending</span>}
            {product.company.isVerified && <span className="bg-blue-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Verified</span>}
          </div>
          <button
            onClick={handleToggleFavorite}
            aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-sm"
          >
            <Heart className={cn("h-4 w-4 transition-colors", isFavorited ? "text-red-500 fill-red-500" : "text-gray-400")} />
          </button>
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <span className="text-xs text-muted-foreground">{product.category.name}</span>
          <h3 className="text-sm font-semibold text-foreground mt-1 line-clamp-2 leading-snug group-hover:text-primary transition-colors min-h-[2.5rem]">
            <Link href={`/products/${product.slug}`}>{product.title}</Link>
          </h3>
          <div className="mt-2.5">
            <span className="text-lg font-bold text-foreground">{formatConvertedPrice(product.priceMin, currency)}</span>
            <span className="text-sm text-muted-foreground"> - {formatConvertedPrice(product.priceMax, currency)}</span>
            <span className="text-xs text-muted-foreground ml-1">/ {product.moqUnit}</span>
          </div>
          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
            <span className="bg-muted px-2 py-0.5 rounded-md">MOQ: {product.moq}</span>
            <span>{product.leadTime}</span>
          </div>
          <hr className="my-3 border-border" />
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-blue-700">{product.company.name[0]}</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-foreground truncate">{product.company.name.split(" ").slice(0, 2).join(" ")}</p>
                <p className="text-[10px] text-muted-foreground">{product.countryFlag} {product.countryOfOrigin}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
              <span className="text-xs font-semibold">{product.rating}</span>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <Link href={`/products/${product.slug}`} className="flex-1 text-center py-2 text-xs font-semibold text-primary border border-primary/20 rounded-lg hover:bg-primary hover:text-white transition-colors">
              View Details
            </Link>
            <button className="flex items-center justify-center w-9 h-9 rounded-lg border border-border hover:bg-orange-50 hover:border-orange-200 transition-colors">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
