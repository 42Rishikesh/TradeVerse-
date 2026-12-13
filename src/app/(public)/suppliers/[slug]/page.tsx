"use client";

import { useState, use } from "react";
import Link from "next/link";
import { MOCK_COMPANIES, MOCK_PRODUCTS, MOCK_REVIEWS } from "@/lib/mock-data";
import { CATEGORIES } from "@/lib/constants";
import {
  Home, ChevronRight, Star, ShieldCheck, Award, MapPin, Clock,
  Users, MessageSquare, Globe, Send, CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SupplierProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const company = MOCK_COMPANIES.find((c) => c.slug === slug) || MOCK_COMPANIES[0];
  const companyProducts = MOCK_PRODUCTS.filter((p) => p.company.id === company.id || p.company.slug === company.slug).slice(0, 6);
  const fallbackProducts = companyProducts.length > 0 ? companyProducts : MOCK_PRODUCTS.slice(0, 4);
  const [activeTab, setActiveTab] = useState("overview");
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "products", label: `Products (${fallbackProducts.length})` },
    { id: "certificates", label: "Certificates" },
    { id: "reviews", label: `Reviews (${company.reviewCount})` },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1"><Home className="h-3.5 w-3.5" /> Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/suppliers" className="hover:text-primary transition-colors">Suppliers</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium truncate max-w-[200px]">{company.name}</span>
          </nav>
        </div>
      </div>

      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container-wide py-10">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shrink-0">
              <span className="text-2xl font-bold">{company.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</span>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold">{company.name}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <span className="flex items-center gap-1 text-blue-200"><MapPin className="h-4 w-4" /> {company.countryFlag} {company.city}, {company.country}</span>
                <span className="flex items-center gap-1 text-blue-200"><Clock className="h-4 w-4" /> Est. {company.yearEstablished}</span>
                <span className="flex items-center gap-1 text-blue-200"><Users className="h-4 w-4" /> {company.employeeCount} employees</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {company.isVerified && <span className="inline-flex items-center gap-1 bg-white/10 text-white text-xs font-medium px-2.5 py-1 rounded-full"><ShieldCheck className="h-3 w-3" /> Verified</span>}
                {company.isPremium && <span className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-200 text-xs font-medium px-2.5 py-1 rounded-full"><Award className="h-3 w-3" /> Premium</span>}
                {company.verificationLevel === "gold" && <span className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-200 text-xs font-medium px-2.5 py-1 rounded-full">🏆 Gold Supplier</span>}
              </div>
            </div>
            <div className="flex gap-2">
              <a href="#inquiry" className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2">
                <Send className="h-4 w-4" /> Send Inquiry
              </a>
              <Link href="/messages" className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 border border-white/20">
                <MessageSquare className="h-4 w-4" /> Chat
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-border">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
            {[
              { label: "Products", value: fallbackProducts.length },
              { label: "Rating", value: `${company.rating}/5`, icon: <Star className="h-4 w-4 text-amber-400 fill-amber-400" /> },
              { label: "Response Rate", value: `${company.responseRate}%` },
              { label: "Response Time", value: company.responseTime || "< 12h" },
            ].map((stat) => (
              <div key={stat.label} className="py-4 px-6 text-center">
                <div className="text-lg font-bold text-foreground flex items-center justify-center gap-1">{stat.icon}{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container-wide py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-border overflow-hidden">
              <div className="flex border-b border-border overflow-x-auto">
                {tabs.map((tab) => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={cn(
                    "px-5 py-3.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2",
                    activeTab === tab.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                  )}>
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="p-6">
                {activeTab === "overview" && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">About {company.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{company.description}</p>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                      {[
                        { label: "Main Markets", value: (company.mainMarkets || ["Asia", "Europe", "North America"]).join(", ") },
                        { label: "Revenue", value: company.annualRevenue || "$10M - $50M" },
                        { label: "Certifications", value: (company.certifications || ["ISO 9001", "CE"]).join(", ") },
                        { label: "Year Established", value: company.yearEstablished },
                      ].map((item) => (
                        <div key={item.label} className="p-3 bg-muted/50 rounded-lg">
                          <div className="text-xs text-muted-foreground">{item.label}</div>
                          <div className="text-sm font-medium text-foreground mt-0.5">{item.value}</div>
                        </div>
                      ))}
                    </div>

                    <h3 className="font-semibold text-foreground mt-6 mb-3">Main Products</h3>
                    <div className="flex flex-wrap gap-2">
                      {company.mainProducts.map((prod) => (
                        <span key={prod} className="bg-muted text-sm px-3 py-1 rounded-lg text-muted-foreground">{prod}</span>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "products" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {fallbackProducts.map((product) => (
                      <Link key={product.id} href={`/products/${product.slug}`} className="group bg-white rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/20 transition-all">
                        <div className="aspect-[4/3] bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center overflow-hidden">
                          {product.images[0] ? (
                            <img
                              src={product.images[0]}
                              alt={product.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <span className="text-3xl opacity-20">📦</span>
                          )}
                        </div>
                        <div className="p-4">
                          <h4 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">{product.title}</h4>
                          <p className="text-sm font-bold text-foreground mt-2">${product.priceMin} - ${product.priceMax}</p>
                          <p className="text-xs text-muted-foreground mt-1">MOQ: {product.moq} {product.moqUnit}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {activeTab === "certificates" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(company.certifications || ["ISO 9001:2015", "CE Marking", "RoHS Compliance", "UL Listed"]).map((cert) => (
                      <div key={cert} className="flex items-center gap-3 p-4 border border-border rounded-xl">
                        <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                          <ShieldCheck className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{cert}</p>
                          <p className="text-xs text-muted-foreground">Verified Certificate</p>
                        </div>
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
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div id="inquiry" className="bg-white rounded-2xl border border-border p-6">
              <h3 className="font-semibold text-foreground mb-4">Send Inquiry</h3>
              {inquirySubmitted ? (
                <div className="text-center py-6 space-y-2">
                  <CheckCircle2 className="h-9 w-9 text-green-600 mx-auto" />
                  <p className="text-sm font-semibold text-foreground">Inquiry Sent Successfully</p>
                  <p className="text-xs text-muted-foreground">
                    {company.name} typically responds {company.responseTime?.toLowerCase() || "shortly"}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setInquirySubmitted(false)}
                    className="mt-2 text-xs font-semibold text-primary hover:underline"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  className="space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setInquirySubmitted(true);
                  }}
                >
                  <input required type="text" placeholder="Your name" className="w-full px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" />
                  <input required type="email" placeholder="Your email" className="w-full px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" />
                  <textarea required rows={4} placeholder="Describe quantity, specs, and target delivery port..." className="w-full px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary resize-none" />
                  <button type="submit" className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2">
                    <Send className="h-4 w-4" /> Send Inquiry
                  </button>
                </form>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-border p-6">
              <h3 className="font-semibold text-foreground mb-4">Company Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between"><span className="text-muted-foreground">Location</span><span className="font-medium">{company.countryFlag} {company.city}, {company.country}</span></div>
                {company.businessType && (
                  <div className="flex items-center justify-between"><span className="text-muted-foreground">Business Type</span><span className="font-medium">{company.businessType}</span></div>
                )}
                {company.categories && company.categories.length > 0 && (
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-muted-foreground shrink-0">Industries</span>
                    <span className="font-medium text-right">
                      {company.categories.map((slug) => CATEGORIES.find((c) => c.slug === slug)?.name || slug).join(", ")}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between"><span className="text-muted-foreground">Employees</span><span className="font-medium">{company.employeeCount}</span></div>
                <div className="flex items-center justify-between"><span className="text-muted-foreground">Revenue</span><span className="font-medium">{company.annualRevenue || "$10M-$50M"}</span></div>
                {company.incoterms && company.incoterms.length > 0 && (
                  <div className="flex items-center justify-between"><span className="text-muted-foreground">Incoterms</span><span className="font-medium">{company.incoterms.join(", ")}</span></div>
                )}
                <div className="flex items-center justify-between"><span className="text-muted-foreground">Response Rate</span><span className="font-medium text-green-600">{company.responseRate}%</span></div>
                {company.website && (
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-muted-foreground flex items-center gap-1"><Globe className="h-3.5 w-3.5" /> Website</span>
                    <span className="font-medium text-primary truncate max-w-[160px]">{company.website.replace(/^https?:\/\//, "")}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
