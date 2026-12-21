import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { ModuleSummary } from "@/types/api";

interface ModuleWorkspaceProps {
  module: ModuleSummary;
}

export function ModuleWorkspace({ module }: ModuleWorkspaceProps) {
  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0b1320]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Overview
        </Link>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1320]">
                {module.name}
              </h1>
              <Badge variant="navy">{module.phase}</Badge>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              {module.short_description}
            </p>
          </div>
          <Badge variant="outline" className="gap-1.5 border-slate-300 text-slate-700">
            <Clock className="h-3.5 w-3.5 text-[#2f6fed]" />
            Foundation shell ready
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="border-slate-200 bg-white lg:col-span-7">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0b1320]">
              Planned Capabilities
            </CardTitle>
            <CardDescription className="text-xs">
              Feature implementation is scheduled for {module.phase} after Day 1 architecture approval.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {module.capabilities.map((capability) => (
              <div
                key={capability}
                className="flex items-center gap-3 rounded-md border border-slate-100 bg-slate-50/70 px-4 py-3 text-sm text-slate-700"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2f6fed]" />
                <span>{capability}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white lg:col-span-5">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#0b1320]">
              Module Readiness
            </CardTitle>
            <CardDescription className="text-xs">
              Routing, types, and backend API registration are complete.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600">Scaffold & API Contract</span>
                <span className="font-semibold text-[#0b1320]">20%</span>
              </div>
              <Progress value={20} />
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Frontend route</span>
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px]">
                  {module.route}
                </code>
              </div>
              <div className="flex justify-between">
                <span>Module identifier</span>
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px]">
                  {module.slug}
                </code>
              </div>
              <div className="flex justify-between">
                <span>Backend AI logic</span>
                <span className="text-slate-500">Pending approval</span>
              </div>
            </div>

            <Button asChild variant="outline" className="w-full">
              <Link href="/dashboard">Return to Dashboard Overview</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
