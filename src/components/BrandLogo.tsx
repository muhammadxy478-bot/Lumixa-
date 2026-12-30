import React from "react";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "dark" | "light";
}

export function BrandLogo({
  className = "",
  size = "md",
  variant = "dark",
}: BrandLogoProps) {
  const iconSize =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-11 w-11" : "h-9 w-9";
  const textSize =
    size === "sm"
      ? "text-lg"
      : size === "lg"
        ? "text-2xl"
        : "text-[1.15rem]";

  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`relative inline-flex ${iconSize} items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#4F46E5] shadow-md shadow-blue-600/25 ${
          isLight ? "ring-1 ring-blue-600/15" : "ring-1 ring-white/15"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 28 28"
          fill="none"
          className="h-5 w-5"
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
      </span>
      <span
        className={`font-display ${textSize} font-extrabold tracking-tight ${
          isLight ? "text-[#0F172A]" : "text-white"
        }`}
      >
        LUMIXA
        <span
          className={
            isLight
              ? "bg-gradient-to-r from-[#2563EB] to-[#4F46E5] bg-clip-text text-transparent"
              : "bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent"
          }
        >
          TECH
        </span>
      </span>
    </span>
  );
}
