"use client";

import { useState, useCallback } from "react";
import type { QuizQuestion } from "@/types/quiz";
import { useQuiz } from "./QuizProvider";
import { cn } from "@/lib/utils";

interface QuizStepProps {
  question: QuizQuestion;
}

export default function QuizStep({ question }: QuizStepProps) {
  const { state, setAnswer, nextStep } = useQuiz();
  const currentAnswer = state.answers[question.id];
  const [selected, setSelected] = useState<string | string[]>(
    currentAnswer || (question.multiSelect ? [] : "")
  );

  const handleSingleSelect = useCallback(
    (optionId: string) => {
      setSelected(optionId);
      setAnswer(question.id, optionId);
      setTimeout(() => {
        nextStep();
      }, 300);
    },
    [question.id, setAnswer, nextStep]
  );

  const handleMultiSelect = useCallback(
    (optionId: string) => {
      setSelected((prev) => {
        const arr = Array.isArray(prev) ? prev : [];
        const next = arr.includes(optionId)
          ? arr.filter((id) => id !== optionId)
          : [...arr, optionId];
        setAnswer(question.id, next);
        return next;
      });
    },
    [question.id, setAnswer]
  );

  const isSelected = (optionId: string) => {
    if (Array.isArray(selected)) return selected.includes(optionId);
    return selected === optionId;
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in-up">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white text-center mb-2">
        {question.question}
      </h2>
      {question.subtitle && (
        <p className="text-text-muted text-center mb-8 font-body">{question.subtitle}</p>
      )}
      {!question.subtitle && <div className="mb-8" />}

      <div className="grid grid-cols-1 gap-4">
        {question.options.map((option, index) => (
          <button
            key={option.id}
            onClick={() =>
              question.multiSelect
                ? handleMultiSelect(option.id)
                : handleSingleSelect(option.id)
            }
            className={cn(
              "w-full text-left px-6 py-4 rounded-2xl border transition-all duration-200",
              "hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-0.5",
              isSelected(option.id)
                ? "border-primary bg-primary/10 card-glow"
                : "border-dark-border bg-dark-card"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-5 h-5 border-2 flex items-center justify-center flex-shrink-0 transition-all",
                  question.multiSelect ? "rounded-md" : "rounded-full",
                  isSelected(option.id)
                    ? "border-primary bg-primary scale-110"
                    : "border-text-dim"
                )}
              >
                {isSelected(option.id) && (
                  <svg
                    className="w-3 h-3 text-dark-bg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
              <span className="font-body text-text-light">
                {option.label}
              </span>
            </div>
          </button>
        ))}
      </div>

      {question.multiSelect && (
        <button
          onClick={nextStep}
          disabled={!Array.isArray(selected) || selected.length === 0}
          className={cn(
            "mt-6 w-full py-3 rounded-2xl font-display font-black transition-all",
            Array.isArray(selected) && selected.length > 0
              ? "bg-primary text-dark-bg hover:scale-105 hover:glow-gold"
              : "bg-dark-border text-text-dim cursor-not-allowed"
          )}
        >
          Continue
        </button>
      )}
    </div>
  );
}
