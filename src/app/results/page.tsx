"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { calculateRecommendations } from "@/data/recommendation-engine";
import RecommendationCard from "@/components/results/RecommendationCard";
import PhoneCTA from "@/components/ui/PhoneCTA";
import Link from "next/link";
import { PHONE_NUMBER, PHONE_HREF } from "@/lib/utils";

function ResultsContent() {
  const searchParams = useSearchParams();
  const data = searchParams.get("d");

  const result = useMemo(() => {
    if (!data) return null;
    try {
      const answers = JSON.parse(atob(decodeURIComponent(data)));
      return calculateRecommendations(answers);
    } catch {
      return null;
    }
  }, [data]);

  if (!result) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-4">
          No results found
        </h2>
        <p className="text-text-muted mb-6 font-body">
          It looks like you haven&apos;t completed the quiz yet.
        </p>
        <Link
          href="/quiz"
          className="px-6 py-3 rounded-2xl bg-primary text-dark-bg font-display font-black hover:scale-105 transition-all hover:glow-gold"
        >
          Take the Quiz
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24">
      {/* Results Header */}
      <div className="text-center mb-12 animate-fade-in-up">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-body text-sm mb-4">
          {result.primaryGoal}
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-gradient mb-4">
          Your Personalized Protocol
        </h1>
        <p className="text-lg text-text-muted max-w-2xl mx-auto font-body">
          {result.personalizedMessage}
        </p>
        <p className="text-sm text-text-dim mt-2 font-body">
          Experience level:{" "}
          <span className="font-semibold text-text-muted capitalize">
            {result.experienceLevel}
          </span>
        </p>
      </div>

      {/* Recommendation Cards */}
      <div className="space-y-6 mb-12">
        {result.recommendations.map((peptide, i) => (
          <RecommendationCard key={peptide.id} peptide={peptide} index={i} />
        ))}
      </div>

      {/* Stack Summary (if multiple) */}
      {result.recommendations.length > 1 && (
        <div className="rounded-2xl bg-dark-card border border-dark-border p-6 sm:p-8 mb-12 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <h3 className="text-2xl font-display font-black text-white mb-3">
            Your Complete Stack
          </h3>
          <p className="text-text-muted mb-4 font-body">
            These peptides were selected to work synergistically. Each targets a
            different pathway to support your{" "}
            {result.primaryGoal.toLowerCase()} goals from multiple angles.
          </p>
          <div className="flex flex-wrap gap-2">
            {result.recommendations.map((p) => (
              <span
                key={p.id}
                className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-body font-medium"
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Phone CTA Block */}
      <div className="relative rounded-2xl overflow-hidden p-8 sm:p-12 text-center mb-12 animate-fade-in-up" style={{ animationDelay: "150ms" }}>
        {/* Glow background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent" />
        <div className="absolute inset-0 border border-primary/20 rounded-2xl" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-primary/10 rounded-full blur-3xl" />

        <div className="relative">
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-3">
            Ready to Get Started?
          </h2>
          <p className="text-text-light text-lg mb-2 font-body">
            Speak with a peptide specialist to discuss your personalized
            protocol.
          </p>
          <p className="text-text-dim text-sm mb-8 font-body">
            Our specialists are available Mon–Fri 9am–6pm EST
          </p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-primary text-dark-bg font-display font-black text-lg hover:scale-105 transition-all glow-gold"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            {PHONE_NUMBER}
          </a>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-12 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
        <h3 className="text-3xl font-display font-black text-gradient text-center mb-6">
          Frequently Asked Questions
        </h3>
        <div className="space-y-3">
          {[
            {
              q: "How do I get started with my recommended peptides?",
              a: "Simply call our specialist team at the number above. They'll review your quiz results, answer any questions, and guide you through the ordering process.",
            },
            {
              q: "Are peptides safe?",
              a: "The peptides we recommend are backed by clinical research and sourced from FDA-registered facilities. Our licensed pharmacists ensure quality and purity. However, peptides should always be used under medical guidance.",
            },
            {
              q: "How soon will I see results?",
              a: "Results vary by peptide and individual. Some peptides like BPC-157 may show effects within 1-2 weeks, while others like Epithalon work on longer timescales. Our specialists will set realistic expectations during your consultation.",
            },
            {
              q: "Can I combine the recommended peptides?",
              a: "Yes — our recommendations are specifically designed to stack safely. The peptides in your protocol work through complementary pathways. Your specialist will provide a detailed dosing schedule.",
            },
          ].map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl bg-dark-card border border-dark-border overflow-hidden"
            >
              <summary className="px-6 py-4 cursor-pointer font-display font-black text-text-light hover:text-white transition-colors list-none flex items-center justify-between">
                {faq.q}
                <svg
                  className="w-5 h-5 text-text-dim group-open:rotate-180 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <div className="px-6 pb-4 text-text-muted text-sm font-body">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Secondary CTA */}
      <div className="text-center">
        <p className="text-text-dim mb-3 font-body">Not ready to call?</p>
        <PhoneCTA variant="inline" label="Save our number for later" />
        <span className="mx-2 text-text-dim">or</span>
        <Link
          href="/quiz"
          className="text-primary hover:text-primary-light font-body font-semibold transition-colors"
        >
          Retake the quiz
        </Link>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
