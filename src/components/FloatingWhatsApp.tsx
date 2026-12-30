"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/data/siteData";

export function FloatingWhatsApp() {
  return (
    <>
      {/* Desktop & Tablet Floating WhatsApp Button with Crisp Tooltip Pill */}
      <div className="fixed bottom-6 right-6 z-50 hidden items-center gap-3 md:flex">
        <motion.a
          href={BRAND.whatsappBase}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.4, duration: 0.4 }}
          className="rounded-full border border-slate-700 bg-[#15223B]/95 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md transition-all hover:border-emerald-400/60 hover:text-emerald-300"
        >
          Have a project? Chat now!
        </motion.a>

        <a
          href={BRAND.whatsappBase}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with LUMIXATECH on WhatsApp"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/40 transition-transform duration-200 hover:scale-105 hover:bg-emerald-400"
        >
          <span
            className="absolute inset-0 animate-ping rounded-full bg-emerald-400/55"
            style={{ animationDuration: "2.6s" }}
            aria-hidden="true"
          />
          <MessageCircle className="relative z-10 h-6.5 w-6.5" />
        </a>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar (Mobile Only) */}
      <div
        className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-800 bg-[#0B1221]/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(2,6,23,0.65)] backdrop-blur-md md:hidden"
        role="navigation"
        aria-label="Quick Contact Actions"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href={BRAND.phoneHref}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-[#15223B] py-2.5 text-xs font-semibold text-white active:scale-95"
          >
            <Phone className="h-3.5 w-3.5 text-sky-400" />
            <span>Call</span>
          </a>

          <a
            href={BRAND.whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-2.5 text-xs font-semibold text-white shadow-xs active:scale-95"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>

          <a
            href="#estimator"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#6366F1] py-2.5 text-xs font-semibold text-white shadow-xs active:scale-95"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Free Quote</span>
          </a>
        </div>
      </div>
    </>
  );
}
