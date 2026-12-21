import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckSquare,
  FileText,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const MODULE_CARDS = [
  {
    id: "ai-learning",
    number: "01",
    title: "AI Learning Assistant",
    subtitle: "Structured academic mastery",
    description:
      "Break down dense engineering subjects, verify derivations step by step, and organize revision cycles around your university syllabus.",
    icon: BookOpen,
    href: "/dashboard/learning",
    phase: "Phase 02",
  },
  {
    id: "content-studio",
    number: "02",
    title: "AI Content Studio",
    subtitle: "Technical writing and clarity",
    description:
      "Structure laboratory reports, project documentation, seminar presentations, and concise study briefs with consistent academic formatting.",
    icon: FileText,
    href: "/dashboard/content-studio",
    phase: "Phase 03",
  },
  {
    id: "communication",
    number: "03",
    title: "English Communication Coach",
    subtitle: "Confident academic expression",
    description:
      "Refine written tone, strengthen technical vocabulary, and practice clear spoken responses for viva exams, seminars, and team reviews.",
    icon: MessageSquare,
    href: "/dashboard/communication",
    phase: "Phase 04",
  },
  {
    id: "career",
    number: "04",
    title: "AI Career Assistant",
    subtitle: "Industry readiness",
    description:
      "Sharpen engineering resumes, articulate technical project outcomes, and prepare methodically for internships and graduate interviews.",
    icon: Briefcase,
    href: "/dashboard/career",
    phase: "Phase 05",
  },
  {
    id: "productivity",
    number: "05",
    title: "Student Productivity Hub",
    subtitle: "Focused semester execution",
    description:
      "Coordinate assignments, lab deadlines, exam schedules, and daily deep-work blocks inside a calm, distraction-free workspace.",
    icon: CheckSquare,
    href: "/dashboard/productivity",
    phase: "Phase 06",
  },
];

export function LandingSections() {
  return (
    <>
      {/* Editorial Intro Band (Dark Navy Continuation) */}
      <section className="border-t border-white/10 bg-[#0b1320] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8da9c9]">
                One Academic Platform
              </p>
              <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-4xl">
                Designed for how modern engineering students actually study, write, and prepare.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-slate-300">
                Rather than scattering coursework across disconnected tools, AI Student Companion
                brings learning, technical writing, communication practice, career preparation, and
                planning into a single disciplined workspace.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-3">
            <div className="bg-[#0f1929] p-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8da9c9]">
                Modules
              </p>
              <p className="mt-2 text-2xl font-semibold text-white">5 Core Workspaces</p>
              <p className="mt-2 text-sm text-slate-400">
                Architected around a unified PostgreSQL data model and authentication layer.
              </p>
            </div>
            <div className="bg-[#0f1929] p-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8da9c9]">
                Backend
              </p>
              <p className="mt-2 text-2xl font-semibold text-white">FastAPI + Supabase</p>
              <p className="mt-2 text-sm text-slate-400">
                Modular REST API with typed Pydantic schemas and JWT-ready auth verification.
              </p>
            </div>
            <div className="bg-[#0f1929] p-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8da9c9]">
                Frontend
              </p>
              <p className="mt-2 text-2xl font-semibold text-white">Next.js + TypeScript</p>
              <p className="mt-2 text-sm text-slate-400">
                Responsive educational design system built with Tailwind CSS and shadcn/ui.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Five Modules Showcase (Crisp Light Surface for Visual Contrast) */}
      <section id="modules" className="bg-[#f6f8fb] py-24 text-[#0f172a] lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2f6fed]">
              Platform Modules
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.02em] text-[#0b1320] sm:text-4xl">
              Five focused workspaces. Zero visual clutter.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Each module is structured as an independent route and API domain so features can
              scale cleanly from Day 1 foundation to full AI-assisted workflows.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MODULE_CARDS.map((module) => {
              const Icon = module.icon;
              return (
                <article
                  key={module.id}
                  id={module.id}
                  className="group flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#0b1320] text-white transition-colors group-hover:bg-[#2f6fed]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-medium tracking-[0.12em] text-slate-400">
                        {module.number} / {module.phase}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em] text-[#0b1320]">
                      {module.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#2f6fed]">
                      {module.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {module.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-slate-100 pt-5">
                    <Link
                      href={module.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0b1320] transition-colors hover:text-[#2f6fed]"
                    >
                      Open module workspace
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}

            {/* Photographic Anchor Card completing 3x2 grid on desktop */}
            <div className="relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-lg bg-[#0b1320] p-8 text-white">
              <Image
                src="/images/module-learning.jpg"
                alt="Student studying calmly in a modern dark architectural university library"
                fill
                className="object-cover object-center opacity-55"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070c14]/95 via-[#070c14]/55 to-transparent"
              />
              <div className="relative z-10">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9bb3ce]">
                  Foundation Ready
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-white">
                  Explore the authenticated student workspace.
                </h3>
                <Link
                  href="/dashboard"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white underline-offset-4 transition-colors hover:text-[#9bb3ce] hover:underline"
                >
                  Go to Dashboard
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Feature Band (Photography + Philosophy) */}
      <section id="about" className="bg-white py-24 text-[#0f172a] lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0b1320] shadow-md lg:col-span-6">
              <Image
                src="/images/module-career.jpg"
                alt="Two engineering students reviewing technical schematics in a campus design studio"
                fill
                className="object-cover object-center"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2f6fed]">
                About the Platform
              </p>
              <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#0b1320] sm:text-4xl">
                Built like serious educational software, not a noisy demo.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                AI Student Companion is engineered from day one with clear separation of concerns:
                a TypeScript Next.js interface, a modular Python FastAPI service layer, and a
                Supabase PostgreSQL foundation secured with Row Level Security.
              </p>

              <dl className="mt-8 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-semibold text-[#0b1320]">Security by default</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Environment-driven secrets, strict CORS boundaries, and JWT token verification
                    architecture ready for production Supabase Auth.
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-[#0b1320]">Modular rollout</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Independent frontend and backend runtimes allow each module to ship incrementally
                    without refactoring the core platform.
                  </dd>
                </div>
              </dl>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild className="bg-[#0b1320] text-white hover:bg-[#1b2a41]">
                  <Link href="/register">Create Account</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/dashboard">Open Dashboard</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Navy Closing CTA */}
      <section className="bg-[#0b1320] py-20 text-white lg:py-24">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8da9c9]">
              Ready for Day 2
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
              Begin your engineering workspace with clarity.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Sign in with Supabase Auth or inspect the initialized dashboard and live API status.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Button asChild variant="heroPrimary" size="lg">
              <Link href="/register">Get Started</Link>
            </Button>
            <Button asChild variant="heroGhost" size="lg">
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 bg-[#070c14] py-12 text-slate-400">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 px-6 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-white">
              AI STUDENT COMPANION
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Foundation release v0.1.0 — Built with Next.js, FastAPI, and Supabase.
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-400"
          >
            <Link href="#home" className="transition-colors hover:text-white">
              Home
            </Link>
            <Link href="#ai-learning" className="transition-colors hover:text-white">
              AI Learning
            </Link>
            <Link href="#content-studio" className="transition-colors hover:text-white">
              Content Studio
            </Link>
            <Link href="#communication" className="transition-colors hover:text-white">
              Communication
            </Link>
            <Link href="#career" className="transition-colors hover:text-white">
              Career
            </Link>
            <Link href="#about" className="transition-colors hover:text-white">
              About
            </Link>
            <Link href="/dashboard" className="transition-colors hover:text-white">
              Dashboard
            </Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
