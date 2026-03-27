import Link from "next/link";
import PhoneCTA from "@/components/ui/PhoneCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — OPUS",
  description:
    "Learn about our mission to make personalized peptide therapy accessible, safe, and science-backed.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-gradient mb-6">
        About OPUS
      </h1>

      <div className="space-y-6 text-text-light leading-relaxed mb-12 font-body">
        <p>
          OPUS was created with a simple mission: make personalized peptide therapy
          accessible to everyone. The world of peptides can be overwhelming —
          hundreds of compounds, conflicting information, and no clear starting
          point.
        </p>
        <p>
          Our science-backed quiz cuts through the noise. By analyzing your
          unique goals, lifestyle, and experience level, we match you with the
          peptides most likely to deliver results. Every recommendation is
          grounded in published clinical research and reviewed by licensed
          pharmacists.
        </p>
        <p>
          We believe in transparency, education, and personalized care. That&apos;s
          why we don&apos;t just hand you a product — we connect you with a
          specialist who takes the time to explain your protocol, answer your
          questions, and ensure you feel confident every step of the way.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          {
            title: "Science-Backed",
            description:
              "Every peptide in our library is supported by published research. We cite our sources so you can verify.",
          },
          {
            title: "Pharmacist-Reviewed",
            description:
              "Licensed pharmacists review all protocols for safety, dosing accuracy, and potential interactions.",
          },
          {
            title: "Personalized Care",
            description:
              "No two bodies are the same. Our quiz and specialist consultations ensure your protocol fits you.",
          },
        ].map((v, i) => (
          <div
            key={v.title}
            className="rounded-2xl bg-dark-card border border-dark-border p-6 card-glow hover:border-primary/50 transition-all hover:-translate-y-1 animate-fade-in-up"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <h3 className="font-display font-black text-white mb-2">{v.title}</h3>
            <p className="text-sm text-text-muted font-body">{v.description}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="relative rounded-2xl overflow-hidden p-8 text-center animate-fade-in-up" style={{ animationDelay: "300ms" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent" />
        <div className="absolute inset-0 border border-primary/20 rounded-2xl" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-primary/10 rounded-full blur-3xl" />
        <div className="relative">
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-3">
            Have Questions?
          </h2>
          <p className="text-text-muted mb-6 font-body">
            Our specialist team is here to help. Call us or take the quiz to get
            started.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center px-8 py-3 rounded-2xl bg-primary text-dark-bg font-display font-black hover:scale-105 transition-all hover:glow-gold"
            >
              Take the Quiz
            </Link>
            <PhoneCTA size="md" variant="glow" />
          </div>
        </div>
      </div>
    </div>
  );
}
