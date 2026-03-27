import Link from "next/link";
import type { Peptide } from "@/types/peptide";

const categoryColors: Record<string, string> = {
  "anti-aging": "bg-purple-500/15 text-purple-400 border-purple-500/20",
  performance: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  "weight-management": "bg-green-500/15 text-green-400 border-green-500/20",
  recovery: "bg-orange-500/15 text-orange-400 border-orange-500/20",
  cognitive: "bg-indigo-500/15 text-indigo-400 border-indigo-500/20",
  sleep: "bg-violet-500/15 text-violet-400 border-violet-500/20",
};

const categoryLabels: Record<string, string> = {
  "anti-aging": "Anti-Aging",
  performance: "Performance",
  "weight-management": "Weight Management",
  recovery: "Recovery",
  cognitive: "Cognitive",
  sleep: "Sleep",
};

interface RecommendationCardProps {
  peptide: Peptide;
  index: number;
}

export default function RecommendationCard({
  peptide,
  index,
}: RecommendationCardProps) {
  return (
    <div className="rounded-2xl bg-dark-card border border-dark-border hover:border-primary/50 p-6 sm:p-8 transition-all card-glow hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-sm font-body text-text-dim">
            #{index + 1} Recommended
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-black text-white mt-1">
            {peptide.name}
          </h3>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-body font-semibold border ${
            categoryColors[peptide.category] || "bg-white/10 text-text-muted border-white/10"
          }`}
        >
          {categoryLabels[peptide.category] || peptide.category}
        </span>
      </div>

      <p className="text-text-muted mb-4 font-body">{peptide.shortDescription}</p>

      <div className="mb-4">
        <h4 className="text-sm font-body font-semibold text-text-light mb-2">
          Key Benefits:
        </h4>
        <ul className="space-y-1.5">
          {peptide.keyBenefits.slice(0, 3).map((benefit) => (
            <li key={benefit} className="flex items-start gap-2 text-sm font-body">
              <svg
                className="w-4 h-4 text-primary flex-shrink-0 mt-0.5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-text-muted">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-primary/5 border border-primary/10 rounded-2xl p-3 mb-4">
        <p className="text-xs text-primary font-body font-medium">
          Research: {peptide.researchHighlight}
        </p>
      </div>

      <Link
        href={`/peptides/${peptide.slug}`}
        className="text-sm font-body font-semibold text-primary hover:text-primary-light transition-colors"
      >
        Learn more about {peptide.name} →
      </Link>
    </div>
  );
}
