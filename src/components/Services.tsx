"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Check,
  Code2,
  Globe,
  Palette,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { buildWhatsAppUrl, SERVICES, type ServiceId } from "@/data/siteData";

const SERVICE_ICONS: Record<
  ServiceId,
  React.ComponentType<{ className?: string }>
> = {
  web: Globe,
  mobile: Smartphone,
  ai: Bot,
  software: Code2,
  marketing: TrendingUp,
  branding: Palette,
};

export function Services() {
  return (
    <section
      id="services"
      className="border-t border-slate-800/80 bg-[#0B1221] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            How We Can Help
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Simple Digital Solutions to{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent">
              Grow Your Business
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            One dependable team covering everything—from your website and mobile
            app to helpful AI tools and online marketing.
          </p>
        </div>

        {/* 3-Column Services Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id];
            const waUrl = buildWhatsAppUrl(service.whatsappMessage);

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.42, delay: index * 0.05 }}
                className="group flex flex-col rounded-2xl border border-slate-800 bg-[#131F36] p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-[#172540] hover:shadow-card-hover"
              >
                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-500/15 text-sky-400 transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#3B82F6] group-hover:to-[#6366F1] group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-500/30">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Title & Benefit */}
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {service.benefit}
                </p>

                {/* Key Deliverables */}
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-800 pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-sky-400">
                        <Check className="h-3 w-3 stroke-[2.6]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Direct WhatsApp Service CTA */}
                <div className="mt-6 pt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
                  >
                    <span>Discuss This Service</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
