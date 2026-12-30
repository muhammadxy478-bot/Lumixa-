"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BRAND } from "@/data/siteData";

const TRUST_HIGHLIGHTS = [
  "Fast Turnaround",
  "Dedicated Support",
  "Transparent Pricing",
  "100% Custom Solutions",
] as const;

const BUSINESS_SOLUTIONS = [
  "Business Websites",
  "Online Stores",
  "Mobile Apps",
  "AI Chatbots",
  "Custom Software",
  "SEO & Growth",
] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B1221] pb-20 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Rich Ambient Lighting & Subtle Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-dark-grid opacity-75 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-blue-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-indigo-600/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Clear, Natural Agency Messaging */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300 backdrop-blur-xs sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              <span>Your Digital Partner for Websites, Apps &amp; AI</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
            >
              We Build Websites, Apps &amp; Smart Tools That{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#818CF8] bg-clip-text text-transparent">
                Grow Your Business
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Whether you need a fresh business website, a mobile app for your
              customers, a 24/7 AI assistant, or custom software for your team,{" "}
              <strong className="font-semibold text-white">LUMIXATECH</strong>{" "}
              takes care of design, development, and launch—clearly, honestly,
              and on time.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href="#estimator"
                className="shadow-cta inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-7 py-3.5 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                Get a Free Proposal
                <ArrowRight className="h-4.5 w-4.5" />
              </a>

              <a
                href={BRAND.heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/12 px-6 py-3.5 text-base font-semibold text-emerald-200 transition-all hover:-translate-y-0.5 hover:border-emerald-400/70 hover:bg-emerald-500/20 hover:text-white"
              >
                <MessageCircle className="h-5 w-5 text-emerald-400" />
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Trust Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-9 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-800 pt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6"
            >
              {TRUST_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Real Studio Agency Visual Framed on Deep Slate */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto max-w-xl lg:max-w-none"
            >
              {/* Soft outer glow behind photo card */}
              <div
                className="pointer-events-none absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-blue-500/20 via-indigo-500/15 to-sky-400/20 blur-xl"
                aria-hidden="true"
              />

              {/* Main Framed High-Resolution Image */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-[#15223B]/90 p-2.5 shadow-card-hover backdrop-blur-md sm:p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900">
                  <Image
                    src="/images/hero-agency.jpg"
                    alt="LUMIXATECH modern website and mobile app design showcase on laptop and smartphone"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {/* Subtle top-right live availability pill */}
                  <div className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-[#0B1221]/85 px-3 py-1.5 text-xs font-semibold text-emerald-300 shadow-md backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Available for New Projects
                  </div>
                </div>

                {/* Clean Services Pill Strip directly below image */}
                <div className="mt-3 flex flex-wrap gap-1.5 px-1.5 pb-1">
                  {BUSINESS_SOLUTIONS.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-700/80 bg-[#0E182D] px-2.5 py-1 text-[11px] font-medium text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Floating Top-Left Natural Trust Card */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-2 -top-4 hidden items-center gap-3 rounded-2xl border border-slate-700/90 bg-[#131F36]/95 px-4 py-3 shadow-card-hover backdrop-blur-md sm:flex lg:-left-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-sky-400 ring-1 ring-sky-400/30">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-white">
                    Free Consultation
                  </div>
                  <div className="text-xs text-slate-300">
                    Clear quote before you start
                  </div>
                </div>
              </motion.div>

              {/* Floating Bottom-Right Natural WhatsApp Response Card */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3,
                }}
                className="absolute -bottom-5 right-3 hidden items-center gap-3 rounded-2xl border border-emerald-500/35 bg-[#131F36]/95 px-4 py-3 shadow-card-hover backdrop-blur-md sm:flex lg:-right-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-400/30">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-white">
                    Direct WhatsApp Support
                  </div>
                  <div className="text-xs font-medium text-emerald-300">
                    Usually replies in under 15 min
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
