"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuiz } from "./QuizProvider";
import { cn } from "@/lib/utils";

export default function LeadCaptureStep() {
  const router = useRouter();
  const { state } = useQuiz();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Please enter a valid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const goToResults = () => {
    const encoded = btoa(JSON.stringify(state.answers));
    router.push(`/results?d=${encodeURIComponent(encoded)}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          quizAnswers: state.answers,
        }),
      });
    } catch {
      // Don't block the user if lead capture fails
    }
    goToResults();
  };

  return (
    <div className="w-full max-w-md mx-auto animate-fade-in-up">
      <h2 className="text-3xl sm:text-4xl font-display font-black text-white text-center mb-2">
        Almost there!
      </h2>
      <p className="text-text-muted text-center mb-8 font-body">
        Where should we send your personalized peptide protocol?
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-body text-text-light mb-2"
          >
            First Name *
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={cn(
              "w-full px-4 py-3 rounded-2xl border bg-dark-card text-white transition-all focus:outline-none focus:border-primary focus:bg-dark-card/80 placeholder:text-text-dim font-body",
              errors.name ? "border-red-500/50" : "border-dark-border"
            )}
            placeholder="Your first name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-400 font-body">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-body text-text-light mb-2"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={cn(
              "w-full px-4 py-3 rounded-2xl border bg-dark-card text-white transition-all focus:outline-none focus:border-primary focus:bg-dark-card/80 placeholder:text-text-dim font-body",
              errors.email ? "border-red-500/50" : "border-dark-border"
            )}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-400 font-body">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-body text-text-light mb-2"
          >
            Phone Number{" "}
            <span className="text-text-dim font-normal">(optional)</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border border-dark-border bg-dark-card text-white transition-all focus:outline-none focus:border-primary focus:bg-dark-card/80 placeholder:text-text-dim font-body"
            placeholder="So our specialist can reach you"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-2xl bg-primary text-dark-bg font-display font-black hover:scale-105 transition-all disabled:opacity-50 hover:glow-gold"
        >
          {submitting ? "Loading..." : "See My Results"}
        </button>
      </form>

      <p className="text-center text-xs text-text-dim mt-4 font-body">
        We respect your privacy. Unsubscribe anytime.
      </p>

      <button
        onClick={goToResults}
        className="block mx-auto mt-3 text-sm text-text-dim hover:text-primary transition-colors underline font-body"
      >
        Skip for now
      </button>
    </div>
  );
}
