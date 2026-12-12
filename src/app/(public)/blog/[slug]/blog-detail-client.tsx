'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import {
  Clock,
  User,
  Calendar,
  Tag,
  ArrowLeft,
  Share2,
  Globe,
  MessageCircle,
  Link2,
  BookOpen,
  Eye,
  ArrowRight,
  Copy,
} from 'lucide-react';
import type { BlogPost } from '@/lib/types';

interface BlogDetailClientProps {
  blog: BlogPost;
  relatedBlogs: BlogPost[];
}

export default function BlogDetailClient({ blog, relatedBlogs }: BlogDetailClientProps) {
  return (
    <main className="min-h-screen bg-white">
      {/* Cover Image Hero */}
      <section className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors text-sm mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full">
                <Tag className="w-3 h-3" />
                {blog.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 max-w-4xl">
              {blog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-white">{blog.author.name}</p>
                  <p className="text-sm text-blue-200">{blog.author.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-blue-200">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {new Date(blog.publishedAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {blog.readTime} min read
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4" />
                  {blog.viewCount.toLocaleString("en-US")} views
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="container-wide py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-8"
          >
            <div className="prose prose-lg max-w-none text-foreground">
              <p className="text-xl text-muted-foreground leading-relaxed">
                {blog.excerpt}
              </p>

              <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Introduction to Global Trade Trends</h2>
              <p className="text-foreground/80 leading-relaxed">
                The global trade landscape is rapidly evolving with technological advancements, shifting geopolitical dynamics, and changing consumer preferences driving new opportunities for businesses of all sizes. Understanding these trends is crucial for any company looking to expand its international presence and optimize its supply chain.
              </p>

              <p className="text-foreground/80 leading-relaxed">
                In this comprehensive guide, we explore the key factors shaping global trade in 2026, from emerging markets to new product categories that are seeing unprecedented demand. Whether you&apos;re a seasoned exporter or just getting started with international trade, these insights will help you make informed sourcing and selling decisions.
              </p>

              <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Key Market Drivers</h2>
              <p className="text-foreground/80 leading-relaxed">
                Several factors are converging to create exciting opportunities in global trade. The rise of e-commerce B2B platforms has dramatically reduced the barriers to international trade, allowing small and medium enterprises to access global markets that were previously only available to large corporations.
              </p>

              <ul className="space-y-2 my-6">
                <li className="text-foreground/80"><strong className="text-foreground">Digital Transformation:</strong> B2B marketplaces and digital trade platforms are streamlining the entire procurement process, from supplier discovery to payment settlement.</li>
                <li className="text-foreground/80"><strong className="text-foreground">Sustainability Demand:</strong> Growing consumer awareness is driving demand for sustainably sourced products, creating new market segments for certified organic, fair trade, and eco-friendly goods.</li>
                <li className="text-foreground/80"><strong className="text-foreground">Supply Chain Diversification:</strong> Companies are increasingly diversifying their supply chains across multiple countries to reduce risk and improve resilience.</li>
                <li className="text-foreground/80"><strong className="text-foreground">Free Trade Agreements:</strong> New bilateral and multilateral trade agreements are reducing tariffs and simplifying customs procedures for many product categories.</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Emerging Opportunities</h2>
              <p className="text-foreground/80 leading-relaxed">
                The electric vehicle (EV) sector continues to present enormous opportunities for component suppliers, with global EV sales expected to reach 30 million units by 2030. Similarly, the renewable energy sector is creating demand for solar panels, wind turbine components, and energy storage solutions.
              </p>

              <p className="text-foreground/80 leading-relaxed">
                The healthcare and medical devices sector is another area of rapid growth, accelerated by increased global health awareness. Sustainable textiles and organic food products are also seeing strong demand growth, particularly in European and North American markets.
              </p>

              <div className="bg-brand-50 border border-brand-200 rounded-xl p-6 my-8">
                <h3 className="text-lg font-bold text-brand-800 mb-2">💡 Key Takeaway</h3>
                <p className="text-brand-700">
                  The most successful exporters in 2026 will be those who combine quality products with digital capabilities, sustainable practices, and reliable logistics partnerships. Platforms like TradeVerse make it easier than ever to connect with verified buyers and suppliers worldwide.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Conclusion</h2>
              <p className="text-foreground/80 leading-relaxed">
                The future of global trade is bright for businesses that are willing to adapt and innovate. By staying informed about market trends, leveraging digital platforms, and building strong relationships with verified partners, companies of all sizes can tap into the enormous potential of international trade.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-border">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-gray-100 text-gray-600 text-sm font-medium rounded-lg"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </motion.article>

          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-4"
          >
            {/* Share Buttons */}
            <div className="bg-white border border-border rounded-xl shadow-sm p-6 mb-6 sticky top-6">
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Share Article
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: Globe, label: 'Facebook', color: 'bg-blue-600 hover:bg-blue-700' },
                  { icon: MessageCircle, label: 'Twitter', color: 'bg-sky-500 hover:bg-sky-600' },
                  { icon: Link2, label: 'LinkedIn', color: 'bg-blue-700 hover:bg-blue-800' },
                  { icon: Copy, label: 'Copy Link', color: 'bg-gray-600 hover:bg-gray-700' },
                ].map((social) => (
                  <button
                    key={social.label}
                    className={`flex items-center gap-2 px-4 py-2 text-white text-sm font-medium rounded-lg transition-colors ${social.color}`}
                    aria-label={`Share on ${social.label}`}
                  >
                    <social.icon className="w-4 h-4" />
                    {social.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Author Card */}
            <div className="bg-white border border-border rounded-xl shadow-sm p-6 mb-6">
              <h3 className="text-lg font-bold text-foreground mb-4">About the Author</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-brand-200 flex items-center justify-center">
                  <User className="w-6 h-6 text-brand-600" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{blog.author.name}</p>
                  <p className="text-sm text-muted-foreground">{blog.author.role}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Expert trade analyst with over 10 years of experience in international commerce, market research, and supply chain optimization.
              </p>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* Related Posts */}
      <section className="bg-gray-50 border-t border-border">
        <div className="container-wide py-16 md:py-20">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Related Articles</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedBlogs.map((related, index) => (
              <motion.div
                key={related.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link href={`/blog/${related.slug}`} className="group block">
                  <article className="bg-white border border-border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
                    <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <BookOpen className="w-10 h-10 text-gray-300" />
                    </div>
                    <div className="p-5">
                      <span className="px-2.5 py-1 bg-brand-50 text-brand-700 text-xs font-semibold rounded-full">
                        {related.category}
                      </span>
                      <h3 className="text-base font-bold text-foreground mt-3 mb-2 line-clamp-2 group-hover:text-brand-600 transition-colors">
                        {related.title}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{related.author.name}</span>
                        <span>·</span>
                        <span>{related.readTime} min read</span>
                      </div>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
