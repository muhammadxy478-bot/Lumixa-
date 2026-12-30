"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND, NAV_LINKS } from "@/data/siteData";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${
        scrolled ? "shadow-lg shadow-slate-950/20" : "shadow-sm shadow-slate-950/10"
      }`}
    >
      {/* Top Deep Navy Bar (Matches Hero background seamlessly above the white header) */}
      <div className="border-b border-slate-800/80 bg-[#0B1221] text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-xs font-medium sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-sky-400" />
              <span>{BRAND.phoneLocal}</span>
              <span className="hidden text-slate-400 sm:inline">
                ({BRAND.phoneInternational})
              </span>
            </a>
            <a
              href={BRAND.emailHref}
              className="hidden items-center gap-1.5 text-slate-200 transition-colors hover:text-white sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-sky-400" />
              <span>{BRAND.email}</span>
            </a>
          </div>

          <a
            href={BRAND.heroWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25 hover:text-emerald-200"
          >
            <Clock className="h-3 w-3 text-emerald-400" />
            <span>Reply under 15 min on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Main Crisp White Sticky Navigation Bar */}
      <div className="border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <a
            href="#home"
            className="rounded-lg focus-visible:outline-2"
            aria-label="LUMIXATECH Home"
          >
            <BrandLogo variant="light" />
          </a>

          {/* Center: Primary Navigation Links */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#2563EB]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Dual Conversion Buttons */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={BRAND.heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition-all hover:border-emerald-300 hover:bg-emerald-100/80 hover:text-emerald-800"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              WhatsApp Us
            </a>
            <a
              href="#estimator"
              className="shadow-cta inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 lg:hidden cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden border-t border-slate-200 bg-white shadow-xl lg:hidden"
            >
              <div className="space-y-1 px-4 pb-6 pt-3 sm:px-6">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3.5 py-2.5 text-base font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#2563EB]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="grid grid-cols-1 gap-2.5 pt-4 sm:grid-cols-2">
                  <a
                    href={BRAND.heroWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    WhatsApp Us
                  </a>
                  <a
                    href="#estimator"
                    onClick={() => setMobileOpen(false)}
                    className="shadow-cta inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-4 py-3 text-sm font-semibold text-white"
                  >
                    Start a Project
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
