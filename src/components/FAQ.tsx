"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { BRAND, FAQS } from "@/data/siteData";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-slate-800/80 bg-[#0B1221] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Clear Answers Before You Start
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Simple, honest answers about timelines, pricing, revisions, and
            ongoing support.
          </p>
        </div>

        <div className="mt-12 space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border bg-[#131F36] transition-all duration-200 ${
                  isOpen
                    ? "border-sky-400/45 shadow-card"
                    : "border-slate-800 hover:border-slate-700"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-bold text-white sm:text-[17px]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      isOpen
                        ? "rotate-180 border-sky-400/40 bg-sky-500/15 text-sky-300"
                        : "border-slate-700 bg-[#0E182D] text-slate-400"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                    >
                      <div className="border-t border-slate-800 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                        {item.answer}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom quick WhatsApp nudge */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#131F36] px-6 py-5 text-center shadow-card sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-base font-bold text-white">
              Still have a question?
            </p>
            <p className="text-sm text-slate-300">
              Send us a quick message on WhatsApp—we&apos;re happy to help with
              zero pressure.
            </p>
          </div>
          <a
            href={BRAND.heroWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/25 transition-colors hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
