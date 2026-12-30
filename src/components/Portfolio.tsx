"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  buildWhatsAppUrl,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/siteData";

const PROJECT_IMAGES: Record<
  PortfolioProject["mockupType"],
  { src: string; alt: string }
> = {
  "web-commerce": {
    src: "/images/portfolio-commerce.jpg",
    alt: "Modern Clothing and Retail Online Store displayed on a sleek laptop",
  },
  "ai-copilot": {
    src: "/images/portfolio-ai.jpg",
    alt: "24/7 Clinic Appointment AI Chat Assistant shown on laptop and smartphone",
  },
  "mobile-fintech": {
    src: "/images/portfolio-mobile.jpg",
    alt: "Customer and Rider live delivery tracking mobile app on two smartphones",
  },
  "software-erp": {
    src: "/images/portfolio-software.jpg",
    alt: "Multi-Branch Stock and Billing management portal on desktop monitor",
  },
  "ai-analytics": {
    src: "/images/portfolio-dashboard.jpg",
    alt: "Monthly Sales and Expense business dashboard on tablet and laptop",
  },
  "web-saas": {
    src: "/images/portfolio-website.jpg",
    alt: "Corporate Company Website displayed on sleek MacBook Pro",
  },
};

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="border-t border-slate-800/80 bg-[#0B1221] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
              What We Build
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Featured Work &amp;{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent">
                Solution Showcases
              </span>
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Take a look at the kind of clean websites, mobile apps, AI tools,
              and business portals we craft for our clients.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter portfolio by category"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#3B82F6] to-[#6366F1] text-white shadow-md shadow-blue-500/30"
                      : "border border-slate-700/80 bg-[#131F36] text-slate-300 hover:border-sky-400/40 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const similarUrl = buildWhatsAppUrl(
                `Hi LUMIXATECH, I saw "${project.title}" in your portfolio and I'd like to build something similar for my business.`
              );
              const imageInfo = PROJECT_IMAGES[project.mockupType];

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#131F36] shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-card-hover"
                >
                  {/* Real Studio Showcase Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800 bg-slate-900">
                    <Image
                      src={imageInfo.src}
                      alt={imageInfo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 rounded-full border border-sky-400/35 bg-[#0B1221]/85 px-2.5 py-1 text-[11px] font-semibold text-sky-300 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {project.clientIndustry}
                    </span>

                    <h3 className="mt-2 font-display text-lg font-bold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                      {project.problemSolved}
                    </p>

                    {/* Outcome Highlight Pill */}
                    <div className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg border border-emerald-500/30 bg-emerald-500/12 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      {project.impactMetric}
                    </div>

                    {/* Friendly Feature Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800 pt-4">
                      {project.techStack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-700/80 bg-[#0E182D] px-2 py-0.5 text-[11px] font-medium text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-5">
                      <a
                        href={similarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
                      >
                        Want Something Similar?
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
