'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import {
  FileText,
  MapPin,
  Calendar,
  MessageSquare,
  Filter,
  Plus,
  X,
  Upload,
  ArrowRight,
  Globe,
  Clock,
  DollarSign,
  Package,
  Users,
  Search,
  Send,
  Loader2,
  Check,
} from 'lucide-react';
import { cn, formatCurrency, timeAgo } from '@/lib/utils';
import { MOCK_RFQS } from '@/lib/mock-data';
import { CATEGORIES, SITE_NAME } from '@/lib/constants';
import type { RFQStatus } from '@/lib/types';

const statusColors: Record<string, { bg: string; text: string; label: string }> = {
  open: { bg: 'bg-green-100', text: 'text-green-700', label: 'Open' },
  in_progress: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'In Progress' },
  quoted: { bg: 'bg-purple-100', text: 'text-purple-700', label: 'Quoted' },
  closed: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Closed' },
  expired: { bg: 'bg-red-100', text: 'text-red-700', label: 'Expired' },
};

export default function RFQMarketplacePage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [apiRFQs, setApiRFQs] = useState<any[] | null>(null);
  const [loadingApi, setLoadingApi] = useState(true);

  useEffect(() => {
    const sp = new URLSearchParams();
    if (selectedStatus !== 'all') sp.set('status', selectedStatus);
    fetch(`/api/rfqs?limit=20&${sp.toString()}`)
      .then(r => r.json())
      .then(data => setApiRFQs(data.rfqs || []))
      .catch(() => setApiRFQs(null))
      .finally(() => setLoadingApi(false));
  }, [selectedStatus, showModal]);

  // Map API rfqs to display format, with mock fallback
  const allRFQs = (apiRFQs && apiRFQs.length > 0) ? apiRFQs.map((r: any) => ({
    id: r.id,
    productName: r.title,
    description: r.description || '',
    quantity: r.quantity,
    unit: r.quantityUnit || r.quantity_unit || 'pieces',
    destinationCountry: r.destination || 'Global',
    destinationFlag: '🌍',
    targetPrice: r.targetPrice ?? r.target_price ?? null,
    currency: r.currency || 'USD',
    deadline: r.deadline,
    status: r.status || 'open',
    quotationCount: r.quoteCount ?? r.quote_count ?? 0,
    createdAt: r.createdAt || r.created_at || '',
    buyer: { name: 'Buyer', country: r.destination || '', countryFlag: '🌍' },
  })) : MOCK_RFQS;

  const filteredRFQs = allRFQs.filter((rfq: any) => {
    if (searchQuery && !rfq.productName.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-80 h-80 bg-orange-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
                <FileText className="w-4 h-4" />
                <span>RFQ Marketplace</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                Post Your{' '}
                <span className="text-orange-400">Sourcing Request</span>
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-xl">
                Tell us what you need, and let verified suppliers from around the
                world send you competitive quotations. Fast, free, and secure.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setShowModal(true)}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors text-lg"
                >
                  <Plus className="w-5 h-5" />
                  Post RFQ Now
                </button>
                <Link
                  href="#active-rfqs"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl transition-colors text-lg"
                >
                  Browse Active RFQs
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
                { icon: Send, label: 'Post Request', value: 'Free & Fast' },
                { icon: Users, label: 'Get Quotes', value: 'From Verified Suppliers' },
                { icon: DollarSign, label: 'Compare Prices', value: 'Best Deals' },
                { icon: Globe, label: 'Global Reach', value: '190+ Countries' },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5"
                >
                  <item.icon className="w-8 h-8 text-orange-400 mb-3" />
                  <p className="font-semibold text-white">{item.label}</p>
                  <p className="text-sm text-blue-200">{item.value}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-gray-50 border-b border-border">
        <div className="container-wide py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Post Your RFQ', desc: 'Describe what you need, quantity, and destination' },
              { step: '2', title: 'Receive Quotations', desc: 'Verified suppliers send you competitive quotes' },
              { step: '3', title: 'Compare & Negotiate', desc: 'Review quotes, chat with suppliers directly' },
              { step: '4', title: 'Place Order', desc: 'Finalize terms and place your order securely' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Active RFQs */}
      <section id="active-rfqs" className="container-wide py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Active RFQs</h2>
            <p className="text-muted-foreground mt-1">Browse sourcing requests from buyers worldwide</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors self-start"
          >
            <Plus className="w-4 h-4" />
            Post RFQ
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search RFQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Search RFQs"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {['all', 'open', 'in_progress', 'quoted', 'closed'].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={cn(
                  'px-4 py-2.5 text-sm font-medium rounded-lg transition-colors capitalize',
                  selectedStatus === status
                    ? 'bg-brand-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                )}
              >
                {status === 'all' ? 'All' : status.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* RFQ Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredRFQs.map((rfq, index) => {
            const statusStyle = statusColors[rfq.status];
            return (
              <motion.div
                key={rfq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
                      <span className="text-lg">{rfq.buyer.countryFlag}</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{rfq.buyer.name}</p>
                      <p className="text-xs text-muted-foreground">{rfq.buyer.country}</p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'px-3 py-1 text-xs font-medium rounded-full',
                      statusStyle.bg,
                      statusStyle.text
                    )}
                  >
                    {statusStyle.label}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2">{rfq.productName}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{rfq.description}</p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="w-4 h-4" />
                    <span>{rfq.quantity.toLocaleString("en-US")} {rfq.unit}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{rfq.destinationFlag} {rfq.destinationCountry}</span>
                  </div>
                  {rfq.deadline && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>Due: {new Date(rfq.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  )}
                  {rfq.targetPrice && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <DollarSign className="w-4 h-4" />
                      <span>Target: {formatCurrency(rfq.targetPrice, rfq.currency)}/{rfq.unit}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm">
                    <MessageSquare className="w-4 h-4 text-brand-600" />
                    <span className="text-brand-600 font-medium">{rfq.quotationCount} quotations</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>Posted {timeAgo(rfq.createdAt)}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredRFQs.length === 0 && (
          <div className="text-center py-16">
            <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No RFQs Found</h3>
            <p className="text-muted-foreground mb-6">Try adjusting your filters or post your own sourcing request.</p>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
            >
              <Plus className="w-4 h-4" />
              Post RFQ
            </button>
          </div>
        )}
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
              Are You a Supplier?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">
              Browse active sourcing requests and submit your best quotations. Reach buyers from 190+ countries on {SITE_NAME}.
            </p>
            <Link
              href="/suppliers"
              className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors text-lg"
            >
              Start Quoting
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Post RFQ Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowModal(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label="Post a new RFQ"
            >
              <div className="sticky top-0 bg-white border-b border-border px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
                <div>
                  <h2 className="text-xl font-bold text-foreground">Post a New RFQ</h2>
                  <p className="text-sm text-muted-foreground">Fill in your sourcing requirements</p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form
                className="p-6 space-y-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const fd = new FormData(form);
                  try {
                    const res = await fetch('/api/rfqs', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        title: fd.get('product'),
                        description: fd.get('description'),
                        quantity: parseInt(fd.get('quantity') as string),
                        quantityUnit: fd.get('unit') || 'pieces',
                        destination: fd.get('destination'),
                        targetPrice: fd.get('targetPrice') ? parseFloat(fd.get('targetPrice') as string) : undefined,
                        currency: 'USD',
                      }),
                    });
                    if (res.ok) {
                      setShowModal(false);
                      setApiRFQs(null);
                      setLoadingApi(true);
                    } else {
                      const data = await res.json();
                      alert(data.error || 'Failed to create RFQ. Please login first.');
                    }
                  } catch {
                    alert('Network error');
                  }
                }}
              >
                <div>
                  <label htmlFor="rfq-product" className="block text-sm font-medium text-foreground mb-1.5">
                    Product Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="rfq-product"
                    name="product"
                    type="text"
                    required
                    placeholder="e.g., Custom PCB Assembly"
                    className="w-full px-4 py-2.5 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div>
                  <label htmlFor="rfq-description" className="block text-sm font-medium text-foreground mb-1.5">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="rfq-description"
                    name="description"
                    rows={4}
                    required
                    placeholder="Describe your requirements in detail..."
                    className="w-full px-4 py-2.5 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="rfq-quantity" className="block text-sm font-medium text-foreground mb-1.5">
                      Quantity <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="rfq-quantity"
                      name="quantity"
                      type="number"
                      required
                      placeholder="e.g., 1000"
                      className="w-full px-4 py-2.5 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-unit" className="block text-sm font-medium text-foreground mb-1.5">
                      Unit
                    </label>
                    <select
                      id="rfq-unit"
                      name="unit"
                      className="w-full px-4 py-2.5 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option>Pieces</option>
                      <option>Kg</option>
                      <option>Meters</option>
                      <option>Liters</option>
                      <option>Tons</option>
                      <option>Sets</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="rfq-destination" className="block text-sm font-medium text-foreground mb-1.5">
                      Destination Country <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="rfq-destination"
                      name="destination"
                      type="text"
                      required
                      placeholder="e.g., United States"
                      className="w-full px-4 py-2.5 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-target-price" className="block text-sm font-medium text-foreground mb-1.5">
                      Target Price (USD)
                    </label>
                    <input
                      id="rfq-target-price"
                      name="targetPrice"
                      type="number"
                      step="0.01"
                      placeholder="e.g., 12.50"
                      className="w-full px-4 py-2.5 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Attachments
                  </label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-brand-400 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Drag & drop files here, or{' '}
                      <span className="text-brand-600 font-medium">click to browse</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PDF, DOC, JPG, PNG (max 10MB each)
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
                  >
                    Submit RFQ
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-6 py-3 border border-border text-foreground hover:bg-gray-50 font-medium rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
