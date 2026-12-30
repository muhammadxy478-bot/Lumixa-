"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MessageCircle,
  Users,
} from "lucide-react";
import { BRAND } from "@/data/siteData";

const ABOUT_PILLARS = [
  "Websites, mobile apps, AI assistants & marketing under one roof",
  "Weekly live previews on WhatsApp so you always know where things stand",
  "Clear, plain-English communication with zero confusing tech jargon",
  "Ongoing help and updates whenever your business grows",
] as const;

export function AboutAgency() {
  return (
    <section
      id="about"
      className="border-t border-slate-800/80 bg-[#101A2E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Authentic Team Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-[#15223B] p-2.5 shadow-card">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900">
                <Image
                  src="/images/about-team.jpg"
                  alt="LUMIXATECH team collaborating around a laptop in a bright modern office"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Bottom-Left Floating Team Highlight Card */}
            <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-slate-700/90 bg-[#131F36]/95 p-4 shadow-card-hover backdrop-blur-md sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-sky-400 ring-1 ring-sky-400/30">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white">
                  Your Dedicated Digital Team
                </p>
                <p className="text-xs text-slate-300">
                  Design, development &amp; growth working together for you
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Natural Agency Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Award className="h-3.5 w-3.5" />
              About LUMIXATECH
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              A Practical, Friendly Team Helping{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent">
                Businesses Go Digital
              </span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              At <strong className="font-semibold text-white">LUMIXATECH</strong>, we
              believe getting a modern website, mobile app, or smart AI tool
              should feel straightforward and stress-free. We take time to
              understand how your business actually works, show you designs
              before building, and stay reachable at every step.
            </p>

            <ul className="mt-6 space-y-3">
              {ABOUT_PILLARS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-200 sm:text-[15px]"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sky-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#estimator"
                className="shadow-cta inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={BRAND.heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/12 px-5 py-3 text-sm font-semibold text-emerald-200 transition-colors hover:border-emerald-400/70 hover:bg-emerald-500/20 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
