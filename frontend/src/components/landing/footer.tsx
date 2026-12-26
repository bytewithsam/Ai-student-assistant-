import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" },
  { label: "Dashboard", href: "/dashboard" },
];

const FEATURE_LINKS = [
  { label: "AI Learning Assistant", href: "#ai-learning" },
  { label: "Content Studio", href: "#content-studio" },
  { label: "Communication Coach", href: "#communication" },
  { label: "Career Assistant", href: "#career" },
  { label: "Productivity Hub", href: "#productivity" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070c14] text-slate-400">
      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.12em] text-white"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/25 bg-white/10 text-[11px] font-bold tracking-normal text-white">
                AC
              </span>
              <span>AI STUDENT COMPANION</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              An AI-powered educational platform bringing learning, technical writing, English
              communication, career readiness, and student productivity together in one calm
              workspace.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Features
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FEATURE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact (no invented details or fake social links) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Contact
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Official support and contact channels will be published here upon production launch.
            </p>
            <div className="mt-5">
              <Link
                href="/register"
                className="inline-flex text-sm font-medium text-[#9bb3ce] underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Create your student account
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} AI Student Companion. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS, FastAPI, and Supabase.</p>
        </div>
      </div>
    </footer>
  );
}
