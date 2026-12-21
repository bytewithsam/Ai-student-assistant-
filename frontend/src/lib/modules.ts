import type { ModuleSummary } from "@/types/api";

export const PLATFORM_MODULES: ModuleSummary[] = [
  {
    id: "learning",
    slug: "learning",
    name: "AI Learning Assistant",
    short_description:
      "Structured concept explanations, problem breakdowns, and guided exam preparation tailored to engineering coursework.",
    phase: "Day 2",
    status: "foundation",
    route: "/dashboard/learning",
    capabilities: [
      "Syllabus-aligned Q&A",
      "Step-by-step problem solving",
      "Adaptive revision summaries",
    ],
  },
  {
    id: "content-studio",
    slug: "content-studio",
    name: "AI Content Studio",
    short_description:
      "Draft clear laboratory reports, technical documentation, presentation outlines, and structured study notes.",
    phase: "Day 3",
    status: "foundation",
    route: "/dashboard/content-studio",
    capabilities: [
      "Technical report structuring",
      "Lecture note distillation",
      "Slide deck outlines",
    ],
  },
  {
    id: "communication",
    slug: "communication",
    name: "English Communication Coach",
    short_description:
      "Build clarity and confidence in academic writing, technical presentations, and professional spoken English.",
    phase: "Day 4",
    status: "foundation",
    route: "/dashboard/communication",
    capabilities: [
      "Grammar and tone feedback",
      "Viva and seminar practice",
      "Vocabulary refinement",
    ],
  },
  {
    id: "career",
    slug: "career",
    name: "AI Career Assistant",
    short_description:
      "Prepare engineering resumes, evaluate project impact statements, and practice structured technical interviews.",
    phase: "Day 5",
    status: "foundation",
    route: "/dashboard/career",
    capabilities: [
      "Resume review workspace",
      "Interview preparation",
      "Skill roadmap tracking",
    ],
  },
  {
    id: "productivity",
    slug: "productivity",
    name: "Student Productivity Hub",
    short_description:
      "Coordinate semester deadlines, coursework milestones, study blocks, and focused daily execution.",
    phase: "Day 6",
    status: "foundation",
    route: "/dashboard/productivity",
    capabilities: [
      "Assignment tracker",
      "Study schedule planning",
      "Weekly progress overview",
    ],
  },
];
