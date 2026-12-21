import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckSquare,
  FileText,
  Layers,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ApiStatusCard } from "@/components/dashboard/api-status-card";
import { FoundationChart } from "@/components/dashboard/foundation-chart";
import { PLATFORM_MODULES } from "@/lib/modules";

const MODULE_ICONS = {
  learning: BookOpen,
  "content-studio": FileText,
  communication: MessageSquare,
  career: Briefcase,
  productivity: CheckSquare,
};

export default function DashboardOverviewPage() {
  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2f6fed]">
            Overview
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#0b1320] sm:text-3xl">
            AI Student Companion Workspace
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Foundation environment initialized with five modular workspaces and live backend health monitoring.
          </p>
        </div>
        <Badge variant="navy" className="px-3 py-1 text-xs">
          Day 1 — Foundation
        </Badge>
      </div>

      {/* Top KPI Summary Cards (factual architecture state, no fake user data) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-slate-200 bg-white">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Platform Modules
            </CardDescription>
            <CardTitle className="text-3xl font-semibold text-[#0b1320]">5</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-500">
            Routes and API catalog registered
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Foundation Progress
            </CardDescription>
            <CardTitle className="text-3xl font-semibold text-[#0b1320]">100%</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={100} className="h-1.5" />
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-slate-500">
              <span>Auth Layer</span>
              <ShieldCheck className="h-4 w-4 text-[#2f6fed]" />
            </CardDescription>
            <CardTitle className="text-xl font-semibold text-[#0b1320]">
              Supabase Ready
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-500">
            JWT & SSR client wiring complete
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-slate-500">
              <span>Architecture</span>
              <Layers className="h-4 w-4 text-[#2f6fed]" />
            </CardDescription>
            <CardTitle className="text-xl font-semibold text-[#0b1320]">
              Next.js + FastAPI
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-500">
            Independent frontend and backend
          </CardContent>
        </Card>
      </div>

      {/* Live API Status + Rollout Chart */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ApiStatusCard />
        </div>
        <div className="lg:col-span-7">
          <FoundationChart />
        </div>
      </div>

      {/* Five Module Navigation Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-[-0.015em] text-[#0b1320]">
              Student Modules
            </h2>
            <p className="text-xs text-slate-500">
              Navigate into any initialized workspace shell below.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PLATFORM_MODULES.map((module) => {
            const Icon = MODULE_ICONS[module.slug];
            return (
              <Link
                key={module.id}
                href={module.route}
                className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-[#2f6fed]/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#0b1320] text-white transition-colors group-hover:bg-[#2f6fed]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <Badge variant="outline" className="text-[11px] font-medium">
                      {module.phase}
                    </Badge>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#0b1320]">
                    {module.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {module.short_description}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[#2f6fed]">
                  Open workspace
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
