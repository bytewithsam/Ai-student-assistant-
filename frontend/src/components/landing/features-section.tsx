import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  CheckSquare,
  FileText,
  MessageSquare,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FeatureItem {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  bullets: string[];
  imageSrc: string;
  imageAlt: string;
  href: string;
  ctaLabel: string;
  icon: LucideIcon;
}

const FEATURES: FeatureItem[] = [
  {
    id: "ai-learning",
    number: "01",
    title: "AI Learning Assistant",
    eyebrow: "Academic Mastery",
    description:
      "Turn dense engineering topics into structured understanding. Review concepts systematically, generate clear notes, and test retention before exams.",
    bullets: [
      "Understand difficult concepts.",
      "Generate study notes.",
      "Create quizzes.",
      "Learn programming.",
    ],
    imageSrc: "/images/module-learning.jpg",
    imageAlt:
      "Engineering student studying with a textbook and laptop inside a quiet modern university library",
    href: "/dashboard/learning",
    ctaLabel: "Open AI Learning",
    icon: BookOpen,
  },
  {
    id: "content-studio",
    number: "02",
    title: "Content Studio",
    eyebrow: "Technical & Professional Writing",
    description:
      "Write with clarity and structure across every academic and professional channel — from technical blog posts to polished LinkedIn updates.",
    bullets: [
      "Create LinkedIn posts.",
      "Write technical blogs.",
      "Improve grammar.",
      "Generate professional content.",
    ],
    imageSrc: "/images/module-content-studio.jpg",
    imageAlt:
      "University student drafting structured technical content on a laptop in a minimalist studio",
    href: "/dashboard/content-studio",
    ctaLabel: "Open Content Studio",
    icon: FileText,
  },
  {
    id: "communication",
    number: "03",
    title: "Communication Coach",
    eyebrow: "Clarity & Confidence",
    description:
      "Build natural fluency for classrooms, seminars, viva exams, and interviews with focused feedback on grammar, tone, and sentence formation.",
    bullets: [
      "Improve English.",
      "Practice interviews.",
      "Convert Hinglish into natural English.",
      "Improve sentence formation.",
    ],
    imageSrc: "/images/module-communication.jpg",
    imageAlt:
      "Two college students practicing clear presentation and conversation in a glass-walled seminar room",
    href: "/dashboard/communication",
    ctaLabel: "Open Communication Coach",
    icon: MessageSquare,
  },
  {
    id: "career",
    number: "04",
    title: "Career Assistant",
    eyebrow: "Placement Readiness",
    description:
      "Prepare methodically for internships and campus placements with structured resume improvement, aptitude practice, and interview preparation.",
    bullets: [
      "Improve resumes.",
      "Prepare for interviews.",
      "Practice aptitude.",
      "Prepare for placements.",
    ],
    imageSrc: "/images/module-career.jpg",
    imageAlt:
      "Two engineering students reviewing technical portfolio work together in a modern campus studio",
    href: "/dashboard/career",
    ctaLabel: "Open Career Assistant",
    icon: Briefcase,
  },
  {
    id: "productivity",
    number: "05",
    title: "Productivity Hub",
    eyebrow: "Focused Execution",
    description:
      "Keep semesters organized without clutter. Plan daily tasks, structure realistic study schedules, and track long-term learning goals.",
    bullets: [
      "Manage daily tasks.",
      "Create study plans.",
      "Track progress.",
      "Set learning goals.",
    ],
    imageSrc: "/images/module-productivity.jpg",
    imageAlt:
      "Organized dark wood study desk with an open planner, pen, and laptop in warm architectural lighting",
    href: "/dashboard/productivity",
    ctaLabel: "Open Productivity Hub",
    icon: CheckSquare,
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="bg-[#f6f8fb] py-20 text-[#0f172a] lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2f6fed]">
            Core Capabilities
          </p>
          <h2
            id="features-heading"
            className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#0b1320] sm:text-4xl"
          >
            Five focused modules built for every stage of student growth.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Explore the dedicated workspaces inside AI Student Companion. Each module opens inside
            the authenticated student dashboard and scales cleanly as new capabilities roll out.
          </p>
        </div>

        {/* Alternating Editorial Feature Blocks */}
        <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-28">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const imageFirst = index % 2 === 1;

            return (
              <article
                key={feature.id}
                id={feature.id}
                className="scroll-mt-24 grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                {/* Text Column */}
                <div
                  className={cn(
                    "lg:col-span-5",
                    imageFirst ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#0b1320] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Module {feature.number}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6fed]">
                    {feature.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#0b1320] sm:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {feature.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6">
                    {feature.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm font-medium text-[#0b1320]"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2f6fed]/10 text-[#2f6fed]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button
                      asChild
                      className="bg-[#0b1320] text-white transition-colors hover:bg-[#2f6fed]"
                    >
                      <Link href={feature.href}>
                        {feature.ctaLabel}
                        <ArrowUpRight className="ml-1 h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Editorial Image Column */}
                <div
                  className={cn(
                    "lg:col-span-7",
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-200/80 bg-[#0b1320] shadow-md">
                    <Image
                      src={feature.imageSrc}
                      alt={feature.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#070c14]/15 transition-opacity duration-300 group-hover:bg-[#070c14]/5"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
