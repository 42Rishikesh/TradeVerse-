"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  FileSpreadsheet,
  Truck,
  Building2,
  CheckCircle2,
} from "lucide-react";

interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  gradient: string;
  accentGlow: string;
  image: string;
  imageAlt: string;
  cardTitle: string;
  highlights: string[];
  iconName: "shield" | "rfq" | "truck" | "supplier";
}

const SLIDES: HeroSlide[] = [
  {
    id: "global-sourcing",
    badge: "Industrial Design & Global Sourcing",
    title: "Source Quality Products Directly from",
    highlight: "Verified Manufacturers",
    description:
      "Connect with industrial design labs and OEM factories for precision hardware, CNC enclosures, and wholesale manufacturing.",
    primaryCta: { label: "Explore Products", href: "/products" },
    secondaryCta: { label: "Browse Categories", href: "/categories" },
    gradient: "from-[#0f172a] via-[#1e3a5f] to-[#0f172a]",
    accentGlow: "bg-blue-500/15",
    image: "/images/hero/slide-1-industrial-design.jpg",
    imageAlt: "3D Industrial Design hardware prototype and CNC aluminum engineering showcase",
    cardTitle: "ID Engineering & Direct Factory",
    highlights: [
      "CAD prototypes & OEM production",
      "Transparent MOQ & tiered bulk pricing",
    ],
    iconName: "shield",
  },
  {
    id: "rfq-marketplace",
    badge: "Smart UI/UX RFQ Matching",
    title: "Post One Request. Receive",
    highlight: "Competing Quotes Fast",
    description:
      "Compare supplier proposals side by side in an intuitive workspace built for fast, transparent B2B procurement.",
    primaryCta: { label: "Get Quotes Now", href: "/rfq-marketplace" },
    secondaryCta: { label: "View Suppliers", href: "/suppliers" },
    gradient: "from-[#111827] via-[#1e293b] to-[#172554]",
    accentGlow: "bg-orange-500/15",
    image: "/images/hero/slide-2-uiux-rfq.jpg",
    imageAlt: "Modern B2B UI/UX analytics and quote comparison interface",
    cardTitle: "Faster Procurement Workflow",
    highlights: [
      "Real-time quote comparison UI",
      "Custom OEM & private-label specs",
    ],
    iconName: "rfq",
  },
  {
    id: "trade-services",
    badge: "End-to-End Protection",
    title: "Inspection, Customs &",
    highlight: "Global Freight Covered",
    description:
      "Protect every cross-border shipment with pre-shipment quality inspections, compliance certification, and real-time logistics tracking.",
    primaryCta: { label: "Trade Services", href: "/trade-services" },
    secondaryCta: { label: "Logistics Solutions", href: "/logistics" },
    gradient: "from-[#0f172a] via-[#164e63] to-[#0f172a]",
    accentGlow: "bg-cyan-500/15",
    image: "/images/hero/slide-3-logistics-protection.jpg",
    imageAlt: "Global multimodal freight logistics and live shipment telemetry visual",
    cardTitle: "Protected Trade Lifecycle",
    highlights: [
      "Factory audits & lab testing",
      "Sea, air & door-to-door tracking",
    ],
    iconName: "truck",
  },
  {
    id: "supplier-growth",
    badge: "Supplier Storefront Studio",
    title: "Showcase Your Catalog to",
    highlight: "International Buyers",
    description:
      "Launch a verified TradeVerse storefront with rich product visuals, respond to live RFQs, and scale export orders worldwide.",
    primaryCta: { label: "Become a Supplier", href: "/register?type=supplier" },
    secondaryCta: { label: "Trade Intelligence", href: "/trade-intelligence" },
    gradient: "from-[#1e1b4b] via-[#1e3a5f] to-[#0f172a]",
    accentGlow: "bg-indigo-500/15",
    image: "/images/hero/slide-4-supplier-studio.jpg",
    imageAlt: "Digital supplier storefront UI/UX and industrial product design catalog",
    cardTitle: "Scale Your Export Business",
    highlights: [
      "Verified storefront & product showcase",
      "Instant alerts on live buyer RFQs",
    ],
    iconName: "supplier",
  },
];

const SLIDE_ICONS = {
  shield: ShieldCheck,
  rfq: FileSpreadsheet,
  truck: Truck,
  supplier: Building2,
} as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback(
    (nextIndex: number, dir?: number) => {
      const normalized = (nextIndex + SLIDES.length) % SLIDES.length;
      setDirection(dir ?? (normalized >= currentIndex ? 1 : -1));
      setCurrentIndex(normalized);
    },
    [currentIndex]
  );

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const slide = SLIDES[currentIndex];
  const SlideIcon = SLIDE_ICONS[slide.iconName];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured marketplace highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`relative overflow-hidden bg-gradient-to-br ${slide.gradient} text-white transition-colors duration-700`}
    >
      {/* Subtle Background Glows & Grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-12 left-10 w-72 h-72 ${slide.accentGlow} rounded-full blur-3xl`} />
        <div className="absolute bottom-12 right-16 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="container-wide relative z-10 py-14 md:py-20">
        <div className="relative min-h-[320px] md:min-h-[340px] flex items-center">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={slide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-2 sm:px-14"
            >
              {/* Left Copy & Actions */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-3.5 py-1 text-xs font-medium text-blue-200 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                  {slide.badge}
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                  {slide.title}{" "}
                  <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                    {slide.highlight}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                  {slide.description}
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <Link
                    href={slide.primaryCta.href}
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors shadow-lg shadow-orange-500/25"
                  >
                    {slide.primaryCta.label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={slide.secondaryCta.href}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold border border-white/20 transition-colors"
                  >
                    {slide.secondaryCta.label}
                  </Link>
                </div>
              </div>

              {/* Right Visual Showcase Card */}
              <div className="lg:col-span-5 hidden sm:block">
                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-orange-500/25 border border-orange-400/40 backdrop-blur-sm flex items-center justify-center shrink-0">
                        <SlideIcon className="h-4 w-4 text-orange-300" />
                      </div>
                      <h2 className="text-base font-bold text-white truncate">{slide.cardTitle}</h2>
                    </div>
                  </div>
                  <ul className="px-4 py-3 flex flex-wrap gap-x-5 gap-y-1.5 bg-white/5">
                    {slide.highlights.map((point) => (
                      <li key={point} className="flex items-center gap-1.5 text-xs text-gray-200">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Previous / Next Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 items-center justify-center text-white transition-colors z-20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 items-center justify-center text-white transition-colors z-20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Bottom Controls: Mobile Arrows + Slide Dots */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="sm:hidden p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
            {SLIDES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                aria-label={`Go to slide ${idx + 1}: ${item.badge}`}
                onClick={() => goToSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-8 bg-orange-400"
                    : "w-2.5 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="sm:hidden p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
