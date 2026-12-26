import { Compass, TrendingUp, UserPlus } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Create your student account.",
    description:
      "Register in moments with your email to initialize your personal academic workspace backed by Supabase Auth.",
    icon: UserPlus,
  },
  {
    step: "02",
    title: "Choose the AI tool you need.",
    description:
      "Move seamlessly between Learning Assistant, Content Studio, Communication Coach, Career Assistant, and Productivity Hub.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Learn, improve and track your progress.",
    description:
      "Build consistent study habits, strengthen communication and placement readiness, and monitor your growth from one dashboard.",
    icon: TrendingUp,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-16 bg-white py-20 text-[#0f172a] lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2f6fed]">
            How It Works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-[-0.02em] text-[#0b1320] sm:text-4xl"
          >
            A simple path from sign-up to daily progress.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Three straightforward steps to organize your studies, communication, and career
            preparation inside one focused workspace.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-3 lg:mt-16">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="flex flex-col rounded-lg border border-slate-200 bg-[#f6f8fb] p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#0b1320] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold tracking-[0.14em] text-[#2f6fed]">
                    Step {item.step}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em] text-[#0b1320]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
