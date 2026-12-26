"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "AI Learning", href: "#ai-learning" },
  { label: "Content Studio", href: "#content-studio" },
  { label: "Communication", href: "#communication" },
  { label: "Career", href: "#career" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#070c14]/95 backdrop-blur-md"
          : "bg-[#070c14]/40 backdrop-blur-[2px]"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6 lg:px-10">
        {/* Branding */}
        <Link
          href="/"
          className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-[0.12em] text-white transition-opacity hover:opacity-90"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/25 bg-white/10 text-[11px] font-bold tracking-normal text-white">
            AC
          </span>
          <span className="hidden sm:inline">AI STUDENT COMPANION</span>
          <span className="sm:hidden">ASC</span>
        </Link>

        {/* Center Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-medium text-white/75 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Auth Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="px-3 py-1.5 text-[13px] font-medium text-white/85 transition-colors hover:text-white"
          >
            Login
          </Link>
          <Button asChild size="sm" variant="heroPrimary" className="h-9 px-4 text-[13px]">
            <Link href="/register">Register</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white/90 transition-colors hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#070c14]/95 px-6 pb-6 pt-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <Button
              asChild
              variant="heroGhost"
              className="w-full justify-center"
              onClick={() => setMobileOpen(false)}
            >
              <Link href="/login">Login</Link>
            </Button>
            <Button
              asChild
              variant="heroPrimary"
              className="w-full justify-center"
              onClick={() => setMobileOpen(false)}
            >
              <Link href="/register">Register</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
