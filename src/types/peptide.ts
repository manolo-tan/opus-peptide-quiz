import type { ExperienceLevel } from "./quiz";

export type PeptideCategory =
  | "anti-aging"
  | "performance"
  | "weight-management"
  | "recovery"
  | "cognitive"
  | "sleep";

export interface Peptide {
  id: string;
  name: string;
  slug: string;
  category: PeptideCategory;
  tags: string[];
  experienceLevel: ExperienceLevel[];
  shortDescription: string;
  longDescription: string;
  keyBenefits: string[];
  typicalUse: string;
  researchHighlight: string;
  stacksWith: string[];
  displayOrder: number;
}

export interface QuizResult {
  primaryGoal: string;
  recommendations: Peptide[];
  personalizedMessage: string;
  experienceLevel: ExperienceLevel;
}
