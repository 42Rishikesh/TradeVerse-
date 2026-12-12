'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import {
  Clock,
  User,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Search,
  Tag,
  Calendar,
  Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { MOCK_BLOGS } from '@/lib/mock-data';
import { BLOG_CATEGORIES, SITE_NAME } from '@/lib/constants';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredBlogs = selectedCategory === 'All'
    ? MOCK_BLOGS
    : MOCK_BLOGS.filter((blog) => blog.category === selectedCategory);

  const featuredBlog = MOCK_BLOGS[0];
  const otherBlogs = filteredBlogs.filter((b) => b.id !== featuredBlog.id || selectedCategory !== 'All');

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-96 h-96 bg-orange-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-20 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              <span>{SITE_NAME} Blog</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Trade Insights &{' '}
              <span className="text-orange-400">Expert Guides</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl">
              Stay informed with the latest trends in global trade, expert
              shipping guides, trade finance insights, and marketplace updates.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Blog Post */}
      {selectedCategory === 'All' && (
        <section className="container-wide py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href={`/blog/${featuredBlog.slug}`} className="group block">
              <div className="grid md:grid-cols-2 gap-8 bg-white border border-border rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative h-64 md:h-auto bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center overflow-hidden">
                  {featuredBlog.coverImage ? (
                    <img
                      src={featuredBlog.coverImage}
                      alt={featuredBlog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="text-center p-8">
                      <BookOpen className="w-16 h-16 text-brand-400 mx-auto mb-4" />
                      <p className="text-brand-600 font-medium">Featured Article</p>
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-50 text-brand-700 text-xs font-semibold rounded-full w-fit mb-4">
                    <Tag className="w-3 h-3" />
                    {featuredBlog.category}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 group-hover:text-brand-600 transition-colors">
                    {featuredBlog.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {featuredBlog.excerpt}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-brand-200 flex items-center justify-center">
                        <User className="w-4 h-4 text-brand-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{featuredBlog.author.name}</p>
                        <p className="text-xs text-muted-foreground">{featuredBlog.author.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground ml-auto">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {featuredBlog.readTime} min read
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(featuredBlog.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </section>
      )}

      {/* Category Filters */}
      <section className="container-wide pb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {['All', ...BLOG_CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors',
                selectedCategory === cat
                  ? 'bg-brand-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="container-wide py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(selectedCategory === 'All' ? MOCK_BLOGS.slice(1) : filteredBlogs).map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link href={`/blog/${blog.slug}`} className="group block h-full">
                <article className="bg-white border border-border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden h-full flex flex-col">
                  {/* Cover Image */}
                  <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden">
                    {blog.coverImage ? (
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <BookOpen className="w-12 h-12 text-gray-300" />
                    )}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-brand-600 text-white text-xs font-semibold rounded-full">
                        {blog.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-brand-600 transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                      {blog.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-brand-200 flex items-center justify-center">
                          <User className="w-3.5 h-3.5 text-brand-600" />
                        </div>
                        <span className="text-xs font-medium text-foreground">{blog.author.name}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {blog.readTime}m
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {blog.viewCount > 1000 ? `${(blog.viewCount / 1000).toFixed(1)}K` : blog.viewCount}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Articles Found</h3>
            <p className="text-muted-foreground">No articles in this category yet. Check back soon!</p>
          </div>
        )}
      </section>

      {/* Newsletter CTA */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-800 text-white">
        <div className="container-wide py-16 md:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">
              Get weekly trade insights, market trends, and expert guides
              delivered straight to your inbox.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder:text-blue-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
