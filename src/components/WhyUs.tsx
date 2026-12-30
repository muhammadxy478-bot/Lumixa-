"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  Handshake,
  MessageSquareHeart,
  ShieldCheck,
} from "lucide-react";
import { BRAND, WHY_US_BENEFITS } from "@/data/siteData";

const BENEFIT_ICONS = [
  ShieldCheck,
  MessageSquareHeart,
  Code2,
  Clock,
  Handshake,
];

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="border-t border-slate-800/80 bg-[#0B1221] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Risk-Reversal Pitch & Guarantee Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:sticky lg:top-28 lg:col-span-5"
          >
            <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
              Why Choose LUMIXATECH
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              A Friendly, Reliable Team{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent">
                You Can Count On
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Business owners work with LUMIXATECH when they want honest advice,
              quick replies, and a finished website or app that actually helps
              their day-to-day business—without unnecessary stress.
            </p>

            {/* Simple Client Promise Box */}
            <div className="mt-7 rounded-2xl border border-sky-400/25 bg-[#131F36] p-6 shadow-card">
              <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                <CheckCircle2 className="h-5 w-5 text-sky-400" />
                Our Simple Client Promise
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  You own 100% of your website, app &amp; accounts
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  Review live progress every week before the next payment
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  Message us directly on WhatsApp whenever you need help
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#estimator"
                  className="shadow-cta inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
                >
                  Get a Free Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0E182D] px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
                >
                  Chat With Us
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 5 Benefit Cards */}
          <div className="space-y-4 lg:col-span-7">
            {WHY_US_BENEFITS.map((benefit, index) => {
              const Icon = BENEFIT_ICONS[index];
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-[#131F36] p-6 shadow-card transition-all duration-300 hover:border-sky-400/40 hover:bg-[#172540]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-500/15 text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
