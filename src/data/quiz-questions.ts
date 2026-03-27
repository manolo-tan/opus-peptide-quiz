import type { QuizQuestion } from "@/types/quiz";

export const quizQuestions: QuizQuestion[] = [
  {
    id: "primary-goal",
    question: "What is your primary wellness goal?",
    subtitle: "This helps us tailor your peptide recommendations",
    weight: 2,
    options: [
      { id: "anti-aging", label: "Anti-aging & skin rejuvenation", tags: ["anti-aging", "skin"] },
      { id: "performance", label: "Athletic performance & recovery", tags: ["performance", "recovery"] },
      { id: "weight", label: "Weight management & metabolism", tags: ["weight", "metabolism"] },
      { id: "sleep", label: "Better sleep & stress management", tags: ["sleep", "recovery"] },
      { id: "general", label: "General health & longevity", tags: ["anti-aging", "performance", "weight"] },
    ],
  },
  {
    id: "specific-concern",
    question: "Which concern matters most to you right now?",
    options: [
      { id: "skin", label: "Fine lines, wrinkles, or skin elasticity", tags: ["skin", "anti-aging"] },
      { id: "recovery", label: "Slow recovery after workouts", tags: ["recovery", "performance"] },
      { id: "fat", label: "Difficulty losing stubborn fat", tags: ["weight", "metabolism"] },
      { id: "energy", label: "Low energy or poor sleep quality", tags: ["sleep", "recovery"] },
      { id: "joints", label: "Joint pain or inflammation", tags: ["recovery", "anti-aging"] },
      { id: "focus", label: "Brain fog or poor focus", tags: ["cognitive", "performance"] },
    ],
  },
  {
    id: "activity-level",
    question: "How would you describe your activity level?",
    options: [
      { id: "sedentary", label: "Sedentary (desk job, minimal exercise)", tags: ["weight", "metabolism"] },
      { id: "light", label: "Lightly active (1-3x/week)", tags: ["weight", "recovery"] },
      { id: "moderate", label: "Moderately active (3-5x/week)", tags: ["performance", "recovery"] },
      { id: "very-active", label: "Very active (intense training 5+x/week)", tags: ["performance", "recovery"] },
    ],
  },
  {
    id: "age-range",
    question: "What is your age range?",
    options: [
      { id: "under-30", label: "Under 30", tags: ["performance"] },
      { id: "30-39", label: "30–39", tags: ["performance", "anti-aging"] },
      { id: "40-49", label: "40–49", tags: ["anti-aging", "weight"] },
      { id: "50-59", label: "50–59", tags: ["anti-aging", "recovery"] },
      { id: "60+", label: "60+", tags: ["anti-aging", "recovery", "sleep"] },
    ],
  },
  {
    id: "experience",
    question: "Have you used peptides or similar supplements before?",
    options: [
      { id: "new", label: "No, I'm completely new to peptides", tags: ["beginner"] },
      { id: "heard", label: "I've heard of them but never tried", tags: ["beginner"] },
      { id: "tried", label: "Yes, I've tried one or two", tags: ["intermediate"] },
      { id: "regular", label: "Yes, I use them regularly", tags: ["advanced"] },
    ],
  },
  {
    id: "health-priorities",
    question: "Select any additional areas you'd like to improve:",
    subtitle: "Pick all that apply",
    multiSelect: true,
    options: [
      { id: "skin-hair", label: "Skin & hair quality", tags: ["skin"] },
      { id: "muscle", label: "Muscle building", tags: ["performance"] },
      { id: "immune", label: "Immune function", tags: ["recovery", "anti-aging"] },
      { id: "gut", label: "Gut health & digestion", tags: ["recovery", "metabolism"] },
      { id: "sexual", label: "Sexual wellness", tags: ["performance", "anti-aging"] },
      { id: "injury", label: "Injury healing", tags: ["recovery"] },
    ],
  },
  {
    id: "commitment",
    question: "How would you describe your approach to health optimization?",
    options: [
      { id: "single", label: "I want something simple — one product", tags: [] },
      { id: "stack-small", label: "I'm open to a targeted 2-product stack", tags: [] },
      { id: "stack-full", label: "Give me the full optimized protocol", tags: [] },
    ],
  },
];
