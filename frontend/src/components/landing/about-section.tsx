export function AboutSection() {
  const pillars = [
    {
      label: "Unified Workspace",
      value: "5 Core Modules",
      detail:
        "Learning, content creation, English communication, career preparation, and daily planning under one roof.",
    },
    {
      label: "Built for Engineering",
      value: "Academic Focus",
      detail:
        "Structured workflows designed around semester coursework, technical writing, viva exams, and placements.",
    },
    {
      label: "Distraction-Free UI",
      value: "Clarity First",
      detail:
        "Calm typography, high contrast, and clean navigation that keep your focus on real progress.",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-white/10 bg-[#0b1320] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#9bb3ce]">
              About the Platform
            </p>
            <h2
              id="about-heading"
              className="mt-4 text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Everything You Need to Grow
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              AI Student Companion brings learning, communication, productivity and career
              development together in one intelligent platform.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.label} className="bg-[#0f1929] p-8">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9bb3ce]">
                {pillar.label}
              </p>
              <p className="mt-3 text-xl font-semibold tracking-[-0.01em] text-white">
                {pillar.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
