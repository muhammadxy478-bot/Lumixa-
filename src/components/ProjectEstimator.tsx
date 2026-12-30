"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Mail,
  MessageCircle,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  ESTIMATOR_TIMELINES,
  SERVICES,
} from "@/data/siteData";

type TimelineId = (typeof ESTIMATOR_TIMELINES)[number]["id"];

export function ProjectEstimator() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Website Development",
  ]);
  const [timeline, setTimeline] = useState<TimelineId>("standard");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const toggleService = (title: string) => {
    setError("");
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const selectedTimelineObj =
    ESTIMATOR_TIMELINES.find((t) => t.id === timeline) ?? ESTIMATOR_TIMELINES[1];

  const handleNextFromStep1 = () => {
    if (selectedServices.length === 0) {
      setError("Please select at least one service to continue.");
      return;
    }
    setError("");
    setStep(2);
  };

  const validateStep3 = () => {
    if (!name.trim()) {
      setError("Please enter your name.");
      return false;
    }
    if (!contact.trim() || contact.trim().length < 5) {
      setError("Please enter a valid phone number or email address.");
      return false;
    }
    setError("");
    return true;
  };

  const buildSummaryText = () => {
    return [
      "Hi LUMIXATECH! I'd like a free project proposal:",
      "",
      `• Name: ${name.trim()}`,
      `• Contact: ${contact.trim()}`,
      `• Service(s): ${selectedServices.join(", ")}`,
      `• Timeline: ${selectedTimelineObj.label} (${selectedTimelineObj.sublabel})`,
      "",
      "Please share the next steps and estimated quote.",
    ].join("\n");
  };

  const handleSendWhatsApp = () => {
    if (!validateStep3()) return;
    const url = buildWhatsAppUrl(buildSummaryText());
    window.open(url, "_blank", "noopener,noreferrer");
    setFeedback(
      "Opening WhatsApp with your project brief pre-filled! We usually reply in under 15 minutes."
    );
  };

  const handleRequestEmailQuote = () => {
    if (!validateStep3()) return;
    const subject = `Project Quote Request — ${selectedServices.join(", ")} (${name.trim()})`;
    const mailto = buildMailtoUrl(subject, buildSummaryText());
    window.location.href = mailto;
    setFeedback(
      "Your email quote draft is ready to send to muhammadxy478@gmail.com. Prefer quick chat? Tap WhatsApp anytime."
    );
  };

  return (
    <section
      id="estimator"
      className="relative border-t border-slate-800/80 bg-[#101A2E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-sky-400/25 bg-gradient-to-br from-[#162442] via-[#131F36] to-[#17213E] p-6 shadow-card-hover sm:p-10"
        >
          {/* Subtle corner glow */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/15 blur-3xl"
            aria-hidden="true"
          />

          {/* Top Header */}
          <div className="relative flex flex-col gap-4 border-b border-slate-700/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                Quick 30-Second Quote
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Get Your Free Project Quote in 3 Easy Steps
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Pick what you need and when you want to launch—we&apos;ll reply
                with an honest, no-pressure estimate.
              </p>
            </div>

            {/* Stepper Pills */}
            <div className="flex items-center gap-2 self-start sm:self-center">
              {([1, 2, 3] as const).map((s) => {
                const active = step === s;
                const completed = step > s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      if (s < step || (s === 2 && selectedServices.length > 0)) {
                        setError("");
                        setStep(s);
                      }
                    }}
                    className={`flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-[#3B82F6] to-[#6366F1] text-white shadow-md shadow-blue-500/30"
                        : completed
                          ? "border border-sky-400/40 bg-sky-500/15 text-sky-300"
                          : "border border-slate-700 bg-[#0E182D] text-slate-400"
                    }`}
                  >
                    {completed ? <Check className="h-3.5 w-3.5" /> : <span>0{s}</span>}
                    <span className="hidden sm:inline">
                      {s === 1 ? "Services" : s === 2 ? "Timeline" : "Details"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step Content */}
          <div className="relative mt-7 min-h-[220px]">
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="text-sm font-semibold text-white">
                    Step 1: What do you need help with?{" "}
                    <span className="font-normal text-slate-400">
                      (Pick one or more)
                    </span>
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {SERVICES.map((service) => {
                      const isSelected = selectedServices.includes(service.title);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.title)}
                          aria-pressed={isSelected}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                            isSelected
                              ? "border-sky-400 bg-blue-500/20 text-white ring-1 ring-sky-400/30"
                              : "border-slate-700/80 bg-[#0E182D]/90 text-slate-200 hover:border-slate-600 hover:bg-[#152340]"
                          }`}
                        >
                          <div>
                            <div className="text-sm font-bold">
                              {service.shortLabel}
                            </div>
                            <div className="mt-0.5 line-clamp-1 text-xs text-slate-400">
                              {service.title}
                            </div>
                          </div>
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              isSelected
                                ? "border-sky-400 bg-sky-400 text-[#0B1221]"
                                : "border-slate-600 bg-transparent"
                            }`}
                          >
                            {isSelected ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-7 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400">
                      {selectedServices.length} service
                      {selectedServices.length === 1 ? "" : "s"} selected
                    </span>
                    <button
                      type="button"
                      onClick={handleNextFromStep1}
                      className="shadow-cta inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 cursor-pointer"
                    >
                      Next: Project Timeline
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ) : null}

              {step === 2 ? (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="flex items-center gap-2 text-sm font-semibold text-white">
                    <CalendarClock className="h-4 w-4 text-sky-400" />
                    Step 2: When would you like to launch?
                  </p>
                  <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
                    {ESTIMATOR_TIMELINES.map((option) => {
                      const isSelected = timeline === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setTimeline(option.id)}
                          aria-pressed={isSelected}
                          className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                            isSelected
                              ? "border-sky-400 bg-blue-500/20 ring-1 ring-sky-400/30"
                              : "border-slate-700/80 bg-[#0E182D]/90 hover:border-slate-600 hover:bg-[#152340]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-lg font-bold text-white">
                              {option.label}
                            </span>
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                isSelected
                                  ? "border-sky-400 bg-sky-400 text-[#0B1221]"
                                  : "border-slate-600"
                              }`}
                            >
                              {isSelected ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-sky-300">
                            {option.sublabel}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {option.note}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-7 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0E182D] px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="shadow-cta inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 cursor-pointer"
                    >
                      Next: Your Contact Details
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ) : null}

              {step === 3 ? (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="flex items-center gap-2 text-sm font-semibold text-white">
                    <UserCheck className="h-4 w-4 text-sky-400" />
                    Step 3: Where should we send your free quote?
                  </p>

                  {/* Summary Strip */}
                  <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-700/80 bg-[#0E182D] px-4 py-2.5 text-xs text-slate-300">
                    <span className="font-semibold text-white">Selected:</span>
                    <span>{selectedServices.join(", ")}</span>
                    <span className="text-slate-600">•</span>
                    <span className="font-semibold text-sky-300">
                      {selectedTimelineObj.label}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="estimator-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
                      >
                        Your Name *
                      </label>
                      <input
                        id="estimator-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setError("");
                        }}
                        placeholder="e.g., Ali Raza"
                        className="w-full rounded-xl border border-slate-700 bg-[#0E182D] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="estimator-contact"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
                      >
                        Phone / WhatsApp or Email *
                      </label>
                      <input
                        id="estimator-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          setError("");
                        }}
                        placeholder="e.g., +92 300 1234567 or you@company.com"
                        className="w-full rounded-xl border border-slate-700 bg-[#0E182D] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-[#0E182D] px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={handleRequestEmailQuote}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#0E182D] px-5 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-sky-400/50 hover:bg-slate-800 hover:text-white cursor-pointer"
                      >
                        <Mail className="h-4 w-4 text-sky-400" />
                        Request Email Quote
                      </button>

                      <button
                        type="button"
                        onClick={handleSendWhatsApp}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 hover:bg-emerald-400 cursor-pointer"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Directly on WhatsApp
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Validation or Confirmation Banner */}
            {error ? (
              <p className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2.5 text-xs font-medium text-rose-200">
                {error}
              </p>
            ) : null}

            {feedback ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-3 text-xs font-medium text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{feedback}</span>
              </div>
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
