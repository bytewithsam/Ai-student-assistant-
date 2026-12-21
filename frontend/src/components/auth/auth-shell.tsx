import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="grid min-h-screen w-full lg:grid-cols-12">
      {/* Left Photographic Panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#070c14] p-10 text-white lg:col-span-6 lg:flex xl:col-span-7">
        <Image
          src="/images/module-learning.jpg"
          alt="University library study space for engineering students"
          fill
          priority
          className="object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070c14]/95 via-[#070c14]/65 to-[#070c14]/70"
        />

        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.12em] text-white"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/25 bg-white/10 text-[11px] font-bold tracking-normal">
              AC
            </span>
            <span>AI STUDENT COMPANION</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-lg">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#9bb3ce]">
            Academic Workspace
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-white xl:text-4xl">
            Structured learning, clear communication, and career readiness in one place.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Authentication is powered by Supabase Auth with Row Level Security protecting every
            student workspace record.
          </p>
        </div>

        <p className="relative z-10 text-xs text-slate-400">
          AI Student Companion — Foundation v0.1.0
        </p>
      </aside>

      {/* Right Form Panel */}
      <main className="flex flex-col justify-center bg-[#f6f8fb] px-6 py-12 sm:px-10 lg:col-span-6 xl:col-span-5">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-[#0b1320]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>

          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1320] sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-slate-600">{subtitle}</p>

          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
