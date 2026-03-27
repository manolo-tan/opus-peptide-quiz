"use client";

import { PHONE_NUMBER, PHONE_HREF, cn } from "@/lib/utils";

interface PhoneCTAProps {
  size?: "sm" | "md" | "lg";
  variant?: "button" | "inline" | "glow" | "outline";
  className?: string;
  label?: string;
}

export default function PhoneCTA({
  size = "md",
  variant = "button",
  className,
  label,
}: PhoneCTAProps) {
  const sizeClasses = {
    sm: "text-sm px-4 py-2",
    md: "text-base px-6 py-3",
    lg: "text-lg px-8 py-4",
  };

  if (variant === "inline") {
    return (
      <a
        href={PHONE_HREF}
        className={cn(
          "font-semibold text-cta hover:text-cta-hover transition-colors",
          className
        )}
      >
        {label || PHONE_NUMBER}
      </a>
    );
  }

  if (variant === "glow") {
    return (
      <a
        href={PHONE_HREF}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-dark-bg font-semibold transition-all glow-gold hover:scale-105",
          sizeClasses[size],
          className
        )}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        {label || `Call ${PHONE_NUMBER}`}
      </a>
    );
  }

  if (variant === "outline") {
    return (
      <a
        href={PHONE_HREF}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl bg-transparent text-white font-semibold border border-white/30 hover:border-primary hover:bg-primary/10 transition-all",
          sizeClasses[size],
          className
        )}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        {label || `Call ${PHONE_NUMBER}`}
      </a>
    );
  }

  return (
    <a
      href={PHONE_HREF}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 text-white font-semibold border border-white/10 hover:bg-white/15 hover:border-white/20 transition-all",
        sizeClasses[size],
        className
      )}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
      {label || PHONE_NUMBER}
    </a>
  );
}
