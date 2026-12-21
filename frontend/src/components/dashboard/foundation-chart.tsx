"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const ROLLOUT_DATA = [
  { stage: "Foundation", readiness: 100 },
  { stage: "Learning", readiness: 20 },
  { stage: "Studio", readiness: 20 },
  { stage: "English", readiness: 20 },
  { stage: "Career", readiness: 20 },
  { stage: "Planner", readiness: 20 },
];

export function FoundationChart() {
  return (
    <Card className="border-slate-200 bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-[#0b1320]">
          Platform Rollout Readiness
        </CardTitle>
        <CardDescription className="text-xs">
          Current build phase completion percentage across Day 1 foundation and planned module shells.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[240px] w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={ROLLOUT_DATA}
              margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="stage"
                tick={{ fontSize: 12, fill: "#475569" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value: number) => `${value}%`}
              />
              <Tooltip
                cursor={{ fill: "#f1f5f9" }}
                contentStyle={{
                  backgroundColor: "#0b1320",
                  border: "none",
                  borderRadius: "6px",
                  color: "#ffffff",
                  fontSize: "12px",
                }}
                formatter={(value: number) => [`${value}%`, "Readiness"]}
              />
              <Bar
                dataKey="readiness"
                fill="#2f6fed"
                radius={[4, 4, 0, 0]}
                maxBarSize={42}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
