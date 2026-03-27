"use client";

import { QuizProvider, useQuiz } from "@/components/quiz/QuizProvider";
import QuizStep from "@/components/quiz/QuizStep";
import LeadCaptureStep from "@/components/quiz/LeadCaptureStep";
import ProgressBar from "@/components/ui/ProgressBar";
import { quizQuestions } from "@/data/quiz-questions";

function QuizContent() {
  const { state, totalSteps, prevStep, isLeadCapture } = useQuiz();

  const currentQuestion = quizQuestions[state.currentStep];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Progress */}
      <div className="w-full max-w-2xl mx-auto px-4 pt-8">
        <ProgressBar current={state.currentStep + 1} total={totalSteps} />
      </div>

      {/* Question area */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        {isLeadCapture ? (
          <LeadCaptureStep />
        ) : currentQuestion ? (
          <QuizStep key={currentQuestion.id} question={currentQuestion} />
        ) : null}
      </div>

      {/* Back button */}
      {state.currentStep > 0 && (
        <div className="w-full max-w-2xl mx-auto px-4 pb-8">
          <button
            onClick={prevStep}
            className="text-sm text-text-muted hover:text-primary transition-colors font-body"
          >
            ← Back
          </button>
        </div>
      )}
    </div>
  );
}

export default function QuizPage() {
  return (
    <QuizProvider>
      <QuizContent />
    </QuizProvider>
  );
}
