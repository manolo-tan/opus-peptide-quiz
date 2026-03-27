"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import type { QuizState } from "@/types/quiz";
import { quizQuestions } from "@/data/quiz-questions";

const STORAGE_KEY = "peptide-quiz-state";
// Total steps = quiz questions + lead capture
const TOTAL_STEPS = quizQuestions.length + 1;

interface QuizContextValue {
  state: QuizState;
  totalSteps: number;
  totalQuestions: number;
  setAnswer: (questionId: string, answerId: string | string[]) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
  isLastQuestion: boolean;
  isLeadCapture: boolean;
}

const QuizContext = createContext<QuizContextValue | null>(null);

const initialState: QuizState = {
  currentStep: 0,
  answers: {},
  completed: false,
};

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<QuizState>(initialState);

  // Restore from sessionStorage on mount
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as QuizState;
        if (!parsed.completed) {
          setState(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Persist to sessionStorage on change
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const setAnswer = useCallback(
    (questionId: string, answerId: string | string[]) => {
      setState((prev) => ({
        ...prev,
        answers: { ...prev.answers, [questionId]: answerId },
      }));
    },
    []
  );

  const nextStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.min(prev.currentStep + 1, TOTAL_STEPS - 1),
    }));
  }, []);

  const prevStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 0),
    }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const isLastQuestion = state.currentStep === quizQuestions.length - 1;
  const isLeadCapture = state.currentStep === quizQuestions.length;

  return (
    <QuizContext.Provider
      value={{
        state,
        totalSteps: TOTAL_STEPS,
        totalQuestions: quizQuestions.length,
        setAnswer,
        nextStep,
        prevStep,
        reset,
        isLastQuestion,
        isLeadCapture,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used within QuizProvider");
  return ctx;
}
