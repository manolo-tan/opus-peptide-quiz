"use client";

import Link from "next/link";
import Image from "next/image";
import { PHONE_HREF, PHONE_NUMBER } from "@/lib/utils";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4">
        <div className="flex items-center justify-between h-12 sm:h-14 px-4 sm:px-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/opus-logo.png"
              alt="OPUS"
              width={32}
              height={32}
              className="h-8 w-auto"
            />
          </Link>
          <div className="flex items-center gap-4 sm:gap-6">
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/peptides"
                className="text-sm text-text-muted hover:text-primary transition-colors font-body"
              >
                Peptides
              </Link>
              <Link
                href="/about"
                className="text-sm text-text-muted hover:text-primary transition-colors font-body"
              >
                About
              </Link>
            </nav>
            {/* Full button on sm+, icon-only on mobile */}
            <a
              href={PHONE_HREF}
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 text-white text-sm font-semibold border border-white/10 hover:bg-primary hover:text-dark-bg hover:border-primary transition-all px-4 py-2 font-body"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {PHONE_NUMBER}
            </a>
            <a
              href={PHONE_HREF}
              className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 text-white border border-white/10 hover:bg-primary hover:text-dark-bg transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
