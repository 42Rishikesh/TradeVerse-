"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { MOCK_BLOGS } from "@/lib/mock-data";
import { ArrowRight, Clock, User } from "lucide-react";
import { usePreferencesStore } from "@/lib/store/preferences-store";
import { TRANSLATIONS } from "@/lib/i18n";

export function BlogPreview() {
  const language = usePreferencesStore((s) => s.language);
  const s = (TRANSLATIONS[language] ?? TRANSLATIONS.en).sections;

  return (
    <section className="py-20 bg-muted/30">
      <div className="container-wide">
        <div className="flex items-end justify-between mb-12">
          <div>
            <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              {s.insightsAndGuides}
            </motion.span>
            <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl md:text-4xl font-bold text-foreground mt-2">
              {s.latestFromBlog}
            </motion.h2>
          </div>
          <Link href="/blog" className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-primary">
            {s.allArticles} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_BLOGS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/blog/${post.slug}`} className="block bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300 h-full">
                <div className="aspect-[16/9] bg-gradient-to-br from-blue-50 to-blue-100 relative overflow-hidden">
                  {post.coverImage && (
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                        <User className="h-3.5 w-3.5 text-blue-700" />
                      </div>
                      <span className="text-xs text-muted-foreground">{post.author.name}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime} min read
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
