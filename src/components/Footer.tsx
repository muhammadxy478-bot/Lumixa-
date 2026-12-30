import React from "react";
import { Globe, Mail, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND, NAV_LINKS, SERVICES } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#080E1B] pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="LUMIXATECH Home">
              <BrandLogo />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Your friendly digital partner for modern websites, mobile apps,
              smart AI chatbots, custom business tools, and online growth.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {BRAND.responsePromise}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-sky-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 transition-colors hover:text-sky-400"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-sky-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                  <span>
                    {BRAND.phoneLocal} ({BRAND.phoneInternational})
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-sky-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-sky-400"
                >
                  <Globe className="h-4 w-4 shrink-0 text-sky-400" />
                  <span>{BRAND.domain}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/90 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>{BRAND.copyright}</p>
          <div className="flex items-center gap-5">
            <a href="#estimator" className="hover:text-sky-400">
              Free Quote
            </a>
            <a href="#faq" className="hover:text-sky-400">
              FAQ
            </a>
            <a href="#contact" className="hover:text-sky-400">
              Direct Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
