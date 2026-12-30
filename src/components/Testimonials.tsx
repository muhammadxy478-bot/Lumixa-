"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/siteData";

export function Testimonials() {
  return (
    <section className="border-t border-slate-800/80 bg-[#101A2E] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            Client Feedback
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            What Business Owners{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent">
              Say About Us
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Honest feedback from clients whose websites, AI assistants, and
            business portals we built.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.author}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col rounded-2xl border border-slate-800 bg-[#15223B] p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-card-hover"
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex items-center gap-1"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                  {item.projectTag}
                </span>
              </div>

              <div className="relative mt-5 flex-1">
                <Quote
                  className="mb-2 h-6 w-6 text-sky-400/30"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-800 pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/30 to-indigo-500/30 font-display text-sm font-bold text-sky-300 ring-1 ring-sky-400/30">
                  {item.author
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">
                    {item.author}
                  </div>
                  <div className="text-xs text-slate-400">
                    {item.role}, {item.company}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
