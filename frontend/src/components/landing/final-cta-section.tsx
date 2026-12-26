import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[#0b1320] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#9bb3ce]">
          AI Student Companion
        </p>
        <h2
          id="final-cta-heading"
          className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl"
        >
          Your Next Chapter Starts Here
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Take control of your learning and career journey with AI Student Companion.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Button
            asChild
            variant="heroPrimary"
            size="lg"
            className="h-12 w-full px-8 text-sm font-medium sm:w-auto"
          >
            <Link href="/register">
              Get Started
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            variant="heroGhost"
            size="lg"
            className="h-12 w-full px-8 text-sm font-medium sm:w-auto"
          >
            <Link href="/dashboard">Open Dashboard</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
