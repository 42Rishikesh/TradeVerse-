'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { notFound } from 'next/navigation';
import {
  ClipboardCheck,
  Award,
  Truck,
  Warehouse,
  FileCheck,
  Shield,
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  DollarSign,
  Home,
  ChevronRight,
  ChevronDown,
  Send,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { COUNTRIES } from '@/lib/constants';
import {
  TRADE_SERVICE_DETAILS,
  getTradeServiceBySlug,
  estimateTradeServiceCost,
} from '@/lib/trade-services-data';

const iconMap = {
  ClipboardCheck,
  Award,
  Truck,
  Warehouse,
  FileCheck,
  Shield,
};

export default function TradeServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const service = getTradeServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <TradeServiceFeatureView serviceSlug={service.slug} />;
}

function TradeServiceFeatureView({ serviceSlug }: { serviceSlug: string }) {
  const service = getTradeServiceBySlug(serviceSlug) ?? TRADE_SERVICE_DETAILS[0];
  const Icon = iconMap[service.icon] || Shield;

  const [selectedPackageIdx, setSelectedPackageIdx] = useState(1);
  const [cargoValue, setCargoValue] = useState('25000');
  const [originCountry, setOriginCountry] = useState('China');
  const [destinationCountry, setDestinationCountry] = useState('United States');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [companyName, setCompanyName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const selectedPackage = service.packages[selectedPackageIdx] ?? service.packages[0];
  const estimate = estimateTradeServiceCost({
    slug: service.slug,
    cargoValueUsd: Number(cargoValue) || 0,
    originCountry,
    destinationRegion:
      destinationCountry === 'Germany' || destinationCountry === 'United Kingdom'
        ? 'Europe'
        : destinationCountry === 'United States'
        ? 'North America'
        : 'Global',
  });

  const estimatedTotal = Math.max(selectedPackage.numericBase, estimate.estimatedFeeUsd);
  const relatedServices = TRADE_SERVICE_DETAILS.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `${service.slug.slice(0, 3).toUpperCase()}-${String(
      100000 + ((Number(cargoValue) || 25000) % 899999)
    )}`;
    setBookingRef(`TV-${code}`);
  };

  return (
    <main className="min-h-screen bg-muted/30">
      {/* Breadcrumb + Service Switcher */}
      <div className="bg-white border-b border-border">
        <div className="container-wide py-3 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/trade-services" className="hover:text-primary transition-colors">
              Trade Services
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">{service.title}</span>
          </nav>

          <div className="flex flex-wrap gap-1.5">
            {TRADE_SERVICE_DETAILS.map((item) => (
              <Link
                key={item.slug}
                href={`/trade-services/${item.slug}`}
                className={cn(
                  'px-3 py-1 rounded-full text-xs font-medium transition-colors border',
                  item.slug === service.slug
                    ? 'bg-primary text-white border-primary'
                    : 'bg-muted/50 text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
                )}
              >
                {item.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className={cn('bg-gradient-to-br text-white py-14 md:py-20', service.gradient)}>
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4">
                <Sparkles className="w-3.5 h-3.5 text-orange-300" />
                <span>{service.slaBadge}</span>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{service.title}</h1>
              </div>
              <p className="text-lg text-white/90 font-medium mb-3">{service.tagline}</p>
              <p className="text-sm md:text-base text-white/80 max-w-2xl leading-relaxed mb-7">
                {service.overview}
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#book-service"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors text-sm"
                >
                  Request {service.shortTitle} Now
                  <ArrowRight className="w-4 h-4" />
                </a>
                {service.slug === 'logistics' && (
                  <Link
                    href="/logistics"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 hover:bg-white/25 text-white font-semibold rounded-xl border border-white/25 transition-colors text-sm"
                  >
                    Open Freight Calculator &amp; Tracking
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
              {[
                { icon: DollarSign, label: 'Starting Price', value: service.startingPrice },
                { icon: Clock, label: 'Standard Turnaround', value: service.turnaround },
                { icon: Globe, label: 'Global Coverage', value: service.coverageCountries },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 flex items-center gap-3.5"
                >
                  <stat.icon className="w-6 h-6 text-orange-300 shrink-0" />
                  <div>
                    <div className="text-xs text-white/75">{stat.label}</div>
                    <div className="text-sm font-bold text-white">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Booking Sidebar */}
      <div className="container-wide py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Deliverables, Workflow, Packages, FAQs */}
          <div className="lg:col-span-8 space-y-10">
            {/* Deliverables */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-2">Key Deliverables &amp; Standards</h2>
              <p className="text-sm text-muted-foreground mb-5">
                Every {service.title.toLowerCase()} engagement includes accredited documentation and verifiable audit trails.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.deliverables.map((del) => (
                  <div
                    key={del.title}
                    className="bg-white rounded-2xl border border-border p-5 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-foreground text-base">{del.title}</h3>
                      <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                    </div>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-3">
                      {del.detail}
                    </p>
                    <span
                      className={cn(
                        'inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full border',
                        service.accentBg
                      )}
                    >
                      {del.standard}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* 4-Step Operational Workflow */}
            <section className="bg-white rounded-2xl border border-border p-6">
              <h2 className="text-xl font-bold text-foreground mb-5">How It Works</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {service.processSteps.map((step) => (
                  <div key={step.step} className="p-4 rounded-xl bg-muted/40 border border-border/60">
                    <div className="text-xs font-bold text-primary mb-1.5">STEP {step.step}</div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Packages */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-2">Transparent Service Packages</h2>
              <p className="text-sm text-muted-foreground mb-5">
                Select a tier below to pre-fill your quote estimate and booking request.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {service.packages.map((pkg, idx) => {
                  const selected = idx === selectedPackageIdx;
                  return (
                    <motion.div
                      key={pkg.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={cn(
                        'bg-white rounded-2xl border p-5 flex flex-col justify-between transition-all',
                        selected
                          ? 'border-primary ring-2 ring-primary/20 shadow-lg'
                          : 'border-border hover:border-primary/40'
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-semibold text-muted-foreground">
                            {pkg.turnaround}
                          </span>
                          {pkg.badge && (
                            <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              {pkg.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-foreground text-base">{pkg.name}</h3>
                        <p className="text-2xl font-extrabold text-primary mt-2 mb-4">
                          {pkg.priceLabel}
                        </p>
                        <ul className="space-y-2 mb-5">
                          {pkg.included.map((feat) => (
                            <li key={feat} className="flex items-start gap-2 text-xs text-muted-foreground">
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedPackageIdx(idx)}
                        className={cn(
                          'w-full py-2.5 rounded-xl text-xs font-semibold transition-colors',
                          selected
                            ? 'bg-primary text-white'
                            : 'bg-muted hover:bg-primary/10 text-foreground'
                        )}
                      >
                        {selected ? 'Selected Tier' : 'Select Tier'}
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* FAQs */}
            <section className="bg-white rounded-2xl border border-border p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
              <div className="divide-y divide-border">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between text-left gap-3"
                      >
                        <span className="text-sm font-semibold text-foreground">{faq.question}</span>
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 text-muted-foreground shrink-0 transition-transform',
                            isOpen && 'rotate-180'
                          )}
                        />
                      </button>
                      {isOpen && (
                        <p className="text-xs md:text-sm text-muted-foreground mt-2 leading-relaxed">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column: Interactive Estimator + Booking Form */}
          <div className="lg:col-span-4 space-y-6">
            <div
              id="book-service"
              className="bg-white rounded-2xl border border-border p-6 shadow-sm sticky top-28"
            >
              <h2 className="text-lg font-bold text-foreground mb-1">
                Book {service.shortTitle} Service
              </h2>
              <p className="text-xs text-muted-foreground mb-4">
                Tier: <span className="font-semibold text-foreground">{selectedPackage.name}</span>
              </p>

              <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 mb-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-blue-900">Estimated Service Fee</span>
                  <span className="text-xl font-extrabold text-primary">
                    ${estimatedTotal.toLocaleString('en-US')}
                  </span>
                </div>
                <p className="text-[11px] text-blue-700 mt-1">
                  SLA Turnaround: {selectedPackage.turnaround} · {originCountry} → {destinationCountry}
                </p>
              </div>

              {bookingRef ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 className="w-11 h-11 text-green-600 mx-auto" />
                  <h3 className="font-bold text-foreground">Service Request Submitted</h3>
                  <p className="text-xs text-muted-foreground">
                    Reference ID: <span className="font-mono font-bold text-foreground">{bookingRef}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Our {service.title.toLowerCase()} specialist will confirm your scope ({selectedPackage.name}) and schedule within 2 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingRef(null)}
                    className="mt-2 px-5 py-2 bg-primary text-white rounded-xl text-xs font-semibold"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookSubmit} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label htmlFor="origin-country" className="block text-xs font-medium text-muted-foreground mb-1">
                        Origin Country
                      </label>
                      <select
                        id="origin-country"
                        value={originCountry}
                        onChange={(e) => setOriginCountry(e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-xl text-xs bg-white outline-none focus:border-primary"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="dest-country" className="block text-xs font-medium text-muted-foreground mb-1">
                        Destination
                      </label>
                      <select
                        id="dest-country"
                        value={destinationCountry}
                        onChange={(e) => setDestinationCountry(e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-xl text-xs bg-white outline-none focus:border-primary"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cargo-value" className="block text-xs font-medium text-muted-foreground mb-1">
                      Shipment / Batch Value (USD)
                    </label>
                    <input
                      id="cargo-value"
                      type="number"
                      min="100"
                      value={cargoValue}
                      onChange={(e) => setCargoValue(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-xl text-sm outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-company" className="block text-xs font-medium text-muted-foreground mb-1">
                      Company Name
                    </label>
                    <input
                      id="booking-company"
                      required
                      type="text"
                      placeholder="e.g. GlobalTech Imports Inc."
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-xl text-sm outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-email" className="block text-xs font-medium text-muted-foreground mb-1">
                      Business Email
                    </label>
                    <input
                      id="booking-email"
                      required
                      type="email"
                      placeholder="procurement@company.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-xl text-sm outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="block text-xs font-medium text-muted-foreground mb-1">
                      Product / Scope Notes
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder="Product category, factory city, or HS code..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-xl text-sm outline-none focus:border-primary resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" /> Request {service.shortTitle} Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Related Services */}
        <section className="mt-14 pt-10 border-t border-border">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">Companion Trade Services</h2>
            <Link href="/trade-services" className="text-sm font-medium text-primary hover:underline">
              View All Services
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedServices.map((rel) => {
              const RelIcon = iconMap[rel.icon] || Shield;
              return (
                <Link
                  key={rel.slug}
                  href={`/trade-services/${rel.slug}`}
                  className="group bg-white rounded-2xl border border-border p-5 hover:shadow-lg hover:border-primary/30 transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center',
                        rel.gradient
                      )}
                    >
                      <RelIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">{rel.startingPrice}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{rel.tagline}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Explore {rel.shortTitle} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
