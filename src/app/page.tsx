import Link from "next/link";
import Image from "next/image";
import PhoneCTA from "@/components/ui/PhoneCTA";

const benefits = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: "Personalized Protocols",
    description: "AI-powered quiz matches your unique health goals with precision-selected peptides.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Medical-Grade Quality",
    description: "FDA-registered, pharmacist-reviewed protocols backed by clinical research.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    title: "Expert Support",
    description: "Direct access to licensed specialists who customize your peptide regimen.",
  },
];

const steps = [
  {
    number: "01",
    title: "Answer Your Quiz",
    description: "7 quick questions about your goals, lifestyle, and health priorities.",
  },
  {
    number: "02",
    title: "Get Recommendations",
    description: "Receive a personalized peptide stack tailored to your unique needs.",
  },
  {
    number: "03",
    title: "Expert Consultation",
    description: "Speak with our pharmacists to refine your protocol and get started.",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Performance Athlete",
    text: "OPUS matched me with BPC-157 and TB-500. My recovery time cut in half. Best investment in my training.",
  },
  {
    name: "Michael Rodriguez",
    role: "Longevity Enthusiast",
    text: "The protocol they recommended feels like it's designed just for me. The specialist consultation was invaluable.",
  },
  {
    name: "Jessica Park",
    role: "Wellness Professional",
    text: "I recommend OPUS to all my clients. The science is solid, the service is premium, and results are real.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-grid overflow-hidden pt-20">
        {/* Animated background glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-radial from-primary/20 via-primary/5 to-transparent rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-radial from-secondary/10 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-5xl mx-auto text-center">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-8 animate-fade-in-up" style={{ animationDelay: "50ms" }}>
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-gold" />
              <span className="text-sm text-text-muted font-body">Medical-Grade Peptide Protocols</span>
            </div>

            {/* Main heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display leading-tight tracking-tight mb-8 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              <span className="text-white font-black">Unlock Your</span>
              <br />
              <span className="text-gradient font-black">Optimal Health</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed font-body mb-10 animate-fade-in-up" style={{ animationDelay: "150ms" }}>
              OPUS matches you with the exact peptide protocol your body needs. Science-backed. Personalized. Delivered by licensed pharmacists.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <Link
                href="/quiz"
                className="group inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-primary text-dark-bg font-semibold font-body text-lg transition-all hover:scale-105 hover:shadow-lg hover:glow-gold"
              >
                Take the Quiz
                <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <PhoneCTA size="lg" variant="outline" label="Speak to a Specialist" />
            </div>

            {/* Trust signal */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-text-muted font-body animate-fade-in-up" style={{ animationDelay: "250ms" }}>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                FDA-Registered
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Licensed Pharmacists
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                2-Minute Assessment
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-24 sm:py-32 bg-dark-surface">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-radial from-primary/5 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white leading-tight mb-4 flex items-center justify-center gap-5 flex-wrap">
              Why <span style={{ color: '#c4a862' }}>OPUS?</span>
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto font-body">
              Premium peptides deserve premium care. We're redefining what personalized health looks like.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <div
                key={benefit.title}
                className="card-glow group rounded-2xl bg-dark-card border border-dark-border hover:border-primary/50 p-8 transition-all hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:text-primary-light transition-colors">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold font-display text-white mb-3">
                  {benefit.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed font-body">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white leading-tight mb-4">
              Your Path to <span className="text-gradient-gold">Optimization</span>
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto font-body">
              From assessment to protocol in three streamlined steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="relative group animate-fade-in-up"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                {/* Connector */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/50 to-transparent" />
                )}

                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl bg-dark-card border-2 border-primary/30 group-hover:border-primary flex items-center justify-center mx-auto mb-6 transition-all">
                    <span className="text-3xl font-display font-black text-gradient-gold">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold font-display text-white mb-2 text-center">
                    {step.title}
                  </h3>
                  <p className="text-text-muted text-sm text-center font-body">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 sm:py-32 bg-dark-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white text-center leading-tight mb-16">
            Trusted by <span className="text-gradient-gold">Health Leaders</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="rounded-2xl bg-dark-card border border-dark-border p-8 hover:border-primary/30 transition-all animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-text-light text-sm leading-relaxed mb-6 font-body italic">
                  "{t.text}"
                </p>
                <div>
                  <p className="text-sm font-semibold font-display text-white">{t.name}</p>
                  <p className="text-xs text-text-dim font-body">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-radial from-primary/15 via-primary/5 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white leading-tight mb-6">
            Ready to <span className="text-gradient-gold">Optimize</span>?
          </h2>

          <p className="text-lg text-text-muted mb-10 max-w-xl mx-auto font-body">
            Start your personalized peptide protocol in 2 minutes. No guesswork. Just science, expertise, and results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quiz"
              className="group inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-primary text-dark-bg font-semibold font-body text-lg transition-all hover:scale-105 hover:glow-gold"
            >
              Take the Quiz Now
              <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
