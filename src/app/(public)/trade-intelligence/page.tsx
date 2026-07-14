'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import {
  TrendingUp,
  BarChart3,
  Globe,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Package,
  Ship,
  Users,
  Activity,
  Filter,
} from 'lucide-react';
import { cn, formatNumber } from '@/lib/utils';
import { SITE_NAME } from '@/lib/constants';

const overviewStats = [
  { title: 'Global Trade Volume', value: '$28.5T', change: 4.2, icon: DollarSign, color: 'bg-blue-100 text-blue-600' },
  { title: 'Active Products', value: '2.5M+', change: 12.5, icon: Package, color: 'bg-green-100 text-green-600' },
  { title: 'Trade Routes', value: '15,000+', change: 8.3, icon: Ship, color: 'bg-purple-100 text-purple-600' },
  { title: 'Active Buyers', value: '850K+', change: 15.7, icon: Users, color: 'bg-orange-100 text-orange-600' },
];

const topExportingCountries = [
  { country: 'China', flag: '🇨🇳', value: 3590, color: 'bg-red-500' },
  { country: 'United States', flag: '🇺🇸', value: 2065, color: 'bg-blue-500' },
  { country: 'Germany', flag: '🇩🇪', value: 1810, color: 'bg-yellow-500' },
  { country: 'Japan', flag: '🇯🇵', value: 915, color: 'bg-pink-500' },
  { country: 'South Korea', flag: '🇰🇷', value: 845, color: 'bg-indigo-500' },
  { country: 'Netherlands', flag: '🇳🇱', value: 790, color: 'bg-orange-500' },
  { country: 'India', flag: '🇮🇳', value: 680, color: 'bg-green-500' },
  { country: 'France', flag: '🇫🇷', value: 650, color: 'bg-sky-500' },
];

const topProducts = [
  { product: 'Electronics & Semiconductors', value: 890, color: 'bg-blue-500' },
  { product: 'Machinery & Equipment', value: 720, color: 'bg-indigo-500' },
  { product: 'Automotive & Parts', value: 610, color: 'bg-purple-500' },
  { product: 'Chemicals & Materials', value: 480, color: 'bg-green-500' },
  { product: 'Textiles & Apparel', value: 420, color: 'bg-pink-500' },
  { product: 'Agriculture & Food', value: 380, color: 'bg-amber-500' },
  { product: 'Energy & Environment', value: 310, color: 'bg-teal-500' },
  { product: 'Healthcare & Medical', value: 280, color: 'bg-red-500' },
];

const tradeVolumeMonths = [
  { month: 'Jan', value: 2100 },
  { month: 'Feb', value: 2250 },
  { month: 'Mar', value: 2400 },
  { month: 'Apr', value: 2350 },
  { month: 'May', value: 2600 },
  { month: 'Jun', value: 2800 },
  { month: 'Jul', value: 2750 },
  { month: 'Aug', value: 2900 },
  { month: 'Sep', value: 3100 },
  { month: 'Oct', value: 3050 },
  { month: 'Nov', value: 3250 },
  { month: 'Dec', value: 3400 },
];

const marketComparison = [
  { market: 'North America', imports: '$3.2T', exports: '$2.1T', growth: '+3.8%', topProduct: 'Electronics' },
  { market: 'European Union', imports: '$2.8T', exports: '$2.6T', growth: '+2.5%', topProduct: 'Machinery' },
  { market: 'Asia Pacific', imports: '$4.5T', exports: '$5.2T', growth: '+6.2%', topProduct: 'Semiconductors' },
  { market: 'Middle East', imports: '$0.8T', exports: '$1.1T', growth: '+4.5%', topProduct: 'Energy' },
  { market: 'Latin America', imports: '$0.6T', exports: '$0.7T', growth: '+3.1%', topProduct: 'Agriculture' },
  { market: 'Africa', imports: '$0.5T', exports: '$0.4T', growth: '+5.8%', topProduct: 'Minerals' },
];

export default function TradeIntelligencePage() {
  const maxExportValue = Math.max(...topExportingCountries.map((c) => c.value));
  const maxProductValue = Math.max(...topProducts.map((p) => p.value));
  const maxTradeVolume = Math.max(...tradeVolumeMonths.map((m) => m.value));
  const minTradeVolume = Math.min(...tradeVolumeMonths.map((m) => m.value));

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-80 h-80 bg-orange-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <BarChart3 className="w-4 h-4" />
              <span>Trade Intelligence</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Global Trade{' '}
              <span className="text-orange-400">Insights & Data</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mb-8">
              Make data-driven sourcing decisions with real-time market
              intelligence, trade trends, and comprehensive analytics
              powered by {SITE_NAME}.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview Stats */}
      <section className="container-wide -mt-8 relative z-20 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {overviewStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-border rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', stat.color)}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className={cn('flex items-center gap-1 text-sm font-medium', stat.change > 0 ? 'text-green-600' : 'text-red-600')}>
                  {stat.change > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.change}%
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Charts Section */}
      <section className="container-wide py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Exporting Countries */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white border border-border rounded-xl shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-foreground">Top Exporting Countries</h3>
                <p className="text-sm text-muted-foreground">Export volume in billions (USD)</p>
              </div>
              <Globe className="w-5 h-5 text-muted-foreground" />
            </div>

            <div className="space-y-4">
              {topExportingCountries.map((country, index) => (
                <motion.div
                  key={country.country}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-lg w-8">{country.flag}</span>
                  <span className="text-sm font-medium text-foreground w-28 truncate">{country.country}</span>
                  <div className="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(country.value / maxExportValue) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: index * 0.08 }}
                      className={cn('h-full rounded-lg', country.color)}
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-foreground">
                      ${country.value}B
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Top Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white border border-border rounded-xl shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-foreground">Top Product Categories</h3>
                <p className="text-sm text-muted-foreground">Trade volume in billions (USD)</p>
              </div>
              <Package className="w-5 h-5 text-muted-foreground" />
            </div>

            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <motion.div
                  key={product.product}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-sm font-medium text-foreground w-48 truncate">{product.product}</span>
                  <div className="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(product.value / maxProductValue) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: index * 0.08 }}
                      className={cn('h-full rounded-lg', product.color)}
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-foreground">
                      ${product.value}B
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trade Volume Trends */}
      <section className="container-wide py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-border rounded-xl shadow-sm p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-foreground">Trade Volume Trends — 2025</h3>
              <p className="text-sm text-muted-foreground">Monthly trade volume on {SITE_NAME} (in billions USD)</p>
            </div>
            <Activity className="w-5 h-5 text-muted-foreground" />
          </div>

          {/* Line chart made with CSS/divs */}
          <div className="relative h-64 flex items-end gap-1 sm:gap-3">
            {tradeVolumeMonths.map((month, index) => {
              const heightPercent = ((month.value - minTradeVolume + 200) / (maxTradeVolume - minTradeVolume + 400)) * 100;
              return (
                <motion.div
                  key={month.month}
                  className="flex-1 flex flex-col items-center gap-2"
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  style={{ transformOrigin: 'bottom' }}
                >
                  <span className="text-xs font-semibold text-foreground hidden sm:block">
                    ${(month.value / 1000).toFixed(1)}T
                  </span>
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-brand-600 to-brand-400 hover:from-orange-500 hover:to-orange-400 transition-colors cursor-pointer relative group"
                    style={{ height: `${heightPercent}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      ${(month.value / 1000).toFixed(1)}T
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">{month.month}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Market Comparison Table */}
      <section className="container-wide py-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-border rounded-xl shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-bold text-foreground">Regional Market Comparison</h3>
            <p className="text-sm text-muted-foreground">Trade statistics by major global markets</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left text-sm font-semibold text-foreground px-6 py-4">Market</th>
                  <th className="text-left text-sm font-semibold text-foreground px-6 py-4">Imports</th>
                  <th className="text-left text-sm font-semibold text-foreground px-6 py-4">Exports</th>
                  <th className="text-left text-sm font-semibold text-foreground px-6 py-4">Growth</th>
                  <th className="text-left text-sm font-semibold text-foreground px-6 py-4">Top Product</th>
                </tr>
              </thead>
              <tbody>
                {marketComparison.map((row, index) => (
                  <tr key={row.market} className="border-t border-border hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{row.market}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{row.imports}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{row.exports}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-green-600">
                        <ArrowUpRight className="w-3 h-3" />
                        {row.growth}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 bg-brand-50 text-brand-700 text-xs font-medium rounded-full">
                        {row.topProduct}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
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
              Want Deeper Trade Insights?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">
              Upgrade to {SITE_NAME} Premium for advanced analytics, custom
              reports, and AI-powered market predictions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors text-lg"
              >
                Explore Premium Plans
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl transition-colors text-lg"
              >
                Request Custom Report
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
