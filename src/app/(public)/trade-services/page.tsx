'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import {
  ClipboardCheck,
  Award,
  Truck,
  Warehouse,
  FileCheck,
  Shield,
  ArrowRight,
  CheckCircle2,
  Globe,
  Headphones,
  Star,
  Calculator,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { TRADE_SERVICES, SITE_NAME } from '@/lib/constants';
import {
  TRADE_SERVICE_DETAILS,
  estimateTradeServiceCost,
} from '@/lib/trade-services-data';

const iconMap: Record<string, React.ElementType> = {
  ClipboardCheck,
  Award,
  Truck,
  Warehouse,
  FileCheck,
  Shield,
};

const serviceGradients = [
  'from-blue-500 to-blue-700',
  'from-amber-500 to-amber-700',
  'from-green-500 to-green-700',
  'from-purple-500 to-purple-700',
  'from-teal-500 to-teal-700',
  'from-red-500 to-red-700',
];

export default function TradeServicesPage() {
  const [calcService, setCalcService] = useState('inspection');
  const [calcValue, setCalcValue] = useState('35000');
  const [calcRegion, setCalcRegion] = useState('North America');

  const estimate = estimateTradeServiceCost({
    slug: calcService,
    cargoValueUsd: Number(calcValue) || 0,
    destinationRegion: calcRegion,
  });

  const activeServiceDetail =
    TRADE_SERVICE_DETAILS.find((s) => s.slug === calcService) ?? TRADE_SERVICE_DETAILS[0];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-orange-400 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-20 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Globe className="w-4 h-4" />
              <span>End-to-End Trade Solutions</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Trade Services for{' '}
              <span className="text-orange-400">Global Success</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              From quality inspection and lab certification to freight forwarding, warehousing, customs clearance, and marine insurance — {SITE_NAME} covers every mile of your supply chain.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#service-estimator"
                className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors text-lg"
              >
                Estimate Service Cost
                <ArrowRight className="w-5 h-5" />
              </a>
              <Link
                href="#services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl transition-colors text-lg"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-b border-border bg-gray-50">
        <div className="container-wide py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '10,000+', label: 'Inspections Completed' },
              { value: '50+', label: 'Certification Partners' },
              { value: '190', label: 'Countries Covered' },
              { value: '99.5%', label: 'Client Satisfaction' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <p className="text-2xl font-bold text-brand-600">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="container-wide py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Trade Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Select any service below to explore deliverables, pricing tiers, SLA timelines, and instant booking.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {TRADE_SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                href={`/trade-services/${srv.slug}`}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-muted hover:bg-primary hover:text-white text-foreground transition-colors"
              >
                {srv.title}
              </Link>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRADE_SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || Shield;
            const gradient = serviceGradients[index % serviceGradients.length];
            const detail = TRADE_SERVICE_DETAILS.find((d) => d.slug === service.slug);

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                id={service.slug}
                className="group bg-white border border-border rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={cn('h-2 bg-gradient-to-r', gradient)} />

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div
                        className={cn(
                          'w-14 h-14 rounded-xl bg-gradient-to-br flex items-center justify-center group-hover:scale-110 transition-transform duration-300',
                          gradient
                        )}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      {detail && (
                        <span className="text-xs font-semibold bg-muted px-2.5 py-1 rounded-full text-foreground">
                          {detail.startingPrice}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-5">
                      {service.description}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2.5 text-sm text-foreground"
                        >
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-border/60 flex items-center justify-between gap-3">
                  <Link
                    href={`/trade-services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-brand-600 font-semibold text-sm hover:gap-3 transition-all"
                  >
                    Explore Feature Page
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/trade-services/${service.slug}#book-service`}
                    className="px-3.5 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-600 text-xs font-semibold transition-colors"
                  >
                    Request Quote
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Interactive Trade Service Cost Estimator */}
      <section id="service-estimator" className="bg-blue-50/60 border-y border-border py-14">
        <div className="container-wide">
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6 md:p-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                <Calculator className="w-3.5 h-3.5" /> Interactive Trade Service Estimator
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Estimate Fees &amp; Turnaround Instantly
              </h2>
              <p className="text-sm text-muted-foreground">
                Pick a service, destination corridor, and order valuation to calculate transparent SLA costs before booking.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="est-service" className="block text-xs font-semibold text-foreground mb-1.5">
                    Trade Service
                  </label>
                  <select
                    id="est-service"
                    value={calcService}
                    onChange={(e) => setCalcService(e.target.value)}
                    className="w-full px-3 py-2.5 border border-border rounded-xl text-sm bg-white outline-none focus:border-primary"
                  >
                    {TRADE_SERVICE_DETAILS.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="est-value" className="block text-xs font-semibold text-foreground mb-1.5">
                    Order / Cargo Value (USD)
                  </label>
                  <input
                    id="est-value"
                    type="number"
                    min="500"
                    value={calcValue}
                    onChange={(e) => setCalcValue(e.target.value)}
                    className="w-full px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="est-region" className="block text-xs font-semibold text-foreground mb-1.5">
                    Destination Region
                  </label>
                  <select
                    id="est-region"
                    value={calcRegion}
                    onChange={(e) => setCalcRegion(e.target.value)}
                    className="w-full px-3 py-2.5 border border-border rounded-xl text-sm bg-white outline-none focus:border-primary"
                  >
                    <option value="North America">North America</option>
                    <option value="Europe">Europe</option>
                    <option value="Middle East">Middle East</option>
                    <option value="Asia Pacific">Asia Pacific</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                  Estimated Fee
                </span>
                <span className="text-xs bg-white/15 px-2.5 py-0.5 rounded-full">
                  {estimate.slaBadge}
                </span>
              </div>
              <div className="text-4xl font-extrabold">
                ${estimate.estimatedFeeUsd.toLocaleString('en-US')}
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-white/15">
                <div className="flex items-center gap-1.5 text-blue-100">
                  <Clock className="w-4 h-4 text-orange-300 shrink-0" />
                  <span>Turnaround: {estimate.turnaround}</span>
                </div>
                <div className="flex items-center gap-1.5 text-blue-100">
                  <Globe className="w-4 h-4 text-orange-300 shrink-0" />
                  <span>{activeServiceDetail.coverageCountries}</span>
                </div>
              </div>
              <Link
                href={`/trade-services/${activeServiceDetail.slug}#book-service`}
                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                Open {activeServiceDetail.shortTitle} &amp; Book Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 border-t border-border">
        <div className="container-wide py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose {SITE_NAME} Trade Services?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by thousands of businesses worldwide to deliver reliable,
              professional trade support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Globe,
                title: 'Global Network',
                desc: 'Partner network across 190+ countries with local expertise and connections.',
              },
              {
                icon: Shield,
                title: 'Verified Partners',
                desc: 'All service providers are vetted, certified, and regularly audited for quality.',
              },
              {
                icon: Headphones,
                title: '24/7 Support',
                desc: 'Dedicated account managers and round-the-clock customer support for your needs.',
              },
              {
                icon: Star,
                title: 'Best Prices',
                desc: 'Competitive pricing with volume discounts and transparent fee structures.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-100 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-brand-600" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-800 text-white">
        <div className="container-wide py-16 md:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Simplify Your Trade Operations?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">
              Let our team of experts handle the complexities of international
              trade so you can focus on growing your business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors text-lg"
              >
                Contact Us Today
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl transition-colors text-lg"
              >
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
