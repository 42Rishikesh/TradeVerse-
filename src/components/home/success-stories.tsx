"use client";

import { motion } from "motion/react";
import { MOCK_SUCCESS_STORIES } from "@/lib/mock-data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function SuccessStories() {
  return (
    <section className="py-20 bg-white">
      <div className="container-wide">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-orange-500 uppercase tracking-wider"
          >
            Real Results
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-foreground mt-2"
          >
            Success Stories
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_SUCCESS_STORIES.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300 h-full flex flex-col">
                <div className="aspect-[16/9] bg-gradient-to-br from-blue-100 to-orange-100 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-black text-blue-600">{story.stat}</div>
                      <div className="text-sm font-medium text-blue-600/70 mt-1">{story.statLabel}</div>
                    </div>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-xs text-muted-foreground">{story.company} · {story.country}</span>
                  <h3 className="text-base font-semibold text-foreground mt-1.5 leading-snug group-hover:text-primary transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 flex-1 leading-relaxed">
                    {story.excerpt}
                  </p>
                  <Link href="#" className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-3">
                    Read Story <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
