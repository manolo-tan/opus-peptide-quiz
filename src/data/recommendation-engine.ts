import { quizQuestions } from "./quiz-questions";
import { peptides } from "./peptides";
import type { QuizResult } from "@/types/peptide";
import type { ExperienceLevel, StackSize } from "@/types/quiz";

const GOAL_LABELS: Record<string, string> = {
  "anti-aging": "Anti-Aging & Rejuvenation",
  performance: "Performance & Recovery",
  weight: "Weight Management",
  recovery: "Recovery & Healing",
  sleep: "Sleep & Stress Relief",
  cognitive: "Cognitive Enhancement",
  skin: "Skin Rejuvenation",
  metabolism: "Metabolic Optimization",
};

const PERSONALIZED_MESSAGES: Record<string, string> = {
  "anti-aging":
    "Based on your focus on anti-aging and longevity, we've selected peptides clinically shown to support cellular renewal, collagen production, and overall vitality.",
  performance:
    "Your active lifestyle demands peak performance. These peptides are chosen to enhance recovery, boost growth hormone, and keep you performing at your best.",
  weight:
    "Targeting stubborn fat and metabolic health, these peptides work through your body's natural pathways to support healthy body composition.",
  recovery:
    "Whether it's joint pain, slow healing, or post-workout soreness, these peptides are selected to accelerate your body's natural repair processes.",
  sleep:
    "Quality sleep is foundational to health. These peptides support your body's natural sleep-wake cycle and stress response for deeper, more restorative rest.",
  cognitive:
    "Mental clarity and focus are your priority. These peptides work through the brain's natural neurotransmitter systems to sharpen cognition without side effects.",
  skin: "For visible results in skin quality, these peptides stimulate collagen and elastin production where it matters most.",
  metabolism:
    "These peptides target your metabolic pathways to help your body burn fat more efficiently while preserving lean muscle.",
};

function getExperienceLevel(answers: Record<string, string | string[]>): ExperienceLevel {
  const exp = answers["experience"] as string;
  if (exp === "regular") return "advanced";
  if (exp === "tried") return "intermediate";
  return "beginner";
}

function getStackSize(answers: Record<string, string | string[]>): StackSize {
  const commitment = answers["commitment"] as string;
  if (commitment === "stack-full") return "stack-full";
  if (commitment === "stack-small") return "stack-small";
  return "single";
}

const EXPERIENCE_RANK: Record<ExperienceLevel, number> = {
  beginner: 0,
  intermediate: 1,
  advanced: 2,
};

export function calculateRecommendations(
  answers: Record<string, string | string[]>
): QuizResult {
  // Step 1: Accumulate tag scores
  const tagScores: Record<string, number> = {};

  for (const question of quizQuestions) {
    const answer = answers[question.id];
    if (!answer) continue;

    const selectedIds = Array.isArray(answer) ? answer : [answer];
    const weight = question.weight ?? 1;

    for (const selectedId of selectedIds) {
      const option = question.options.find((o) => o.id === selectedId);
      if (!option) continue;
      for (const tag of option.tags) {
        tagScores[tag] = (tagScores[tag] || 0) + weight;
      }
    }
  }

  // Step 2: Rank categories
  const sortedTags = Object.entries(tagScores)
    .filter(([tag]) => !["beginner", "intermediate", "advanced"].includes(tag))
    .sort((a, b) => b[1] - a[1]);

  const primaryTag = sortedTags[0]?.[0] || "anti-aging";

  // Step 3: Filter and rank peptides
  const experienceLevel = getExperienceLevel(answers);
  const expRank = EXPERIENCE_RANK[experienceLevel];

  const scoredPeptides = peptides
    .filter((p) => {
      const minRequired = Math.min(
        ...p.experienceLevel.map((l) => EXPERIENCE_RANK[l])
      );
      return minRequired <= expRank;
    })
    .map((p) => {
      let score = 0;
      for (const tag of p.tags) {
        score += tagScores[tag] || 0;
      }
      // Boost peptides matching primary tag
      if (p.tags.includes(primaryTag)) score += 3;
      if (p.category === primaryTag || p.tags[0] === primaryTag) score += 2;
      return { peptide: p, score };
    })
    .sort((a, b) => b.score - a.score);

  // Step 4: Select based on stack size
  const stackSize = getStackSize(answers);
  let count = 1;
  if (stackSize === "stack-small") count = 2;
  if (stackSize === "stack-full") count = Math.min(4, scoredPeptides.length);

  // Pick top peptides, ensuring category diversity for stacks
  const selected: typeof scoredPeptides = [];
  const usedCategories = new Set<string>();

  for (const item of scoredPeptides) {
    if (selected.length >= count) break;
    // For first pick, always take the highest scorer
    if (selected.length === 0) {
      selected.push(item);
      usedCategories.add(item.peptide.category);
      continue;
    }
    // For subsequent picks, prefer different categories for variety
    if (!usedCategories.has(item.peptide.category) || selected.length >= count - 1) {
      selected.push(item);
      usedCategories.add(item.peptide.category);
    }
  }

  // If we still need more, fill from remaining
  if (selected.length < count) {
    for (const item of scoredPeptides) {
      if (selected.length >= count) break;
      if (!selected.includes(item)) {
        selected.push(item);
      }
    }
  }

  const primaryGoal = GOAL_LABELS[primaryTag] || "Wellness Optimization";
  const personalizedMessage =
    PERSONALIZED_MESSAGES[primaryTag] ||
    "Based on your unique profile, we've curated a peptide protocol designed to help you reach your health goals.";

  return {
    primaryGoal,
    recommendations: selected.map((s) => s.peptide),
    personalizedMessage,
    experienceLevel,
  };
}
