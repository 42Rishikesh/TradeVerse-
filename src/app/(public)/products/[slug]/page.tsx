"use client";

import { useState } from "react";
import Link from "next/link";
import { use } from "react";
import { motion } from "motion/react";
import { MOCK_PRODUCTS, MOCK_REVIEWS } from "@/lib/mock-data";
import {
  Home, Star, ShieldCheck, Award, Heart, Share2, MessageSquare,
  MapPin, Clock, Package, Users, ChevronRight, Send, Eye,
} from "lucide-react";
import { cn, formatConvertedPrice } from "@/lib/utils";
import { usePreferencesStore } from "@/lib/store/preferences-store";
import { useWishlistStore } from "@/lib/store/wishlist-store";

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug) || MOCK_PRODUCTS[0];
  const currency = usePreferencesStore((s) => s.currency);
  const { items: wishlistItems, toggleItem } = useWishlistStore();
  const isFavorited = wishlistItems.some((item) => item.id === product.id);
  const [activeTab, setActiveTab] = useState("description");
  const [quantity, setQuantity] = useState(product.moq);
  const [selectedImage, setSelectedImage] = useState(0);

  const tabs = [
    { id: "description", label: "Description" },
    { id: "specifications", label: "Specifications" },
    { id: "reviews", label: `Reviews (${product.reviewCount})` },
    { id: "shipping", label: "Shipping Info" },
  ];

  const relatedProducts = MOCK_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/products?category=${product.category.slug}`} className="hover:text-primary transition-colors">{product.category.name}</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium truncate max-w-[200px]">{product.title}</span>
          </nav>
        </div>
      </div>

      <div className="container-wide py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-border overflow-hidden">
              {/* Main Image */}
              <div className="relative aspect-[16/10] bg-gradient-to-br from-blue-50 to-orange-50 overflow-hidden">
                {product.images?.[selectedImage] || product.images?.[0] ? (
                  <img
                    src={product.images[selectedImage] || product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20">📦</div>
                )}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isTrending && <span className="bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full">🔥 Trending</span>}
                  {product.company.isVerified && <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5" /> Verified Supplier</span>}
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <button
                    type="button"
                    aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
                    onClick={() =>
                      toggleItem({
                        id: product.id,
                        slug: product.slug,
                        title: product.title,
                        priceMin: product.priceMin,
                        priceMax: product.priceMax,
                        moqUnit: product.moqUnit,
                        image: product.images?.[0],
                        companyName: product.company.name,
                      })
                    }
                    className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white shadow-sm transition-all"
                  >
                    <Heart className={cn("h-5 w-5", isFavorited ? "text-red-500 fill-red-500" : "text-gray-400")} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white shadow-sm transition-all">
                    <Share2 className="h-5 w-5 text-gray-400" />
                  </button>
                </div>
                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" /> {product.viewCount.toLocaleString("en-US")} views
                </div>
              </div>
              {/* Thumbnails */}
              <div className="flex gap-2 p-4">
                {(product.images?.length ? product.images : [null]).map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      "w-16 h-16 rounded-lg bg-gradient-to-br from-blue-50 to-orange-50 border-2 transition-all flex items-center justify-center overflow-hidden",
                      selectedImage === i ? "border-primary" : "border-transparent hover:border-border"
                    )}
                  >
                    {img ? (
                      <img src={img} alt={`${product.title} ${i + 1}`} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-lg opacity-30">📦</span>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-border mt-6 overflow-hidden">
              <div className="flex border-b border-border overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "px-5 py-3.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2",
                      activeTab === tab.id
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="p-6">
                {activeTab === "description" && (
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {product.tags.map((tag) => (
                        <span key={tag} className="bg-muted text-xs px-2.5 py-1 rounded-full text-muted-foreground">{tag}</span>
                      ))}
                    </div>
                  </div>
                )}
                {activeTab === "specifications" && product.specifications && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <span className="text-sm text-muted-foreground">{key}</span>
                        <span className="text-sm font-medium text-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === "reviews" && (
                  <div className="space-y-4">
                    {MOCK_REVIEWS.map((review) => (
                      <div key={review.id} className="p-4 border border-border rounded-xl">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                            <span className="text-xs font-bold text-blue-700">{review.userName[0]}</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{review.userName}</p>
                            <p className="text-xs text-muted-foreground">{review.userCountry} · {review.createdAt}</p>
                          </div>
                          <div className="ml-auto flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={cn("h-3.5 w-3.5", i < review.rating ? "text-amber-400 fill-amber-400" : "text-gray-200")} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === "shipping" && (
                  <div className="space-y-3">
                    {[
                      { label: "Lead Time", value: product.leadTime },
                      { label: "Shipping From", value: `${product.countryFlag} ${product.countryOfOrigin}` },
                      { label: "Shipping Methods", value: "Sea Freight, Air Freight, Express" },
                      { label: "Payment Terms", value: "T/T, L/C, PayPal, Trade Assurance" },
                      { label: "Sample Available", value: "Yes (charges apply)" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <span className="text-sm text-muted-foreground">{item.label}</span>
                        <span className="text-sm font-medium text-foreground">{item.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-5">
            {/* Product Info Card */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl border border-border p-6">
              <h1 className="text-xl font-bold text-foreground leading-snug">{product.title}</h1>
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={cn("h-4 w-4", i < Math.round(product.rating) ? "text-amber-400 fill-amber-400" : "text-gray-200")} />
                  ))}
                </div>
                <span className="text-sm font-semibold">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
              </div>

              <hr className="my-4 border-border" />

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Price Range</span>
                  <span className="text-lg font-bold text-foreground">
                    {formatConvertedPrice(product.priceMin, currency)} - {formatConvertedPrice(product.priceMax, currency)} <span className="text-sm font-normal text-muted-foreground">/ {product.moqUnit}</span>
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">MOQ</span>
                  <span className="text-sm font-semibold">{product.moq} {product.moqUnit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Lead Time</span>
                  <span className="text-sm font-semibold">{product.leadTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Origin</span>
                  <span className="text-sm font-semibold">{product.countryFlag} {product.countryOfOrigin}</span>
                </div>
              </div>

              <hr className="my-4 border-border" />

              {/* Quantity */}
              <div>
                <label className="text-sm font-medium text-foreground">Quantity</label>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={() => setQuantity(Math.max(product.moq, quantity - product.moq))} className="w-10 h-10 rounded-lg border border-border hover:bg-muted flex items-center justify-center font-semibold text-lg transition-colors">−</button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(product.moq, parseInt(e.target.value) || product.moq))}
                    className="flex-1 text-center py-2 border border-border rounded-lg text-sm font-semibold outline-none focus:border-primary"
                  />
                  <button onClick={() => setQuantity(quantity + product.moq)} className="w-10 h-10 rounded-lg border border-border hover:bg-muted flex items-center justify-center font-semibold text-lg transition-colors">+</button>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 mt-5">
                <button className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20">
                  <Send className="h-4 w-4" /> Send Inquiry
                </button>
                <button className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                  <MessageSquare className="h-4 w-4" /> Chat with Supplier
                </button>
              </div>
            </motion.div>

            {/* Supplier Card */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <span className="text-lg font-bold text-blue-700">{product.company.name[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground truncate">{product.company.name}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {product.countryFlag} {product.countryOfOrigin}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-3">
                {product.company.isVerified && <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full"><ShieldCheck className="h-3 w-3" /> Verified</span>}
                {product.company.isPremium && <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-full"><Award className="h-3 w-3" /> Premium</span>}
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="text-center p-2.5 bg-muted/50 rounded-lg">
                  <div className="text-sm font-bold text-green-600">{product.company.responseRate}%</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">Response Rate</div>
                </div>
                <div className="text-center p-2.5 bg-muted/50 rounded-lg">
                  <div className="text-sm font-bold text-foreground flex items-center justify-center gap-0.5">
                    <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" /> {product.company.rating}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">Rating</div>
                </div>
              </div>

              <Link
                href={`/suppliers/${product.company.slug}`}
                className="block text-center py-2.5 mt-4 border border-border rounded-xl text-sm font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
              >
                Visit Supplier Store
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((p, i) => (
              <Link key={p.id} href={`/products/${p.slug}`} className="group bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <div className="aspect-[4/3] bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center text-3xl opacity-20">📦</div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">{p.title}</h3>
                  <p className="text-sm font-bold text-foreground mt-2">${p.priceMin} - ${p.priceMax}</p>
                  <p className="text-xs text-muted-foreground mt-1">{p.countryFlag} {p.company.name.split(" ").slice(0, 2).join(" ")}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
