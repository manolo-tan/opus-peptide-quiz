import Link from "next/link";
import Image from "next/image";
import { PHONE_NUMBER, PHONE_HREF } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="border-t border-dark-border bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/opus-logo.png"
                alt="OPUS"
                width={32}
                height={32}
                className="h-8 w-auto"
              />
            </div>
            <p className="text-text-dim text-sm leading-relaxed font-body">
              Medical-grade peptide protocols personalized to your unique health goals through science-backed recommendations.
            </p>
          </div>
          <div>
            <h4 className="font-display font-black text-white mb-4 text-sm">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2.5">
              <Link
                href="/quiz"
                className="text-text-muted hover:text-primary text-sm transition-colors font-body"
              >
                Take the Quiz
              </Link>
              <Link
                href="/peptides"
                className="text-text-muted hover:text-primary text-sm transition-colors font-body"
              >
                Peptide Library
              </Link>
              <Link
                href="/about"
                className="text-text-muted hover:text-primary text-sm transition-colors font-body"
              >
                About Us
              </Link>
            </nav>
          </div>
          <div>
            <h4 className="font-display font-black text-white mb-4 text-sm">Contact</h4>
            <a
              href={PHONE_HREF}
              className="text-primary hover:text-primary-light text-lg font-display font-black transition-colors"
            >
              {PHONE_NUMBER}
            </a>
            <p className="text-text-dim text-sm mt-2 font-body">Mon–Fri 9am–6pm EST</p>
          </div>
        </div>
        <div className="border-t border-dark-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-dim text-xs font-body">
            © {new Date().getFullYear()} OPUS. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link
              href="/privacy"
              className="text-text-dim hover:text-text-muted text-xs transition-colors font-body"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-text-dim hover:text-text-muted text-xs transition-colors font-body"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
