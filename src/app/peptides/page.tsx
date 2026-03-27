import Link from "next/link";
import { peptides } from "@/data/peptides";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Peptide Library — Learn About Therapeutic Peptides | OPUS",
  description:
    "Explore our comprehensive guide to therapeutic peptides. Learn about anti-aging, performance, weight management, and recovery peptides backed by clinical research.",
};

const categoryLabels: Record<string, string> = {
  "anti-aging": "Anti-Aging",
  performance: "Performance",
  "weight-management": "Weight Management",
  recovery: "Recovery",
  cognitive: "Cognitive",
};

const categoryDescriptions: Record<string, string> = {
  "anti-aging":
    "Peptides that support cellular renewal, collagen production, and longevity.",
  performance:
    "Optimize growth hormone, recovery, and physical performance.",
  "weight-management":
    "Target fat loss and metabolic health through natural pathways.",
  recovery:
    "Accelerate healing of tissues, joints, and muscles.",
  cognitive:
    "Support mental clarity, focus, and stress resilience.",
};

export default function PeptidesPage() {
  const categories = peptides.reduce(
    (acc, p) => {
      if (!acc[p.category]) acc[p.category] = [];
      acc[p.category].push(p);
      return acc;
    },
    {} as Record<string, typeof peptides>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24">
      <div className="text-center mb-16 animate-fade-in-up">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-gradient mb-4">
          Peptide Library
        </h1>
        <p className="text-lg text-text-muted max-w-2xl mx-auto font-body">
          Peptides are short chains of amino acids that act as signaling
          molecules in your body. Each peptide targets specific pathways to
          support your health goals.
        </p>
      </div>

      {Object.entries(categories).map(([category, categoryPeptides], categoryIndex) => (
        <section key={category} className="mb-12">
          <div className="mb-6">
            <h2 className="text-3xl font-display font-black text-white">
              {categoryLabels[category] || category}
            </h2>
            {categoryDescriptions[category] && (
              <p className="text-text-muted mt-1 font-body">
                {categoryDescriptions[category]}
              </p>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryPeptides
              .sort((a, b) => a.displayOrder - b.displayOrder)
              .map((peptide, peptideIndex) => (
                <Link
                  key={peptide.id}
                  href={`/peptides/${peptide.slug}`}
                  className="rounded-2xl bg-dark-card border border-dark-border p-6 hover:border-primary/50 hover:-translate-y-1 transition-all card-glow animate-fade-in-up"
                  style={{ animationDelay: `${(categoryIndex * 3 + peptideIndex) * 50}ms` }}
                >
                  <h3 className="text-lg font-display font-black text-white mb-2">
                    {peptide.name}
                  </h3>
                  <p className="text-sm text-text-muted mb-3 font-body">
                    {peptide.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {peptide.keyBenefits.slice(0, 2).map((b) => (
                      <span
                        key={b}
                        className="text-xs px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/10 font-body"
                      >
                        {b.length > 30 ? b.slice(0, 30) + "..." : b}
                      </span>
                    ))}
                  </div>
                  <span className="inline-block mt-3 text-sm font-body font-semibold text-primary">
                    Learn more →
                  </span>
                </Link>
              ))}
          </div>
        </section>
      ))}

      {/* CTA */}
      <div className="relative rounded-2xl overflow-hidden p-8 text-center animate-fade-in-up" style={{ animationDelay: "400ms" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent" />
        <div className="absolute inset-0 border border-primary/20 rounded-2xl" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-primary/10 rounded-full blur-3xl" />
        <div className="relative">
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-3">
            Not Sure Which Peptide Is Right for You?
          </h2>
          <p className="text-text-muted mb-6 font-body">
            Take our 2-minute quiz for a personalized recommendation.
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center justify-center px-8 py-3 rounded-2xl bg-primary text-dark-bg font-display font-black hover:scale-105 transition-all hover:glow-gold"
          >
            Start Your Free Assessment →
          </Link>
        </div>
      </div>
    </div>
  );
}
