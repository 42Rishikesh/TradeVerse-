'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import {
  Ship,
  Plane,
  Train,
  Zap,
  ArrowRight,
  Package,
  Clock,
  Globe,
  MapPin,
  Weight,
  Search,
  CheckCircle2,
  Shield,
  DollarSign,
  Truck,
  LocateFixed,
  Container,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SITE_NAME } from '@/lib/constants';

const freightServices = [
  {
    icon: Ship,
    title: 'Sea Freight',
    description: 'Cost-effective ocean freight for large volume shipments. FCL and LCL options available worldwide.',
    features: ['FCL & LCL shipping', 'Port-to-port & door-to-door', '20ft & 40ft containers', 'Reefer containers available'],
    transitTime: '15-45 days',
    gradient: 'from-blue-500 to-blue-700',
  },
  {
    icon: Plane,
    title: 'Air Freight',
    description: 'Fast and reliable air cargo services for time-sensitive shipments. Express and standard options.',
    features: ['Express & standard delivery', 'Temperature-controlled cargo', 'Dangerous goods handling', 'Airport-to-airport & door-to-door'],
    transitTime: '2-7 days',
    gradient: 'from-indigo-500 to-indigo-700',
  },
  {
    icon: Train,
    title: 'Rail Freight',
    description: 'Economical rail cargo solutions connecting major trade corridors across continents.',
    features: ['China-Europe rail corridor', 'Intermodal solutions', 'Block train services', 'Container tracking'],
    transitTime: '12-18 days',
    gradient: 'from-green-500 to-green-700',
  },
  {
    icon: Zap,
    title: 'Express Delivery',
    description: 'Ultra-fast courier and express delivery services for urgent and sample shipments worldwide.',
    features: ['Next-day delivery options', 'Real-time tracking', 'Customs clearance included', 'Signature on delivery'],
    transitTime: '1-3 days',
    gradient: 'from-orange-500 to-orange-700',
  },
];

const carriers = [
  'Maersk', 'MSC', 'CMA CGM', 'COSCO', 'Hapag-Lloyd',
  'DHL', 'FedEx', 'UPS', 'DB Schenker', 'Kuehne+Nagel',
  'DSV', 'Expeditors',
];

export default function LogisticsPage() {
  const [trackingNumber, setTrackingNumber] = useState('');

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Truck className="w-4 h-4" />
                <span>Global Logistics Solutions</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                Ship Worldwide{' '}
                <span className="text-orange-400">with Confidence</span>
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-xl">
                End-to-end logistics solutions from factory to destination.
                Sea, air, rail, and express freight services with real-time
                tracking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="#quote-calculator"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors text-lg"
                >
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#tracking"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl transition-colors text-lg"
                >
                  Track Shipment
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {[
                { icon: Globe, label: '190+ Countries', desc: 'Global coverage' },
                { icon: Clock, label: 'Real-time', desc: 'Shipment tracking' },
                { icon: Shield, label: 'Insured', desc: 'Cargo protection' },
                { icon: DollarSign, label: 'Best Rates', desc: 'Competitive pricing' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5"
                >
                  <item.icon className="w-8 h-8 text-orange-400 mb-3" />
                  <p className="font-semibold text-white">{item.label}</p>
                  <p className="text-sm text-blue-200">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Freight Services */}
      <section className="container-wide py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Freight Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the right shipping mode for your cargo. We offer flexible
            solutions for every need and budget.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {freightServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white border border-border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <div className={cn('h-2 bg-gradient-to-r', service.gradient)} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={cn(
                      'w-14 h-14 rounded-xl bg-gradient-to-br flex items-center justify-center group-hover:scale-110 transition-transform duration-300',
                      service.gradient
                    )}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Transit Time</p>
                    <p className="font-bold text-foreground">{service.transitTime}</p>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quote Calculator */}
      <section id="quote-calculator" className="bg-gray-50 border-y border-border">
        <div className="container-wide py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Get an Instant Freight Quote
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Fill in your shipment details and receive a competitive quote
                within minutes. Our logistics experts will optimize your
                shipping route.
              </p>

              <div className="space-y-5">
                {[
                  { icon: DollarSign, title: 'Competitive Rates', desc: 'Negotiated rates with top carriers worldwide' },
                  { icon: LocateFixed, title: 'Door-to-Door Service', desc: 'From pickup at origin to delivery at destination' },
                  { icon: Shield, title: 'Full Insurance Coverage', desc: 'Comprehensive cargo insurance for peace of mind' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-brand-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <form
                className="bg-white border border-border rounded-xl shadow-sm p-6 md:p-8 space-y-5"
                onSubmit={(e) => e.preventDefault()}
              >
                <h3 className="text-xl font-bold text-foreground mb-2">Freight Quote Calculator</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="origin" className="block text-sm font-medium text-foreground mb-1.5">
                      Origin <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        id="origin"
                        type="text"
                        required
                        placeholder="City, Country"
                        className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="destination" className="block text-sm font-medium text-foreground mb-1.5">
                      Destination <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        id="destination"
                        type="text"
                        required
                        placeholder="City, Country"
                        className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="weight" className="block text-sm font-medium text-foreground mb-1.5">
                      Total Weight <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Weight className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        id="weight"
                        type="number"
                        required
                        placeholder="Weight in kg"
                        className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="freight-type" className="block text-sm font-medium text-foreground mb-1.5">
                      Freight Type <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Container className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <select
                        id="freight-type"
                        className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-brand-500 appearance-none"
                      >
                        <option>Sea Freight - FCL</option>
                        <option>Sea Freight - LCL</option>
                        <option>Air Freight</option>
                        <option>Rail Freight</option>
                        <option>Express Delivery</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="cargo-desc" className="block text-sm font-medium text-foreground mb-1.5">
                    Cargo Description
                  </label>
                  <textarea
                    id="cargo-desc"
                    rows={3}
                    placeholder="Describe your cargo (type, dimensions, special requirements)..."
                    className="w-full px-4 py-2.5 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
                >
                  Get Instant Quote
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tracking Section */}
      <section id="tracking" className="container-wide py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-brand-100 flex items-center justify-center mx-auto mb-6">
            <LocateFixed className="w-8 h-8 text-brand-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Track Your Shipment
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Enter your tracking number to get real-time updates on your
            shipment status, location, and estimated delivery date.
          </p>

          <form
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Enter tracking number..."
                className="w-full pl-12 pr-4 py-3.5 border border-border rounded-xl bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                aria-label="Tracking number"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl transition-colors"
            >
              Track
            </button>
          </form>
        </motion.div>
      </section>

      {/* Partners/Carriers */}
      <section className="bg-gray-50 border-t border-border">
        <div className="container-wide py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Our Logistics Partners
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We partner with the world&apos;s leading shipping lines, airlines,
              and logistics providers.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {carriers.map((carrier, index) => (
              <motion.div
                key={carrier}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white border border-border rounded-xl p-6 flex items-center justify-center hover:shadow-md transition-shadow"
              >
                <p className="font-bold text-muted-foreground text-center text-sm">
                  {carrier}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-800 text-white">
        <div className="container-wide py-16 md:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need a Custom Logistics Solution?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">
              Our logistics experts will design a tailored shipping plan
              optimized for your specific requirements.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors text-lg"
            >
              Contact Our Team
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
