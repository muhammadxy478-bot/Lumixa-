"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "lumixatech_intro_seen_v2";
const WELCOME_WORDS = ["Welcome", "to"];
const BRAND_LETTERS = "LUMIXATECH".split("");

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [instantDismiss, setInstantDismiss] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        setInstantDismiss(true);
        setVisible(false);
        return;
      }
    } catch {
      // sessionStorage may be blocked in strict privacy contexts
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setVisible(false);
      document.body.style.overflow = previousOverflow;
    }, 2200);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    document.body.style.overflow = "";
    setVisible(false);
  };

  if (instantDismiss) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="lumixa-preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            opacity: 0.96,
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1221] px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to LUMIXATECH"
        >
          {/* Subtle glowing ambient backdrop */}
          <div
            className="pointer-events-none absolute inset-0 bg-dark-grid opacity-75"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-600/25 via-indigo-600/20 to-sky-500/20 blur-3xl"
            aria-hidden="true"
          />

          {/* Subtle Skip button */}
          <motion.button
            type="button"
            onClick={handleSkip}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.3 }}
            className="absolute right-6 top-6 rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/60 hover:text-white cursor-pointer"
          >
            Skip Intro
          </motion.button>

          {/* Center Kinetic Typography */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#6366F1] shadow-lg shadow-blue-500/35 ring-1 ring-white/20"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 28 28"
                fill="none"
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 6.5V19.5C7 20.6046 7.89543 21.5 9 21.5H19.5"
                  stroke="white"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.5 7L21 13.5M21 7L14.5 13.5"
                  stroke="#BAE6FD"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* "Welcome to LUMIXATECH" */}
            <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 font-display text-3xl font-bold tracking-tight sm:text-5xl md:text-[3.25rem]">
              {WELCOME_WORDS.map((word, index) => (
                <span key={word} className="inline-block overflow-hidden py-1">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.1 + index * 0.12,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block text-white"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}

              <span
                className="inline-flex overflow-hidden py-1"
                aria-label="LUMIXATECH"
              >
                {BRAND_LETTERS.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.34 + idx * 0.04,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#818CF8] bg-clip-text font-extrabold text-transparent"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.72, duration: 0.45 }}
              className="mt-3 text-sm font-medium tracking-wide text-slate-400 sm:text-base"
            >
              Websites, Apps &amp; Smart Digital Solutions for Your Business
            </motion.p>

            {/* Sleek minimal progress bar */}
            <div className="mt-8 h-1 w-56 overflow-hidden rounded-full bg-slate-800 sm:w-64">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#38BDF8] via-[#3B82F6] to-[#6366F1]"
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
