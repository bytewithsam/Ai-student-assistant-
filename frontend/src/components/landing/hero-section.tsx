import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#070c14]"
    >
      {/* Background Photograph */}
      <Image
        src="/images/hero-students.jpg"
        alt="Engineering students collaborating around a table in a modern architectural classroom at dusk"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Refined Dark Atmospheric Overlay (no heavy color gradients) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#07101c]/70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#070c14]/80 via-[#070c14]/40 to-[#070c14]/95"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pb-20 pt-28 text-center">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.26em] text-[#9bb3ce]">
          Built for Engineering Students
        </p>

        <h1 className="text-balance text-5xl font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
          LEARN.{" "}
          <span className="text-[#8da9c9]">CREATE.</span>{" "}
          GROW.
        </h1>

        <p className="mt-7 max-w-2xl text-base font-normal leading-relaxed text-slate-300 sm:text-lg md:text-[1.15rem]">
          Your AI-powered companion for learning, communication and career growth.
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
          <Button
            asChild
            variant="heroPrimary"
            size="lg"
            className="h-12 w-full px-8 text-sm font-medium sm:w-auto"
          >
            <Link href="/register">
              Get Started
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="heroGhost"
            size="lg"
            className="h-12 w-full px-8 text-sm font-medium sm:w-auto"
          >
            <Link href="#features">Explore Features</Link>
          </Button>
        </div>

        <Link
          href="/dashboard"
          className="mt-6 text-xs font-medium tracking-wide text-slate-200 underline-offset-4 drop-shadow-sm transition-colors hover:text-white hover:underline"
        >
          Preview Student Dashboard
        </Link>
      </div>

      {/* Minimal Scroll Indicator (inspired by reference screenshot) */}
      <a
        href="#about"
        aria-label="Scroll to learn more about AI Student Companion"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50 transition-colors hover:text-white/80"
      >
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/35 p-1">
          <span className="h-1.5 w-0.5 animate-scroll-pulse rounded-full bg-white/75" />
        </span>
      </a>
    </section>
  );
}
