import { notFound } from "next/navigation";
import Link from "next/link";
import { peptides } from "@/data/peptides";
import PhoneCTA from "@/components/ui/PhoneCTA";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return peptides.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const peptide = peptides.find((p) => p.slug === slug);
  if (!peptide) return {};
  return {
    title: `${peptide.name} — Benefits, Research & Usage | OPUS`,
    description: peptide.shortDescription,
  };
}

export default async function PeptideDetailPage({ params }: Props) {
  const { slug } = await params;
  const peptide = peptides.find((p) => p.slug === slug);

  if (!peptide) notFound();

  const relatedPeptides = peptides.filter((p) =>
    peptide.stacksWith.includes(p.id)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm font-body">
        <Link
          href="/peptides"
          className="text-text-muted hover:text-primary transition-colors"
        >
          Peptides
        </Link>
        <span className="text-text-dim mx-2">/</span>
        <span className="text-text-light font-medium">{peptide.name}</span>
      </nav>

      {/* Header */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-gradient mb-4">
        {peptide.name}
      </h1>
      <p className="text-lg text-text-muted mb-8 font-body">
        {peptide.shortDescription}
      </p>

      {/* Long description */}
      <div className="mb-8 animate-fade-in-up">
        <p className="text-text-light leading-relaxed font-body">
          {peptide.longDescription}
        </p>
      </div>

      {/* Benefits */}
      <div className="rounded-2xl bg-dark-card border border-dark-border p-6 sm:p-8 mb-8 animate-fade-in-up card-glow" style={{ animationDelay: "100ms" }}>
        <h2 className="text-2xl font-display font-black text-white mb-4">Key Benefits</h2>
        <ul className="space-y-3">
          {peptide.keyBenefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-3 font-body">
              <svg
                className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-text-light">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Usage & Research */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="rounded-2xl bg-dark-card border border-dark-border p-6 animate-fade-in-up card-glow" style={{ animationDelay: "150ms" }}>
          <h3 className="font-display font-black text-white mb-2">Typical Usage</h3>
          <p className="text-text-muted text-sm font-body">{peptide.typicalUse}</p>
        </div>
        <div className="rounded-2xl bg-primary/5 border border-primary/15 p-6 animate-fade-in-up card-glow" style={{ animationDelay: "200ms" }}>
          <h3 className="font-display font-black text-primary mb-2">Research Highlight</h3>
          <p className="text-text-muted text-sm font-body">
            {peptide.researchHighlight}
          </p>
        </div>
      </div>

      {/* Experience Level */}
      <div className="rounded-2xl bg-dark-card border border-dark-border p-6 mb-8 animate-fade-in-up card-glow" style={{ animationDelay: "250ms" }}>
        <h3 className="font-display font-black text-white mb-2">
          Recommended Experience Level
        </h3>
        <div className="flex gap-2">
          {peptide.experienceLevel.map((level) => (
            <span
              key={level}
              className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-body font-medium capitalize"
            >
              {level}
            </span>
          ))}
        </div>
      </div>

      {/* Related Peptides */}
      {relatedPeptides.length > 0 && (
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
          <h3 className="text-2xl font-display font-black text-white mb-4">
            Stacks Well With
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPeptides.map((rp) => (
              <Link
                key={rp.id}
                href={`/peptides/${rp.slug}`}
                className="rounded-2xl bg-dark-card border border-dark-border p-4 hover:border-primary/50 transition-all hover:-translate-y-0.5 card-glow"
              >
                <h4 className="font-display font-black text-white">{rp.name}</h4>
                <p className="text-sm text-text-muted mt-1 font-body">
                  {rp.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Quiz CTA */}
      <div className="relative rounded-2xl overflow-hidden p-8 text-center animate-fade-in-up" style={{ animationDelay: "350ms" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent" />
        <div className="absolute inset-0 border border-primary/20 rounded-2xl" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-primary/10 rounded-full blur-3xl" />
        <div className="relative">
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-3">
            Is {peptide.name} Right for You?
          </h2>
          <p className="text-text-muted mb-6 font-body">
            Take our 2-minute quiz to find out if {peptide.name} fits your
            personalized protocol.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center px-8 py-3 rounded-2xl bg-primary text-dark-bg font-display font-black hover:scale-105 transition-all hover:glow-gold"
            >
              Take the Quiz →
            </Link>
            <PhoneCTA size="md" variant="glow" label="Call a Specialist" />
          </div>
        </div>
      </div>
    </div>
  );
}
