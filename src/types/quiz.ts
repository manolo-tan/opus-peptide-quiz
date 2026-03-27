export interface QuizOption {
  id: string;
  label: string;
  tags: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  subtitle?: string;
  multiSelect?: boolean;
  options: QuizOption[];
  /** Weight multiplier for tag scoring (default 1) */
  weight?: number;
}

export interface QuizState {
  currentStep: number;
  answers: Record<string, string | string[]>;
  completed: boolean;
}

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";
export type StackSize = "single" | "stack-small" | "stack-full";
