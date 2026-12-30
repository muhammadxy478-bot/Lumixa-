"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code, Compass, PhoneCall, Rocket } from "lucide-react";
import { PROCESS_STEPS } from "@/data/siteData";

const STEP_ICONS = [PhoneCall, Compass, Code, Rocket];

export function Process() {
  return (
    <section
      id="process"
      className="border-t border-slate-800/80 bg-[#101A2E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            How We Work
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            From Idea to Launch in{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent">
              Four Simple Steps
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            No confusing tech talk—just clear milestones, honest timelines, and
            regular previews so you always feel comfortable.
          </p>
        </div>

        {/* Horizontal Desktop Timeline / Vertical Mobile Timeline */}
        <div className="relative mt-16">
          <div
            className="pointer-events-none absolute left-[12%] right-[12%] top-9 hidden h-0.5 bg-gradient-to-r from-sky-500/30 via-indigo-500/40 to-sky-500/30 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index];
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative flex flex-col rounded-2xl border border-slate-800 bg-[#15223B] p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-card-hover"
                >
                  <div className="flex items-center justify-between">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#6366F1] text-white shadow-md shadow-blue-500/30">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="text-right">
                      <span className="font-display text-2xl font-extrabold text-slate-700">
                        {step.number}
                      </span>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                        {step.duration}
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
