"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Send,
  X,
} from "lucide-react";
import {
  BRAND,
  buildMailtoUrl,
  buildWhatsAppUrl,
  SERVICES,
} from "@/data/siteData";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  details: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  details?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    service: SERVICES[0].title,
    details: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [toast, setToast] = useState<{ title: string; body: string } | null>(
    null
  );

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 5500);
    return () => window.clearTimeout(t);
  }, [toast]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!form.details.trim() || form.details.trim().length < 10) {
      nextErrors.details =
        "Please share a few details about your project (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formatMessage = () =>
    [
      "Hi LUMIXATECH! New project inquiry from lumixatech.com:",
      "",
      `• Name: ${form.name.trim()}`,
      `• Email: ${form.email.trim()}`,
      `• Phone / WhatsApp: ${form.phone.trim()}`,
      `• Service: ${form.service}`,
      `• Project Details: ${form.details.trim()}`,
    ].join("\n");

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const url = buildWhatsAppUrl(formatMessage());
    window.open(url, "_blank", "noopener,noreferrer");
    setToast({
      title: "Inquiry Ready on WhatsApp!",
      body: "Your message has been prepared for +92 329 2208744. Expect a reply in under 15 minutes.",
    });
  };

  const handleSubmitEmail = () => {
    if (!validate()) return;
    const subject = `Project Inquiry: ${form.service} — ${form.name.trim()}`;
    const url = buildMailtoUrl(subject, formatMessage());
    window.location.href = url;
    setToast({
      title: "Email Draft Prepared!",
      body: `Your inquiry for ${form.service} is ready to send to ${BRAND.email}.`,
    });
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-slate-800/80 bg-[#101A2E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            Let&apos;s Build Together
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Let&apos;s Talk About Your{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent">
              Project Idea
            </span>
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Reach out directly on WhatsApp, call us, or fill out the short form
            below—we&apos;ll reply quickly with a clear, friendly quote.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Contact Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Fast Response Badge */}
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/12 px-5 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-sm">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  Fast Response Promise
                </p>
                <p className="text-sm font-bold text-white">
                  {BRAND.responsePromise}
                </p>
              </div>
            </div>

            {/* Phone / WhatsApp Card */}
            <div className="rounded-2xl border border-slate-800 bg-[#15223B] p-5 transition-colors hover:border-sky-400/40">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-500/15 text-sky-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    {BRAND.phoneLocal}{" "}
                    <span className="text-sm font-medium text-slate-400">
                      ({BRAND.phoneInternational})
                    </span>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={BRAND.phoneHref}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0E182D] px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5 text-sky-400" />
                      Call Now
                    </a>
                    <a
                      href={BRAND.whatsappBase}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-400"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Open WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <a
              href={BRAND.emailHref}
              className="group flex items-start gap-4 rounded-2xl border border-slate-800 bg-[#15223B] p-5 transition-all hover:border-sky-400/40 hover:bg-[#192845]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-500/15 text-sky-400">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Direct Email
                </p>
                <p className="mt-1 font-display text-base font-bold text-white group-hover:text-sky-300">
                  {BRAND.email}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Email us your project ideas or questions anytime
                </p>
              </div>
            </a>

            {/* Website Card */}
            <a
              href={BRAND.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-2xl border border-slate-800 bg-[#15223B] p-5 transition-all hover:border-sky-400/40 hover:bg-[#192845]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-500/15 text-sky-400">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Official Website
                </p>
                <p className="mt-1 font-display text-base font-bold text-white group-hover:text-sky-300">
                  {BRAND.domain}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Working with local &amp; international clients
                </p>
              </div>
            </a>
          </div>

          {/* Right Column: Clean Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmitWhatsApp}
              noValidate
              className="rounded-3xl border border-slate-800 bg-[#15223B] p-6 shadow-card sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-white">
                Tell Us About Your Project
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Share a quick overview and choose how you prefer to send it.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Muhammad Ahmed"
                    className={`w-full rounded-xl border bg-[#0E182D] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-500/20"
                        : "border-slate-700 focus:border-sky-400 focus:ring-sky-400/20"
                    }`}
                  />
                  {errors.name ? (
                    <p className="mt-1 text-xs text-rose-300">{errors.name}</p>
                  ) : null}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="you@company.com"
                    className={`w-full rounded-xl border bg-[#0E182D] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-500/20"
                        : "border-slate-700 focus:border-sky-400 focus:ring-sky-400/20"
                    }`}
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-rose-300">{errors.email}</p>
                  ) : null}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+92 329 2208744"
                    className={`w-full rounded-xl border bg-[#0E182D] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-500/20"
                        : "border-slate-700 focus:border-sky-400 focus:ring-sky-400/20"
                    }`}
                  />
                  {errors.phone ? (
                    <p className="mt-1 text-xs text-rose-300">{errors.phone}</p>
                  ) : null}
                </div>

                {/* Service Dropdown */}
                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
                  >
                    Service Needed
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={(e) => updateField("service", e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-[#0E182D] px-4 py-3 text-sm text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                  >
                    {SERVICES.map((service) => (
                      <option
                        key={service.id}
                        value={service.title}
                        className="bg-[#0E182D] text-white"
                      >
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Details */}
              <div className="mt-4">
                <label
                  htmlFor="contact-details"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
                >
                  Project Details *
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  value={form.details}
                  onChange={(e) => updateField("details", e.target.value)}
                  placeholder="Briefly describe what you want to build or any questions you have..."
                  className={`w-full resize-none rounded-xl border bg-[#0E182D] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                    errors.details
                      ? "border-rose-400 focus:border-rose-400 focus:ring-rose-500/20"
                      : "border-slate-700 focus:border-sky-400 focus:ring-sky-400/20"
                  }`}
                />
                {errors.details ? (
                  <p className="mt-1 text-xs text-rose-300">{errors.details}</p>
                ) : null}
              </div>

              {/* Dual Submit Actions */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="shadow-cta inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 cursor-pointer"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  Submit &amp; Open WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleSubmitEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#0E182D] px-6 py-3.5 text-sm font-semibold text-slate-200 transition-all hover:border-sky-400/50 hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <Send className="h-4 w-4 text-sky-400" />
                  Send via Email
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Confirmation Toast */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-24 right-4 z-[80] max-w-sm rounded-2xl border border-emerald-500/40 bg-[#131F36] p-4 shadow-2xl sm:bottom-8 sm:right-6"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="font-display text-sm font-bold text-white">
                  {toast.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {toast.body}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss notification"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
